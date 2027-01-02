//! An editor page lives inside the title or pause screen. The game still owns
//! the original screens, world creation, network prompts and all settings.
use crate::layout::{self, Layout, Widget};
use mod_api::client::hud_layout::{GuiDraw, PoseOp};
use mod_api::*;
use std::hash::{BuildHasher, RandomState};
use std::sync::{LazyLock, Mutex, MutexGuard, PoisonError};

#[derive(Clone, Copy, PartialEq, Eq, Debug)]
enum Page {
    Title,
    Submenu,
    Pause,
}

#[derive(PartialEq, Debug)]
enum Action {
    Title(TitleRequest),
    OptionsPage(&'static str),
    Resume,
    Disconnect,
    Vanilla,
    Open(Page),
}

impl Page {
    fn from(id: &str) -> Option<Self> {
        match id {
            "title" => Some(Self::Title),
            "paused" => Some(Self::Pause),
            _ => None,
        }
    }

    fn stock(self, cfg: &Layout) -> bool {
        if self == Self::Pause {
            cfg.stock_pause
        } else {
            cfg.stock
        }
    }

    fn widgets(self, cfg: &Layout) -> &[Widget] {
        match self {
            Self::Title => &cfg.title,
            Self::Pause => &cfg.pause,
            Self::Submenu => &cfg.submenu,
        }
    }

    fn action(self, name: &str, cfg: &Layout) -> Option<Action> {
        // Imported actions can only open these built-in screens. A title
        // shortcut on the pause menu must never quit or replace the world.
        Some(match (self, name) {
            (_, "vanilla") => Action::Vanilla,
            (Self::Pause, "resume") => Action::Resume,
            (Self::Pause, "disconnect") => Action::Disconnect,
            (Self::Pause, _) => return None,
            (Self::Title, "language") => Action::OptionsPage("language"),
            (Self::Title, "accessibility") => Action::OptionsPage("accessibility"),
            (_, "keys") => Action::OptionsPage("key_binds"),
            // These buttons are owned by the title screen. Horizon exposes
            // no request for either flow, so let the game handle the choice.
            (Self::Title, "friends" | "realms") => Action::Vanilla,
            (Self::Title, "submenu") if cfg.submenu.iter().any(|w| w.visible) => {
                Action::Open(Self::Submenu)
            }
            (Self::Submenu, "back") => Action::Open(Self::Title),
            (_, "worlds") => Action::Title(TitleRequest::WorldList),
            (_, "create") => Action::Title(TitleRequest::CreateWorld),
            (_, "servers") => Action::Title(TitleRequest::ServerList),
            (_, "options") => Action::Title(TitleRequest::Options),
            (_, "mods") => Action::Title(TitleRequest::Mods),
            (_, "quit") => Action::Title(TitleRequest::Quit),
            _ => return None,
        })
    }

    fn button(self, item: &Widget, cfg: &Layout) -> Option<Action> {
        if !item.visible || item.image_slot().is_some() || item.id.starts_with("splash-") {
            return None;
        }
        self.action(
            if item.action.is_empty() {
                &item.id
            } else {
                &item.action
            },
            cfg,
        )
    }

    fn hit(self, cfg: &Layout, screen: &ScreenView<'_>) -> Option<usize> {
        let [_, _, w, h] = screen.rect;
        // Last painted is topmost. Decorative text never captures clicks.
        self.widgets(cfg).iter().rposition(|item| {
            self.button(item, cfg).is_some() && contains(item.rect([w, h]), screen.mouse)
        })
    }

    /// Tells the game where its controller focus may go. Without a target it would keep the one
    /// of the screen before and frame an empty place here. It draws nothing around a tab, only
    /// puts the pointer on it, and the menu lights the button below the pointer.
    fn targets(self, cfg: &Layout, focus: Option<usize>, draw: &mut dyn DrawContext) {
        let size = draw.size();
        for (i, item) in self.widgets(cfg).iter().enumerate() {
            if focus.is_none_or(|f| f == i) && self.button(item, cfg).is_some() {
                draw.focus_target(item.rect(size), FocusKind::Tab { selected: false });
            }
        }
    }

    fn step(self, cfg: &Layout, selected: Option<usize>, forward: bool) -> Option<usize> {
        let widgets = self.widgets(cfg);
        let len = widgets.len();
        let start = selected.unwrap_or(if forward { len.checked_sub(1)? } else { 0 });
        (1..=len)
            .map(|n| (start + if forward { n } else { len - n }) % len)
            .find(|&i| self.button(&widgets[i], cfg).is_some())
    }
}

fn contains([x, y, w, h]: [f32; 4], at: [f32; 2]) -> bool {
    x <= at[0] && at[0] < x + w && y <= at[1] && at[1] < y + h
}

// One randomly keyed selection per opening, stable across frames. Each
// splash uses its own widget ID so several can be shown at the same time.
#[derive(Default)]
struct Menu {
    vanilla: bool,
    submenu: bool,
    mouse: Option<[f32; 2]>,
    hover: Option<usize>,
    focus: Option<usize>,
    /// The button a key or a controller opened another screen with, focused again on return.
    left: Option<usize>,
    pending: Option<Action>,
    roll: RandomState,
}

#[derive(Default)]
struct Screens {
    enabled: bool,
    title: Menu,
    pause: Menu,
}

static SCREENS: LazyLock<Mutex<Screens>> = LazyLock::new(Mutex::default);

fn screens() -> MutexGuard<'static, Screens> {
    SCREENS.lock().unwrap_or_else(PoisonError::into_inner)
}

impl Screens {
    fn menu(&mut self, page: Page) -> &mut Menu {
        match page {
            Page::Title | Page::Submenu => &mut self.title,
            Page::Pause => &mut self.pause,
        }
    }

    fn active(&self, root: Page, cfg: &Layout) -> Option<Page> {
        if !self.enabled || root.stock(cfg) {
            return None;
        }
        let menu = if root == Page::Pause {
            &self.pause
        } else {
            &self.title
        };
        if menu.vanilla {
            return None;
        }
        if menu.submenu && root == Page::Title {
            // Esc and controller Back also work on a page of just labels.
            return Some(Page::Submenu);
        }
        // An empty home page must never strand the player.
        root.widgets(cfg)
            .iter()
            .any(|w| root.button(w, cfg).is_some())
            .then_some(root)
    }
}

impl Menu {
    fn activate(&mut self, action: Option<Action>) -> bool {
        let Some(action) = action else {
            return false;
        };
        if self.pending.is_some() {
            return false;
        }
        match action {
            Action::Open(page) => {
                *self = Self {
                    submenu: page == Page::Submenu,
                    ..Self::default()
                }
            }
            Action::Vanilla => {
                *self = Self {
                    vanilla: true,
                    ..Self::default()
                }
            }
            request => self.pending = Some(request),
        }
        true
    }

    /// Keeps the button just pressed for the return. A change between the menu's own pages has
    /// other buttons, and after Resume or Disconnect the next pause starts anew.
    fn leave(&mut self, page: Page, selected: Option<usize>) {
        if self.submenu == (page == Page::Submenu)
            && !matches!(self.pending, Some(Action::Resume | Action::Disconnect))
        {
            self.left = selected;
        }
    }

    /// Another screen opens over the menu, which comes back on the same page.
    fn close(&mut self) {
        *self = Self {
            submenu: self.submenu,
            focus: self.left,
            ..Self::default()
        };
    }

    /// `inside` means over the focused button, where a controller puts the pointer by itself.
    fn pointer(&mut self, mouse: [f32; 2], hovered: Option<usize>, inside: bool) -> bool {
        let moved = self.mouse.is_some_and(|m| m != mouse) && !inside;
        let sound = moved && hovered.is_some() && hovered != self.hover;
        if moved {
            self.focus = None;
        }
        self.mouse = Some(mouse);
        self.hover = hovered;
        sound
    }
}

pub fn setup(host: &dyn ClientHost) {
    screens().enabled = !host
        .loaded_mod_ids()
        .iter()
        .any(|id| id == "merrychristmascraft");
}

pub fn closing(id: &str) {
    if let Some(page) = Page::from(id) {
        screens().menu(page).close();
    }
}

pub fn frame(host: &mut dyn ClientHost) {
    // Every page opened from the submenu leads back to it, a world to the first page.
    let submenu = screens().title.submenu;
    if submenu
        && host
            .current_screen()
            .is_none_or(|s| Page::from(&s.id) == Some(Page::Pause))
    {
        screens().title = Menu::default();
    }
    // Input hooks have a read-only host. Commit one action next frame, only
    // while the originating screen is on top. Never hold the lock during
    // dispatch: close_screen synchronously sends Escape and screen_closing.
    let pending = {
        let mut state = screens();
        state
            .title
            .pending
            .take()
            .map(|request| (Page::Title, request))
            .or_else(|| {
                state
                    .pause
                    .pending
                    .take()
                    .map(|request| (Page::Pause, request))
            })
    };
    let Some((page, action)) = pending else {
        return;
    };
    if host.current_screen().and_then(|s| Page::from(&s.id)) != Some(page)
        || page.stock(&layout::current())
    {
        return;
    }
    match action {
        Action::Resume => {
            host.close_screen();
        }
        Action::Disconnect => {
            let _ = host.disconnect(None);
        }
        Action::Title(request) => {
            let _ = host.request_title(request);
        }
        Action::OptionsPage(name) => {
            if matches!(
                host.request_title_options_page(name.to_owned()),
                NativeTitleResult::InvalidRequest | NativeTitleResult::NotPermitted
            ) {
                screens().menu(page).activate(Some(Action::Vanilla));
            }
        }
        Action::Vanilla | Action::Open(_) => {}
    }
}

pub fn draw(host: &dyn ClientHost, event: &mut ScreenRenderPreEvent<'_>) -> Flow {
    let screen = event.screen;
    let Some(root) = Page::from(screen.id) else {
        return Flow::Continue;
    };
    let cfg = layout::current();
    let (page, hovered, focus, sound, roll) = {
        let mut state = screens();
        let Some(page) = state.active(root, &cfg) else {
            return Flow::Continue;
        };
        let hovered = page.hit(&cfg, screen);
        let menu = state.menu(page);
        let size = event.draw.size();
        let inside = (menu.focus.and_then(|i| page.widgets(&cfg).get(i)))
            .is_some_and(|w| contains(w.rect(size), screen.mouse));
        let sound = menu.pointer(screen.mouse, hovered, inside);
        page.targets(&cfg, menu.focus, event.draw);
        (
            page,
            hovered,
            menu.focus.or(hovered),
            sound,
            menu.roll.clone(),
        )
    };
    if sound {
        crate::media::sound(host, true);
    }
    let draw = &mut *event.draw;
    crate::backdrop::draw(draw, &cfg, screen.mouse, page == Page::Pause);
    let style = if page == Page::Title && cfg.java_title {
        Style::Java
    } else if cfg.classic {
        Style::Classic
    } else {
        Style::Flat
    };
    for (i, widget) in page.widgets(&cfg).iter().enumerate() {
        if !widget.visible {
            continue;
        }
        let selected = focus == Some(i);
        if override_art(draw, widget, selected) {
            continue;
        }
        if let Some(slot) = widget.image_slot() {
            let rect = widget.rect(draw.size());
            crate::media::image(draw, slot, rect);
        } else if widget.id.starts_with("splash-") {
            let label = if widget.game_splash {
                // Respect the player's Hide Splash Texts preference.
                let Some(line) = host.title_splash() else {
                    continue;
                };
                line
            } else {
                let primary = widget.localized(host);
                choice(&primary, &widget.splashes, roll.hash_one(&widget.id)).to_owned()
            };
            splash(draw, widget, &label, host.millis());
        } else {
            paint(
                draw,
                widget,
                &widget.localized(host),
                page.button(widget, &cfg).is_some(),
                selected,
                style,
            );
        }
    }
    if let Some(i) = hovered {
        let widget = &page.widgets(&cfg)[i];
        if let Some((_, fallback)) = title_icon(widget) {
            let tooltip = widget
                .native_label(host)
                .unwrap_or_else(|| fallback.to_owned());
            let _ = draw.gui_tooltip(&[Text::literal(tooltip)], screen.mouse);
        }
        draw.request_cursor(CursorShape::PointingHand);
    }
    Flow::Cancel
}

fn choice<'a>(primary: &'a str, alternatives: &'a [String], roll: u64) -> &'a str {
    let lines = std::iter::once(primary)
        .chain(alternatives.iter().map(String::as_str))
        .filter(|s| !s.trim().is_empty());
    let count = lines.clone().count();
    let mut lines = lines;
    lines.nth(roll as usize % count.max(1)).unwrap_or_default()
}

fn pulse(millis: u64, motion: bool) -> f32 {
    if !motion {
        return 1.0;
    }
    1.0 + 0.05 * (std::f32::consts::TAU * (millis % 1000) as f32 / 1000.0).sin()
}

fn splash(draw: &mut dyn DrawContext, widget: &Widget, label: &str, millis: u64) {
    if label.is_empty() {
        return;
    }
    let size = draw.size();
    let [x, y, w, h] = widget.rect(size);
    let width = draw.text_width(label);
    let scale = (widget.size * layout::scale(size))
        .min(w / width.max(1.0))
        .min(h / 9.0)
        * pulse(millis, widget.motion);
    draw.fill([x, y, w, h], widget.color);
    let _ = draw.gui_paint(&[
        GuiDraw::Push(vec![
            PoseOp::Translate(x + 0.5 * w, y + 0.5 * h),
            PoseOp::Rotate(-16.0_f32.to_radians()),
            PoseOp::Scale(scale, scale),
            PoseOp::Translate(-width * 0.5, -4.0),
        ]),
        GuiDraw::Text {
            text: Text::literal(label),
            x: 0,
            y: 0,
            color: widget.text,
            shadow: true,
        },
        GuiDraw::Pop,
    ]);
}

/// The same label and background geometry is used on the HUD and menus.
pub fn text(draw: &mut dyn DrawContext, widget: &Widget, label: &str) {
    if !widget.visible || override_art(draw, widget, false) {
        return;
    }
    if let Some(slot) = widget.image_slot() {
        let rect = widget.rect(draw.size());
        crate::media::image(draw, slot, rect);
    } else {
        paint(draw, widget, label, false, false, Style::Flat);
    }
}

#[derive(Clone, Copy, PartialEq, Eq)]
enum Style {
    Flat,
    Classic,
    Java,
}

fn outline(draw: &mut dyn DrawContext, [x, y, w, h]: [f32; 4], unit: f32) {
    for edge in [
        [x - unit, y - unit, w + 2.0 * unit, unit],
        [x - unit, y + h, w + 2.0 * unit, unit],
        [x - unit, y, unit, h],
        [x + w, y, unit, h],
    ] {
        draw.fill(edge, 0x99ffffff);
    }
}

fn override_art(draw: &mut dyn DrawContext, widget: &Widget, selected: bool) -> bool {
    let Some(slot) = widget.art else {
        return false;
    };
    let size = draw.size();
    let rect = widget.rect(size);
    if !crate::media::image(draw, slot, rect) {
        return false;
    }
    if selected {
        outline(draw, rect, layout::scale(size));
    }
    true
}

fn title_icon(widget: &Widget) -> Option<(&'static str, &'static str)> {
    if !widget.label.is_empty() || !widget.en.is_empty() {
        return None;
    }
    match widget.id.as_str() {
        "friends" => Some(("friends/friends", "Friends")),
        "language" => Some(("icon/language", "Language")),
        "accessibility" => Some(("icon/accessibility", "Accessibility")),
        _ => None,
    }
}

// Normalized UVs keep the active resource pack's resolution independent
// of the dimensions chosen in the editor.
fn sprite(draw: &mut dyn DrawContext, id: &str, [x, y, w, h]: [f32; 4], bottom: f32) -> bool {
    draw.sprite_quad(
        id,
        [[x, y], [x + w, y], [x + w, y + h], [x, y + h]],
        [[0., 0.], [1., 0.], [1., bottom], [0., bottom]],
        None,
    )
}

fn paint(
    draw: &mut dyn DrawContext,
    widget: &Widget,
    label: &str,
    button: bool,
    selected: bool,
    style: Style,
) {
    let classic = style != Style::Flat;
    let size = draw.size();
    let unit = layout::scale(size);
    let rect @ [x, y, w, h] = widget.rect(size);
    if classic && button && widget.color == 0xff808080 {
        // Ask the game to use the active resource pack's own button.
        let sprite = if selected {
            "gui/sprites/widget/button_highlighted"
        } else {
            "gui/sprites/widget/button"
        };
        draw.gui_nine_slice(sprite, rect, u32::MAX);
    } else {
        draw.fill(rect, widget.color);
        if button {
            let depth = (2.0 * unit).min(h);
            draw.fill([x, y + h - depth, w, depth], 0x4d000000);
            if classic {
                draw.fill([x, y, w, unit], 0x64ffffff);
                draw.fill([x, y, unit, h - depth], 0x48ffffff);
                draw.fill([x + w - unit, y, unit, h], 0x64000000);
            }
            if selected {
                outline(draw, rect, unit);
                draw.fill(rect, 0x28ffffff);
            }
        }
    }
    // The title logo occupies the top 44 rows of its 64-row texture.
    // Horizon's edition sprite says "RUST EDITION", so leave a custom
    // "JAVA EDITION" subtitle in the selected font.
    if style == Style::Java
        && widget.id == "heading"
        && label == "Minecraft"
        && sprite(draw, "gui/title/minecraft", rect, 44. / 64.)
    {
        return;
    }
    let label = if let Some((id, fallback)) = title_icon(widget) {
        let side = w.min(h) * 0.75;
        let icon = [x + (w - side) * 0.5, y + (h - side) * 0.5, side, side];
        if sprite(draw, id, icon, 1.0) {
            return;
        }
        if label.is_empty() { fallback } else { label }
    } else {
        label
    };
    let width = draw.text_width(label);
    let padding = if button { 6.0 * unit } else { 0.0 };
    let scale = (widget.size * unit)
        .min((w - padding).max(0.0) / width.max(1.0))
        .min(h / 9.0);
    let left = match widget.id.as_str() {
        "version" => x,
        "copyright" => x + w - width * scale,
        _ => x + (w - width * scale) * 0.5,
    };
    let at = [left, y + (h - 8.0 * scale) * 0.5];
    if classic && matches!(widget.id.as_str(), "heading" | "subtitle") {
        let [left, top] = at;
        let edge = scale * 0.35;
        for offset in [
            [-edge, 0.],
            [edge, 0.],
            [0., -edge],
            [0., edge],
            [0., 2.0 * edge],
        ] {
            draw.text_scaled(
                label,
                [left + offset[0], top + offset[1]],
                widget.text & 0xff000000,
                false,
                scale,
            );
        }
    }
    draw.text_scaled(label, at, widget.text, classic, scale);
}

pub fn press(host: &dyn ClientHost, screen: &ScreenView<'_>, button: i32) -> Flow {
    let Some(root) = Page::from(screen.id) else {
        return Flow::Continue;
    };
    let cfg = layout::current();
    let mut state = screens();
    let Some(page) = state.active(root, &cfg) else {
        return Flow::Continue;
    };
    if button == 0
        && let Some(i) = page.hit(&cfg, screen)
    {
        let item = &page.widgets(&cfg)[i];
        let play = state.menu(page).activate(page.button(item, &cfg));
        drop(state);
        if play {
            crate::media::sound(host, false);
        }
    }
    // Clicks in empty areas must not activate hidden stock buttons.
    Flow::Cancel
}

pub fn key(host: &dyn ClientHost, event: &ScreenKeyPressedPreEvent<'_>) -> Flow {
    let Some(root) = Page::from(event.screen.id) else {
        return Flow::Continue;
    };
    if crate::keys::is(host, "reload", event) {
        let mut state = screens();
        if !state.enabled {
            return Flow::Continue;
        }
        if !event.repeat {
            state.title = Menu::default();
            state.pause = Menu::default();
            layout::reload();
        }
        return Flow::Cancel;
    }
    if crate::keys::is(host, "original", event) {
        let mut state = screens();
        let cfg = layout::current();
        if !state.enabled || root.stock(&cfg) || root.widgets(&cfg).is_empty() {
            return Flow::Continue;
        }
        if !event.repeat {
            let menu = state.menu(root);
            *menu = Menu {
                vanilla: !menu.vanilla,
                ..Menu::default()
            };
        }
        return Flow::Cancel;
    }
    let input = match event.key {
        "key.keyboard.escape" => ScreenAction::Back,
        "key.keyboard.up" | "key.keyboard.left" => ScreenAction::FocusNext { forward: false },
        "key.keyboard.down" | "key.keyboard.right" => ScreenAction::FocusNext { forward: true },
        "key.keyboard.tab" => ScreenAction::FocusNext {
            forward: event.modifiers & 1 == 0,
        },
        "key.keyboard.enter" | "key.keyboard.keypad.enter" | "key.keyboard.space" => {
            ScreenAction::Activate
        }
        _ => return Flow::Continue,
    };
    navigate(host, event.screen, input, event.repeat)
}

pub fn action(host: &dyn ClientHost, event: &ScreenActionPreEvent<'_>) -> Flow {
    navigate(host, event.screen, event.input.action, false)
}

fn navigate(
    host: &dyn ClientHost,
    screen: &ScreenView<'_>,
    input: ScreenAction,
    repeat: bool,
) -> Flow {
    let Some(root) = Page::from(screen.id) else {
        return Flow::Continue;
    };
    let cfg = layout::current();
    let mut state = screens();
    let Some(page) = state.active(root, &cfg) else {
        return Flow::Continue;
    };
    let menu = state.menu(page);
    let forward = match input {
        ScreenAction::Activate | ScreenAction::Back => {
            let selected = menu.focus.or_else(|| page.hit(&cfg, screen));
            let action = if input == ScreenAction::Back {
                if page != Page::Submenu {
                    return Flow::Continue;
                }
                page.action("back", &cfg)
            } else {
                selected
                    .and_then(|i| page.widgets(&cfg).get(i))
                    .and_then(|w| page.button(w, &cfg))
            };
            let play = !repeat && menu.activate(action);
            if play {
                menu.leave(page, selected);
            }
            drop(state);
            if play {
                crate::media::sound(host, false);
            }
            return Flow::Cancel;
        }
        ScreenAction::FocusNext { forward } => forward,
        ScreenAction::Navigate(direction) => {
            matches!(direction, ScreenDirection::Down | ScreenDirection::Right)
        }
        // The buttons are tabs to the game, and the bumpers would click the next one.
        ScreenAction::Page { .. } => return Flow::Cancel,
        _ => return Flow::Continue,
    };
    menu.mouse = Some(screen.mouse);
    menu.focus = page.step(&cfg, menu.focus.or(menu.hover), forward);
    Flow::Cancel
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::defaults::DEFAULTS;

    fn fixture() -> Layout {
        serde_json::from_slice(DEFAULTS).unwrap()
    }

    #[test]
    fn stock_screens_and_subpages_are_not_replaced() {
        for screen in [
            "inventory",
            "options",
            "world_select",
            "world_create",
            "multiplayer",
            "mod",
        ] {
            assert_eq!(Page::from(screen), None);
        }
        let mut cfg = fixture();
        let state = Screens {
            enabled: true,
            ..Screens::default()
        };
        cfg.stock_pause = false;
        cfg.stock = true;
        assert_eq!(state.active(Page::Title, &cfg), None);
        assert_eq!(state.active(Page::Pause, &cfg), Some(Page::Pause));
        cfg.stock = false;
        cfg.stock_pause = true;
        assert_eq!(state.active(Page::Title, &cfg), Some(Page::Title));
        assert_eq!(state.active(Page::Pause, &cfg), None);
        cfg.title.clear();
        assert_eq!(state.active(Page::Title, &cfg), None);
    }

    #[test]
    fn shortcuts_are_limited_to_their_surface() {
        let cfg = fixture();
        for page in [Page::Title, Page::Submenu] {
            assert_eq!(page.action("disconnect", &cfg), None);
            assert_eq!(page.action("resume", &cfg), None);
            assert_eq!(
                page.action("create", &cfg),
                Some(Action::Title(TitleRequest::CreateWorld))
            );
            assert_eq!(page.action("vanilla", &cfg), Some(Action::Vanilla));
        }
        assert_eq!(Page::Pause.action("quit", &cfg), None);
        assert_eq!(Page::Title.action("back", &cfg), None);
        assert_eq!(Page::Submenu.action("submenu", &cfg), None);
        assert_eq!(Page::Title.action("connect", &cfg), None);
    }

    #[test]
    fn title_shortcuts_use_only_supported_requests_even_with_custom_art() {
        let mut cfg = fixture();
        let mut item = cfg.title.pop().unwrap();
        item.visible = true;
        item.art = Some(2);
        for (id, request) in [
            ("language", Some(Action::OptionsPage("language"))),
            ("accessibility", Some(Action::OptionsPage("accessibility"))),
            ("friends", Some(Action::Vanilla)),
            ("realms", Some(Action::Vanilla)),
            ("version", None),
            ("copyright", None),
            ("controls", None),
        ] {
            item.id = id.into();
            assert_eq!(Page::Title.button(&item, &cfg), request);
            assert_eq!(Page::Pause.button(&item, &cfg), None);
            assert_eq!(Page::Submenu.button(&item, &cfg), None);
        }
    }

    #[test]
    fn the_keyboard_opens_from_the_title_and_its_submenu() {
        let cfg = fixture();
        for page in [Page::Title, Page::Submenu] {
            let keys = page.action("keys", &cfg);
            assert_eq!(keys, Some(Action::OptionsPage("key_binds")));
        }
        assert_eq!(Page::Pause.action("keys", &cfg), None);
    }

    #[test]
    fn a_controller_keeps_its_button_until_the_mouse_leaves_it() {
        let mut menu = Menu {
            focus: Some(2),
            hover: Some(0),
            mouse: Some([0., 0.]),
            ..Menu::default()
        };
        // The game moves the pointer onto the button, silently.
        assert!(!menu.pointer([9., 9.], Some(2), true));
        assert_eq!(menu.focus, Some(2));
        assert!(menu.pointer([1., 0.], Some(0), false));
        assert_eq!(menu.focus, None);
    }

    #[test]
    fn a_controller_returns_to_the_button_it_left() {
        let mut menu = Menu {
            left: Some(3),
            mouse: Some([5., 5.]),
            ..Menu::default()
        };
        menu.close();
        // The pointer is still where the other screen had it.
        assert!(!menu.pointer([7., 7.], Some(1), false));
        assert_eq!(menu.focus, Some(3));
        // A screen left with the mouse keeps nothing.
        menu.close();
        assert_eq!(menu.focus, None);
    }

    #[test]
    fn only_a_button_that_leads_back_is_kept() {
        let cfg = fixture();
        for (page, action, kept) in [
            (Page::Title, Page::Title.action("options", &cfg), true),
            (Page::Submenu, Page::Submenu.action("options", &cfg), true),
            (Page::Pause, Some(Action::Vanilla), true),
            (Page::Submenu, Some(Action::Vanilla), false),
            (Page::Title, Some(Action::Open(Page::Submenu)), false),
            (Page::Submenu, Some(Action::Open(Page::Title)), false),
            (Page::Pause, Some(Action::Resume), false),
            (Page::Pause, Some(Action::Disconnect), false),
        ] {
            let mut menu = Menu {
                submenu: page == Page::Submenu,
                ..Menu::default()
            };
            assert!(menu.activate(action));
            menu.leave(page, Some(2));
            assert_eq!(menu.left.is_some(), kept);
        }
    }

    #[test]
    fn a_page_opened_from_the_submenu_returns_to_it() {
        let mut cfg = fixture();
        cfg.stock = false;
        let mut state = Screens {
            enabled: true,
            ..Screens::default()
        };
        assert!(state.title.activate(Some(Action::Open(Page::Submenu))));
        let options = Page::Submenu.action("options", &cfg);
        assert!(options.is_some() && state.title.activate(options));
        state.title.close();
        assert_eq!(state.active(Page::Title, &cfg), Some(Page::Submenu));
        // Back still leads to the first page, which then stays.
        assert!(state.title.activate(Page::Submenu.action("back", &cfg)));
        state.title.close();
        assert_eq!(state.active(Page::Title, &cfg), Some(Page::Title));
    }

    #[test]
    fn the_game_finds_every_button_or_the_focused_one() {
        let cfg = fixture();
        for page in [Page::Title, Page::Pause] {
            let mut atlas = Atlas::default();
            page.targets(&cfg, None, &mut atlas);
            let buttons = (page.widgets(&cfg).iter())
                .filter(|w| page.button(w, &cfg).is_some())
                .count();
            assert!(buttons > 2);
            assert_eq!(atlas.targets.len(), buttons);
            let focus = page.step(&cfg, None, false).unwrap();
            atlas.targets.clear();
            page.targets(&cfg, Some(focus), &mut atlas);
            assert_eq!(
                atlas.targets,
                [page.widgets(&cfg)[focus].rect([480., 270.])]
            );
        }
    }

    #[derive(Default)]
    struct Atlas {
        targets: Vec<[f32; 4]>,
        sprite: String,
        label: String,
        loaded: bool,
    }

    impl DrawContext for Atlas {
        fn size(&self) -> [f32; 2] {
            [480., 270.]
        }
        fn focus_target(&mut self, rect: [f32; 4], _: FocusKind) -> bool {
            self.targets.push(rect);
            true
        }
        fn fill(&mut self, _: [f32; 4], _: u32) {}
        fn gui_nine_slice(&mut self, _: &str, _: [f32; 4], _: u32) {}
        fn sprite_quad(
            &mut self,
            id: &str,
            _: [[f32; 2]; 4],
            _: [[f32; 2]; 4],
            _: Option<u32>,
        ) -> bool {
            self.sprite = id.into();
            self.loaded
        }
        fn text_width(&self, _: &str) -> f32 {
            40.
        }
        fn text_scaled(&mut self, label: &str, _: [f32; 2], _: u32, _: bool, _: f32) {
            self.label = label.into();
        }
    }

    #[test]
    fn title_sprites_preserve_edited_labels_and_fall_back_to_text() {
        let mut widget = fixture().title.remove(0);
        let mut atlas = Atlas {
            loaded: true,
            ..Atlas::default()
        };
        paint(&mut atlas, &widget, "Minecraft", false, false, Style::Java);
        assert_eq!(atlas.sprite, "gui/title/minecraft");
        assert_eq!(atlas.label, "");
        atlas.sprite.clear();
        paint(&mut atlas, &widget, "My world", false, false, Style::Java);
        assert_eq!(atlas.sprite, "");
        assert_eq!(atlas.label, "My world");
        widget.en.clear();
        widget.label.clear();
        widget.color = 0xff808080;
        for (id, sprite) in [
            ("friends", "friends/friends"),
            ("language", "icon/language"),
            ("accessibility", "icon/accessibility"),
        ] {
            widget.id = id.into();
            paint(&mut atlas, &widget, "", true, true, Style::Java);
            assert_eq!(atlas.sprite, sprite);
        }
        atlas.loaded = false;
        paint(&mut atlas, &widget, "", true, false, Style::Java);
        assert_eq!(atlas.label, "Accessibility");
        widget.en = "Custom".into();
        assert_eq!(title_icon(&widget), None);
    }

    #[test]
    fn missing_art_leaves_original_content_visible() {
        let mut widget = fixture().title.remove(0);
        widget.art = Some(2);
        let mut atlas = Atlas::default();
        text(&mut atlas, &widget, "Visible");
        assert_eq!(atlas.label, "Visible");
    }

    #[test]
    fn submenu_and_back_clear_pointer_and_focus() {
        let mut cfg = fixture();
        cfg.stock = false;
        cfg.submenu.clear();
        assert_eq!(Page::Title.action("submenu", &cfg), None);
        let mut opener = cfg.title.pop().unwrap();
        opener.id = "button-open".into();
        opener.visible = true;
        opener.action = "submenu".into();
        let mut entry = cfg.title.pop().unwrap();
        entry.visible = true;
        cfg.submenu.push(entry);
        let mut state = Screens {
            enabled: true,
            ..Screens::default()
        };
        state.title.focus = Some(2);
        state.title.hover = Some(1);
        assert!(state.title.activate(Page::Title.button(&opener, &cfg)));
        assert_eq!(state.active(Page::Title, &cfg), Some(Page::Submenu));
        assert!(state.title.focus.is_none() && state.title.hover.is_none());
        assert!(state.title.activate(Page::Submenu.action("back", &cfg)));
        assert_eq!(state.active(Page::Title, &cfg), Some(Page::Title));
        opener.visible = false;
        assert_eq!(Page::Title.button(&opener, &cfg), None);
    }

    #[test]
    fn tab_skips_hidden_and_decorative_items_and_wraps() {
        let cfg = fixture();
        for page in [Page::Title, Page::Pause] {
            let widgets = page.widgets(&cfg);
            let first = page.step(&cfg, None, true).unwrap();
            let last = page.step(&cfg, None, false).unwrap();
            assert!(first < last);
            assert_eq!(page.step(&cfg, Some(last), true), Some(first));
            assert_eq!(page.step(&cfg, Some(first), false), Some(last));
            let mut selected = None;
            for (i, widget) in widgets.iter().enumerate() {
                if page.button(widget, &cfg).is_some() {
                    selected = page.step(&cfg, selected, true);
                    assert_eq!(selected, Some(i));
                }
            }
        }
    }

    #[test]
    fn pointer_and_activation_are_edge_triggered() {
        let mut menu = Menu::default();
        assert!(!menu.pointer([0., 0.], None, false));
        assert!(menu.pointer([1., 0.], Some(0), false));
        assert!(!menu.pointer([2., 0.], Some(0), false));
        assert!(menu.pointer([3., 0.], Some(1), false));
        assert!(menu.activate(Some(Action::Resume)));
        assert!(!menu.activate(Some(Action::Disconnect)));
        assert_eq!(menu.pending, Some(Action::Resume));
    }

    #[test]
    fn touching_controls_share_no_pixels() {
        assert!(contains([5.0, 5.0, 10.0, 20.0], [5.0, 5.0]));
        assert!(!contains([5.0, 5.0, 10.0, 20.0], [15.0, 5.0]));
        assert!(contains([15.0, 5.0, 10.0, 20.0], [15.0, 5.0]));
    }

    #[test]
    fn splash_keeps_one_line_and_pulses_only_when_enabled() {
        let lines = [" ".to_owned(), "Hello!".to_owned()];
        assert_eq!(choice("Cześć!", &lines, 0), "Cześć!");
        assert_eq!(choice("Cześć!", &lines, 1), "Hello!");
        assert_eq!(choice("", &[], 12), "");
        assert_eq!(choice("", &lines, 2), "Hello!");
        assert_eq!(pulse(0, true), pulse(1000, true));
        assert!(pulse(250, true) > 1.0 && pulse(750, true) < 1.0);
        assert_eq!(pulse(250, false), 1.0);
    }
}
