// The pages as HTML. Addresses start with `~/`, which `build.mjs` turns into a path relative to each page.
import { achievements, companions, creatures, drops, fish, guides, makes, mentions, nameOf, recipes, stations, takes, things } from './data.mjs';
import { blocks, escape, html, inline, piece, plain } from './markdown.mjs';
import { byId, caves, groups, mods } from './mods.mjs';
import { split } from './vault.mjs';
import { clips, words } from './words.mjs';

const repository = 'https://github.com/Arkazzae/HorizonMods';
const creature = Object.fromEntries(creatures.map((c) => [c.id, c]));
const folk = Object.fromEntries(creatures.map((c) => [c.path, c]));
const shown = (mod) => [...things.values()].filter((t) => t.mod === mod && t.kind !== 'egg');
const order = ['tool', 'food', 'item', 'wear', 'decor', 'block', 'egg'];
const group = (list, key) => list.reduce((m, v) => m.set(key(v), [...(m.get(key(v)) ?? []), v]), new Map());

/** `art` gives the pictures: `icon(id)`, `portrait(creature)`, `solid(thing)`; `side` tells where a mod is installed. */
export function site(lang, { icon, portrait, looks, solid, side, version }) {
  const t = words[lang];
  const L = (v) => v[lang];
  const number = (v) => (Math.round(v * 100) / 100).toLocaleString(lang);
  const pages = new Map();
  const index = [];

  /* ----------------------------------------------------------- addresses */

  const home = `~/${lang}/index.html`;
  const modUrl = (id) => `~/${lang}/mod/${id}.html`;
  const caveUrl = (id) => `~/${lang}/cave/${id}.html`;
  const itemUrl = (id) => `~/${lang}/item/${id.replace(':', '/')}.html`;
  const creatureUrl = (id) => `~/${lang}/creature/${id.replace(':', '/')}.html`;
  const sectionUrl = (mod, id) => {
    const cave = mod === 'deepwild' && caves.find((c) => c.sections.includes(id));
    return `${cave ? caveUrl(cave.id) : modUrl(mod)}${id === 'intro' ? '' : '#' + id}`;
  };
  const urlOf = (id) => (things.has(id) ? itemUrl(id) : null);

  /* ------------------------------------------------------ words with links */

  const known = new Map();
  for (const c of creatures) known.set(L(c.name).toLowerCase(), { url: creatureUrl(c.id), face: portrait(c) });
  for (const x of things.values()) if (x.kind !== 'egg') known.set(L(x.name).toLowerCase(), { url: itemUrl(x.id), icon: x.id });
  const use = (mod, here) => ({
    image: (path) => `~/a/img/${path.split('/docs/')[1]}`,
    link(target) {
      if (/^https?:/.test(target)) return target;
      const [path, hash] = target.split('#');
      const has = (m) => !hash || guides[m].en.some((s) => s.id === hash);
      if (!path) return has(mod) ? sectionUrl(mod, hash) : null;
      const other = path.match(/^\.\.\/(\w+)$/)?.[1];
      if (other && byId[other]) return hash && has(other) ? sectionUrl(other, hash) : hash === 'resource-packs' ? `~/${lang}/install.html#packs` : modUrl(other);
      if (path === '../../README.md' && hash === 'install') return `~/${lang}/install.html`;
      if (path === '../../README.md' && hash === 'resource-packs') return `~/${lang}/install.html#packs`;
      return null;
    },
    name(text) {
      const label = plain(text);
      const hit = known.get(label.toLowerCase());
      if (!hit || hit.url === here) return null;
      return `<a class="thing" href="${hit.url}">${hit.face ? `<img class="icon" src="${hit.face}" alt="" loading="lazy">` : picture(hit.icon)}${escape(label)}</a>`;
    },
  });

  /* ------------------------------------------------------------- pictures */

  function picture(id, size = '') {
    const { src, flat } = icon(id);
    return `<img class="icon${flat ? ' flat' : ''}${size && ' ' + size}" src="${src}" alt="" loading="lazy">`;
  }
  const label = (id) => escape(L(nameOf(id)));
  function slot(ids, { count = 1, big = false, tip } = {}) {
    if (!ids?.length) return '<span class="slot"></span>';
    const some = ids.slice(0, 8);
    const url = some.length === 1 && urlOf(some[0]);
    const title = tip ?? (ids.length > 1 ? `${t.any}: ${ids.slice(0, 8).map((id) => L(nameOf(id))).join(', ')}${ids.length > 8 ? '…' : ''}` : L(nameOf(ids[0])));
    const tag = url ? 'a' : 'span';
    return `<${tag} class="slot${big ? ' big' : ''}"${url ? ` href="${url}"` : ' tabindex="0"'} data-tip="${escape(title)}" aria-label="${escape(title)}${count > 1 ? ' × ' + count : ''}"${some.length > 1 ? ' data-cycle' : ''}>${some.map((id) => picture(id)).join('')}${count > 1 ? `<b>${count}</b>` : ''}</${tag}>`;
  }

  /* -------------------------------------------------------------- recipes */

  function recipe(r, { titled = false } = {}) {
    const station = stations[r.station];
    const single = r.slots.length < 9;
    const name = r.result.name ? L(r.result.name) : L(nameOf(r.result.id));
    const notes = [];
    if (r.loose && r.slots.filter(Boolean).length > 1) notes.push(t.loose);
    if (r.time) notes.push(`${number(r.time)} ${t.time}`);
    if (r.xp) notes.push(`${number(r.xp)} ${t.xp}`);
    if (r.pot) notes.push(`<a href="${urlOf('foodandfestivities:copper_pot')}">${t.pot}</a>`);
    if (r.back?.length) notes.push(`${t.back}: ${[...new Set(r.back)].map((id) => label(id).toLowerCase()).join(', ')}`);
    if (r.result.effect) notes.push(`${escape(L(r.result.effect.name))}, ${number(r.result.effect.seconds)} s`);
    for (const m of r.needs) notes.push(`${t.needs} <a href="${modUrl(m)}">${escape(byId[m].name)}</a>`);
    const find = [name, ...r.slots.filter(Boolean).flatMap((s) => s.ids.slice(0, 8).map((id) => L(nameOf(id))))].join(' ');
    const into = r.result.name ? `<span class="slot big" tabindex="0" data-tip="${escape(name)}">${picture(`minecraft:potion#${r.result.colour}`)}</span>` : slot([r.result.id], { count: r.result.count, big: true });
    return `<article class="recipe" data-station="${r.station}" data-mod="${r.mod}" data-find="${escape(find)}">
<h3>${titled ? `${escape(name)}<small>${escape(L(station.name))}</small>` : `${picture(station.icon)}${escape(L(station.name))}`}</h3>
<div class="bench"><div class="${single ? 'line' : 'grid'}">${r.slots.map((s) => slot(s?.ids)).join('')}</div><span class="arrow${/smelt|smok|camp/.test(r.station) ? ' fire' : ''}" aria-hidden="true"></span>${into}</div>
${notes.length ? `<p>${notes.join(' · ')}</p>` : ''}</article>`;
  }

  /* ----------------------------------------------------------- the frame */

  const menu = Object.entries(groups)
    .map(([id, name]) => `<div><h2>${escape(name[lang === 'pl' ? 0 : 1])}</h2>${mods.filter((m) => m.group === id).map((m) => `<a href="${modUrl(m.id)}">${escape(m.name)}</a>`).join('')}</div>`)
    .join('');
  const tabs = [['items', 'items'], ['recipes', 'recipes'], ['creatures', 'creatures'], ['achievements', 'achievements'], ['install', 'install']];
  function page(path, { title, lead = '', body, kind = '', image = 'skyreach' }) {
    const url = `${lang}/${path}`;
    const other = `~/${lang === 'pl' ? 'en' : 'pl'}/${path}`;
    const head = title ? `${title} · HorizonMods` : 'HorizonMods wiki';
    pages.set(url, `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escape(head)}</title>
<meta name="description" content="${escape(plain(lead).slice(0, 180))}">
<meta property="og:title" content="${escape(head)}">
<meta property="og:description" content="${escape(plain(lead).slice(0, 180))}">
<meta property="og:image" content="~/a/img/${image}.webp">
<link rel="icon" href="~/a/favicon.png">
<link rel="alternate" hreflang="${lang === 'pl' ? 'en' : 'pl'}" href="${other}">
<link rel="stylesheet" href="~/a/style.css">
<script>try{document.documentElement.dataset.theme=localStorage.wikiTheme||(matchMedia('(prefers-color-scheme: dark)').matches?'night':'day')}catch{document.documentElement.dataset.theme='day'}</script>
</head>
<body class="${kind}" data-root="~/" data-lang="${lang}">
<a class="skip" href="#main">${t.skip}</a>
<header class="top"><div>
<a class="brand" href="${home}"><img src="~/a/logo.png" alt="HorizonMods" width="172" height="26"></a>
<nav aria-label="${t.menu}">
<details class="menu"><summary>${t.mods}</summary><div class="sheet">${menu}</div></details>
${tabs.map(([file, key]) => `<a href="~/${lang}/${file}.html"${path === file + '.html' ? ' aria-current="page"' : ''}>${t[key]}</a>`).join('\n')}
</nav>
<div class="tools">
<button type="button" class="seek" data-seek aria-keyshortcuts="/">${t.search}<kbd>/</kbd></button>
<button type="button" data-theme-switch aria-label="${t.theme}"><span class="sun">${t.night}</span><span class="moon">${t.day}</span></button>
<a class="tongue" data-short="${lang === 'pl' ? 'EN' : 'PL'}" href="${other}" hreflang="${lang === 'pl' ? 'en' : 'pl'}" lang="${lang === 'pl' ? 'en' : 'pl'}">${t.other}</a>
</div>
</div></header>
<main id="main">
${body}
</main>
<footer><div>
<p>${t.version} ${version.game}, Horizon <code>${version.horizon}</code></p>
<p>${t.bottom}</p>
<p><a href="${repository}">${t.code}</a></p>
</div></footer>
<dialog class="finder" aria-label="${t.search}"><form method="dialog"><input type="search" placeholder="${t.find}" aria-label="${t.search}" autocomplete="off" spellcheck="false"><button>${t.close}</button></form><ol></ol><p hidden>${t.none}</p></dialog>
<script src="~/a/search-${lang}.js" defer></script>
<script src="~/a/draw.js" defer></script>
<script src="~/a/wiki.js" defer></script>
</body>
</html>
`);
  }

  /* -------------------------------------------------------- guide sections */

  function section(mod, n, { level = 2 } = {}) {
    const s = guides[mod][lang][n];
    const h = Math.min(4, Math.max(level, s.level));
    const title = s.title && `<h${h} id="${s.id}">${inline(s.title, use(mod))}</h${h}>`;
    return `${title}${s.foreign && t.foreign ? `<p class="foreign">${t.foreign}</p>` : ''}<div${s.foreign ? ' lang="en"' : ''}>${html(s.text, use(mod))}</div>`;
  }
  const contents = (list) => `<details class="contents" open><summary>${t.onPage}</summary><nav aria-label="${t.onPage}"><ol>${list.map(([id, name, deep]) => `<li${deep ? ' class="deep"' : ''}><a href="#${id}">${inline(name, { link: () => null, image: String })}</a></li>`).join('')}</ol></nav></details>`;

  /* ------------------------------------------------------------- shelves */

  /** Items in slots, by kind. */
  const shelf = (list) => `<div class="panel"><div class="slots">${list.map((x) => slot([x.id])).join('')}</div></div>`;
  const kinds = (list) => {
    const by = group(list, (x) => x.kind);
    return order.filter((k) => by.has(k)).map((k) => `${by.size > 1 ? `<h3>${t.kinds[k]}</h3>` : ''}${shelf(by.get(k))}`).join('');
  };
  const beast = (c) => `<a class="beast" href="${creatureUrl(c.id)}" data-mod="${c.mod}" data-find="${escape(L(c.name))}"><img src="${portrait(c)}" alt="" loading="lazy"><span>${escape(L(c.name))}</span></a>`;
  const hearts = (n) => `${number(n / 2)} ♥`;

  function tree({ list }) {
    const branch = (parent) => {
      const own = list.filter((a) => a.parent === parent);
      return own.length ? `<ul>${own.map((a) => `<li>${one(a)}${branch(a.id)}</li>`).join('')}</ul>` : '';
    };
    const one = (a) => {
      const text = `<strong>${escape(L(a.title))}</strong><span>${escape(L(a.text))}</span>${a.needs ? `<small>${t.needs} ${a.needs.map((m) => byId[m]?.name ?? m).join(', ')}</small>` : ''}`;
      return `<div class="feat ${a.frame}"><span class="frame" title="${t.frames[a.frame]}">${picture(a.icon)}</span>${a.hidden ? `<details><summary>${t.secret}</summary><div>${text}</div></details>` : `<div>${text}</div>`}</div>`;
    };
    return `<div class="tree">${branch('')}</div>`;
  }

  /* ---------------------------------------------------------------- mods */

  const counts = (id) => ({ items: shown(id).length, recipes: recipes.filter((r) => r.mod === id).length, creatures: creatures.filter((c) => c.mod === id).length, achievements: achievements.find((m) => m.id === id)?.list.length ?? 0 });
  const hero = ({ title, tagline, image, crumbs = '' }) => `<div class="hero${!image ? ' bare' : /banner/.test(image) ? ' sign' : /\/art\//.test(image) ? ' drawn' : ''}">${image ? `<img src="${image}" alt="">` : ''}<div><div>${crumbs}<h1>${escape(title)}</h1><p>${escape(tagline)}</p></div></div></div>`;
  const view = (image) => (image.startsWith('art:') ? `~/a/art/${image.slice(4)}.png` : `~/a/img/${image}.webp`);
  const caveCard = (c) => `<a class="cave" href="${caveUrl(c.id)}"><img${c.image.startsWith('art:') ? ' class="flat"' : ''} src="${view(c.image)}" alt="" loading="lazy"><strong>${escape(L(c.name))}</strong><span>${escape(L(c.depth))}</span></a>`;

  const caught = new Map(fish.map((f) => [f.id, f]));
  const long = ({ cm }) => `${cm[0] === cm[1] ? number(cm[0]) : `${number(cm[0])}–${number(cm[1])}`} cm`;
  function fishAlbum() {
    const row = (f) => `<tr><td>${use('angler').name(L(nameOf(f.id))) ?? label(f.id)}</td><td>${[...new Set(f.where.map(L))].join(', ')}${f.needs?.length ? ` <small>(${t.needs} Deepwild)</small>` : ''}</td><td>${f.weight ? t.rare[f.weight] : ''}</td><td class="n">${f.cm ? long(f) : ''}</td><td>${f.bait ? `<span class="thing">${picture(f.bait)}${label(f.bait)}</span>` : ''}</td></tr>`;
    return `<h2 id="album">${t.fish}</h2><div class="wide"><table class="album"><thead><tr><th>${t.species}</th><th>${t.habitat}</th><th>${t.rarity}</th><th class="n">${t.length}</th><th>${t.bait}</th></tr></thead><tbody>${fish.map(row).join('')}</tbody></table></div>`;
  }

  for (const m of mods) {
    // The caves have pages of their own, but not everything in Deepwild lives in one.
    const sections = guides[m.id].en.flatMap((s, n) => (m.id === 'deepwild' && caves.some((c) => c.sections.includes(s.id)) ? [] : [n]));
    const n = counts(m.id);
    const mates = companions.filter((l) => l.owner === m.id);
    const own = shown(m.id);
    const list = sections.slice(1).map((i) => [guides[m.id].en[i].id, guides[m.id][lang][i].title, guides[m.id].en[i].level > 2]);
    if (m.id === 'deepwild') list.push(['caves', t.caves]);
    if (m.id === 'angler') list.push(['album', t.fish]);
    for (const key of ['creatures', 'items', 'achievements']) if (n[key]) list.push([key, t[key]]);
    if (mates.length) list.push(['together', t.together]);
    const facts = `<aside class="facts"><dl>
<div><dt>${t.sideTitle}</dt><dd>${t.side[side(m.id)]}</dd></div>
${Object.values(n).some(Boolean) ? `<div><dt>${t.has}</dt><dd>${Object.entries(n).filter(([, v]) => v).map(([k, v]) => `<a href="${k === 'recipes' ? `~/${lang}/recipes.html?mod=${m.id}` : '#' + k}">${t.count[k](v)}</a>`).join('<br>')}</dd></div>` : ''}
</dl>${list.length > 1 ? contents(list) : ''}</aside>`;
    page(`mod/${m.id}.html`, {
      title: m.name, lead: L(m.tagline), kind: 'mod', image: m.image || 'skyreach',
      body: `${hero({ title: m.name, tagline: L(m.tagline), image: m.image ? `~/a/img/${m.image}.webp` : `~/a/banner/${m.id}.png` })}
<div class="columns">${facts}<article class="text">
${sections.map((i) => section(m.id, i)).join('\n').replace(new RegExp(`<figure><img src="~/a/img/${m.image || '-'}\\.webp"[^>]*>(?:<figcaption>.*?</figcaption>)?</figure>`), '')}
${m.id === 'deepwild' ? `<h2 id="caves">${t.caves}</h2><div class="caves">${caves.map(caveCard).join('')}</div>` : ''}
${m.id === 'angler' ? fishAlbum() : ''}
${n.creatures ? `<h2 id="creatures">${t.creatures}</h2><div class="beasts">${creatures.filter((c) => c.mod === m.id).map(beast).join('')}</div>` : ''}
${n.items ? `<h2 id="items">${t.items}</h2>${kinds(own)}` : ''}
${n.achievements ? `<h2 id="achievements">${t.achievements}</h2>${tree(achievements.find((a) => a.id === m.id))}` : ''}
${mates.length ? `<h2 id="together">${t.together}</h2><ul class="mates">${mates.map((l) => `<li><a href="${modUrl(l.other)}"><img src="~/a/banner/${l.other}.png" alt="${escape(byId[l.other].name)}" loading="lazy"></a><p>${escape(L(l.text))}</p></li>`).join('')}</ul>` : ''}
</article></div>`,
    });
    index.push([m.name, t.from, modUrl(m.id), `~/a/mark/${m.id}.png`, 1]);
    for (const i of sections.slice(1)) index.push([plain(guides[m.id][lang][i].title), m.name, sectionUrl(m.id, guides[m.id].en[i].id), `~/a/mark/${m.id}.png`, 0]);
  }

  /* --------------------------------------------------------------- caves */

  for (const [n, c] of caves.entries()) {
    const at = (id) => guides.deepwild.en.findIndex((s) => s.id === id);
    const list = c.sections.map((id) => [id, guides.deepwild[lang][at(id)].title, guides.deepwild.en[at(id)].level > 2]);
    const folks = c.folk.map((id) => folk[id]).filter(Boolean);
    // The first heading repeats the name of the cave.
    const text = c.sections.map((id, i) => {
      const s = section('deepwild', at(id));
      return i || plain(guides.deepwild[lang][at(id)].title) !== L(c.name) ? s : `<div id="${id}">${s.replace(/^<h\d[^>]*>.*?<\/h\d>/, '')}</div>`;
    }).join('\n');
    const around = [caves[n - 1], caves[n + 1]];
    page(`cave/${c.id}.html`, {
      title: L(c.name), lead: L(c.depth), kind: 'mod', image: c.image.startsWith('art:') ? 'deepwild' : c.image,
      body: `${hero({ title: L(c.name), tagline: L(c.depth), image: view(c.image), crumbs: `<a class="up" href="${modUrl('deepwild')}">Deepwild</a>` })}
<div class="columns"><aside class="facts">${contents(list)}</aside><article class="text">
${text.replace(new RegExp(`<figure><img src="~/a/img/${c.image || '-'}\\.webp"[^>]*>(?:<figcaption>.*?</figcaption>)?</figure>`), '')}
${folks.length ? `<h2 id="lives">${t.lives}</h2><div class="beasts">${folks.map(beast).join('')}</div>` : ''}
<nav class="around">${around.map((o, i) => (o ? `<a href="${caveUrl(o.id)}"${i ? ' class="next"' : ''}>${escape(L(o.name))}</a>` : '<span></span>')).join('')}</nav>
</article></div>`,
    });
    index.push([L(c.name), 'Deepwild', caveUrl(c.id), view(c.image), 2]);
    for (const [id, title] of list.slice(1)) index.push([plain(title), L(c.name), `${caveUrl(c.id)}#${id}`, '~/a/mark/deepwild.png', 0]);
  }

  /* --------------------------------------------------- what the guide says */

  /** Up to a few pieces of the guides about a name. The first one may open the page. */
  function quotes(list, here, most = 4) {
    const seen = new Set();
    return list.slice(0, most).flatMap((m) => {
      const s = guides[m.mod][lang][m.n];
      const text = m.at ? piece(s.text, m.at, use(m.mod, here)) : '';
      if (!text || seen.has(text)) return [];
      seen.add(text);
      return [{ text, mod: m.mod, url: sectionUrl(m.mod, m.id), title: plain(s.title) || byId[m.mod].name, own: m.own }];
    });
  }
  const quoted = (q) => `<blockquote>${q.text}<footer><a href="${q.url}">${escape(q.title)}</a>, ${escape(byId[q.mod].name)}</footer></blockquote>`;

  const range = (r) => (r.min === r.max ? (r.max === 1 ? '' : ` × ${r.max}`) : ` × ${r.min}–${r.max}`);
  const how = (r) => [r.silk && t.silk, r.shears && t.shears, r.share && r.share < 1 && `${number(Math.round(r.share * 100))}% ${t.chance}`].filter(Boolean).join(', ');
  const named = (id) => (urlOf(id) ? `<a class="thing" href="${urlOf(id)}">${picture(id)}${label(id)}</a>` : `<span class="thing">${picture(id)}${label(id)}</span>`);
  const row = (name, value) => (value === undefined || value === '' || value === null ? '' : `<div><dt>${name}</dt><dd>${value}</dd></div>`);
  const stage = (model, name, poster) => `<div class="stage" data-model="${model}"><canvas role="img" aria-label="${escape(name)}"></canvas>${poster}<p>${t.turn}</p></div>`;

  /* --------------------------------------------------------------- items */

  for (const x of things.values()) {
    const name = L(x.name);
    const here = itemUrl(x.id);
    const made = makes.get(x.id) ?? [];
    const taken = (takes.get(x.id) ?? []).filter((r) => r.result.id !== x.id);
    const found = (drops.get(x.id) ?? []).filter((d) => d.creature || things.has(d.block));
    const said = x.kind === 'egg' ? [] : quotes(mentions(x.name, x.mod), here, 5);
    const body = solid(x);
    const beastly = x.kind === 'egg' && creature[x.id.replace('_spawn_egg', '')];
    page(`item/${x.ns}/${x.path}.html`, {
      title: name, lead: said[0] ? said[0].text.replace(/<[^>]+>/g, ' ') : `${name}, ${byId[x.mod].name}`, kind: 'entry',
      body: `<div class="sheet-page"><nav class="crumbs"><a href="~/${lang}/items.html">${t.items}</a><a href="${modUrl(x.mod)}">${escape(byId[x.mod].name)}</a></nav>
<h1${/\S{13}/.test(name) ? ' class="long"' : ''}>${escape(name)}</h1>
<div class="look">${body ? stage(body, name, picture(x.id, 'huge')) : `<div class="stage still">${picture(x.id, 'huge')}</div>`}
<dl class="stats">
${row(t.from, `<a href="${modUrl(x.mod)}">${escape(byId[x.mod].name)}</a>`)}
${row(t.hunger, x.food && number(x.food.hunger))}${row(t.saturation, x.food && number(x.food.saturation))}
${row(t.effect, x.effects.map((e) => `${escape(L(e.name))}${e.level > 1 ? ' ' + 'I'.repeat(e.level) : ''}${e.seconds ? `, ${number(e.seconds)} s` : ''}`).join('<br>'))}
${row(t.habitat, caught.get(x.id) && [...new Set(caught.get(x.id).where.map(L))].join(', '))}${row(t.rarity, t.rare[caught.get(x.id)?.weight])}${row(t.length, caught.get(x.id)?.cm && long(caught.get(x.id)))}${row(t.bait, caught.get(x.id)?.bait && named(caught.get(x.id).bait))}
${row(t.light, x.light)}${row(t.lasts, x.wear)}${row(t.stack, x.stack)}
</dl></div>
<div class="text">
${x.lore.map((l) => `<p class="lore">${escape(L(l))}</p>`).join('')}
${said[0] ? `<div class="lead">${quoted(said[0])}</div>` : ''}
${beastly ? `<div class="beasts">${beast(beastly)}</div>` : ''}
${made.length ? `<h2>${t.make}</h2><div class="recipes">${made.map((r) => recipe(r)).join('')}</div>` : ''}
${found.length ? `<h2>${t.get}</h2><ul class="found">${found.map((d) => `<li>${d.creature ? `<a class="thing" href="${creatureUrl(d.creature.id)}"><img class="icon" src="${portrait(d.creature)}" alt="" loading="lazy">${escape(L(d.creature.name))}</a>` : named(d.block)}<span>${range(d).replace(' × ', '') || 1}${how(d) ? `, ${how(d)}` : ''}</span></li>`).join('')}</ul>` : ''}
${x.drops?.length ? `<h2>${t.selfDrop}</h2><ul class="found">${x.drops.map((d) => `<li>${named(d.id)}<span>${range(d).replace(' × ', '') || 1}${how(d) ? `, ${how(d)}` : ''}</span></li>`).join('')}</ul>` : ''}
${taken.length ? `<h2>${t.use}</h2><div class="recipes">${taken.slice(0, 6).map((r) => recipe(r, { titled: true })).join('')}</div>${taken.length > 6 ? `<h3>${t.more}</h3><div class="panel"><div class="slots">${taken.slice(6).map((r) => slot([r.result.id])).join('')}</div></div>` : ''}` : ''}
${said.length > 1 ? `<h2>${t.read}</h2>${said.slice(1).map(quoted).join('')}` : ''}
</div></div>`,
    });
    if (x.kind !== 'egg') index.push([name, byId[x.mod].name, here, icon(x.id).src, icon(x.id).flat ? 1 : 2]);
  }

  /* ----------------------------------------------------------- creatures */

  for (const c of creatures) {
    const name = L(c.name);
    const here = creatureUrl(c.id);
    const list = mentions(c.name, c.mod);
    const own = list.find((m) => m.own);
    const rest = quotes(list.filter((m) => m !== own), here, 6);
    const moves = c.model.clips.filter((k) => clips[k.name]);
    const figure = looks(c);
    page(`creature/${c.ns}/${c.path}.html`, {
      title: name, lead: rest[0] ? rest[0].text.replace(/<[^>]+>/g, ' ') : name, kind: 'entry',
      body: `<div class="sheet-page"><nav class="crumbs"><a href="~/${lang}/creatures.html">${t.creatures}</a><a href="${modUrl(c.mod)}">${escape(byId[c.mod].name)}</a></nav>
<h1${/\S{13}/.test(name) ? ' class="long"' : ''}>${escape(name)}</h1>
<div class="look">${stage(`creature/${c.ns}/${c.path}`, name, `<img class="huge" src="${portrait(c)}" alt="">`)}
${figure.length > 1 ? `<div class="choice" role="group" aria-label="${t.look}">${figure.map((src, i) => `<button type="button" data-look="${i}" aria-pressed="${!i}" aria-label="${t.look} ${i + 1}"><img src="${src}" alt=""></button>`).join('')}</div>` : ''}
${moves.length > 1 ? `<div class="moves" role="group" aria-label="${t.clip}">${moves.map((k) => `<button type="button" data-clip="${k.name}" aria-pressed="false">${L(clips[k.name])}</button>`).join('')}</div>` : ''}
<dl class="stats">
${row(t.from, `<a href="${modUrl(c.mod)}">${escape(byId[c.mod].name)}</a>`)}
${row(t.health, c.health && hearts(c.health))}${row(t.damage, c.damage || undefined)}${row(t.armour, c.armour)}
${row(t.size, c.size[0] && `${number(c.size[0])} × ${number(c.size[1])} ${t.blocks}`)}
${row(t.peaceful, c.peaceful ? t.yes : t.no)}
</dl></div>
<div class="text">
${own ? section(own.mod, own.n).replace(/^<h\d[^>]*>.*?<\/h\d>/, '') : rest[0] ? `<div class="lead">${quoted(rest[0])}</div>` : ''}
${c.drops.length ? `<h2>${t.leaves}</h2><ul class="found">${c.drops.map((d) => `<li>${named(d.id)}<span>${range(d).replace(' × ', '') || 1}${how(d) ? `, ${how(d)}` : ''}</span></li>`).join('')}</ul>` : ''}
${rest.length > (own ? 0 : 1) ? `<h2>${t.read}</h2>${rest.slice(own ? 0 : 1).map(quoted).join('')}` : ''}
</div></div>`,
    });
    index.push([name, t.creatures, here, portrait(c), 2]);
  }

  /* --------------------------------------------------------------- lists */

  const title = (name, lead) => `<div class="title"><h1>${name}</h1><p>${lead}</p></div>`;
  const choice = (key, all, options) => `<select data-by="${key}" aria-label="${all}"><option value="">${all}</option>${options.map(([v, n]) => `<option value="${v}">${escape(n)}</option>`).join('')}</select>`;
  const sieve = (selects, total) => `<form class="sieve" role="search"><input type="search" placeholder="${t.typeHere}" aria-label="${t.filter}" autocomplete="off">${selects}<output>${t.shown} <b>${total}</b> ${t.of} ${total}</output></form>`;
  const withItems = mods.filter((m) => shown(m.id).length);

  page('items.html', {
    title: t.items, lead: t.itemsLead, kind: 'list',
    body: `${title(t.items, t.itemsLead)}${sieve(choice('mod', t.allMods, withItems.map((m) => [m.id, m.name])) + choice('kind', t.every, order.filter((k) => k !== 'egg').map((k) => [k, t.kinds[k]])), withItems.reduce((n, m) => n + shown(m.id).length, 0))}
${withItems.map((m) => `<section class="lot"><h2><a href="${modUrl(m.id)}">${escape(m.name)}</a></h2><div class="panel"><div class="slots">${shown(m.id).sort((a, b) => order.indexOf(a.kind) - order.indexOf(b.kind)).map((x) => slot([x.id]).replace('class="slot"', `class="slot" data-mod="${m.id}" data-kind="${x.kind}" data-find="${escape(L(x.name))}"`)).join('')}</div></div></section>`).join('')}`,
  });

  const cooks = mods.filter((m) => recipes.some((r) => r.mod === m.id));
  page('recipes.html', {
    title: t.recipes, lead: t.recipesLead, kind: 'list',
    body: `${title(t.recipes, t.recipesLead)}${sieve(choice('mod', t.allMods, cooks.map((m) => [m.id, m.name])) + choice('station', t.allStations, Object.entries(stations).map(([k, s]) => [k, L(s.name)])), recipes.length)}
${cooks.map((m) => `<section class="lot"><h2><a href="${modUrl(m.id)}">${escape(m.name)}</a></h2><div class="recipes">${recipes.filter((r) => r.mod === m.id).map((r) => recipe(r, { titled: true })).join('')}</div></section>`).join('')}`,
  });

  page('creatures.html', {
    title: t.creatures, lead: t.creaturesLead, kind: 'list',
    body: `${title(t.creatures, t.creaturesLead)}${sieve(choice('mod', t.allMods, mods.filter((m) => creatures.some((c) => c.mod === m.id)).map((m) => [m.id, m.name])), creatures.length)}
${mods.filter((m) => creatures.some((c) => c.mod === m.id)).map((m) => `<section class="lot"><h2><a href="${modUrl(m.id)}">${escape(m.name)}</a></h2><div class="beasts">${creatures.filter((c) => c.mod === m.id).map(beast).join('')}</div></section>`).join('')}`,
  });

  page('achievements.html', {
    title: t.achievements, lead: t.achievementsLead, kind: 'list',
    body: `${title(t.achievements, t.achievementsLead)}<div class="branches">${achievements.map((m) => `<section id="${m.id}"><h2><a href="${modUrl(m.id)}">${escape(m.name)}</a></h2>${tree(m)}</section>`).join('')}</div>`,
  });

  /* ------------------------------------------------------------- install */

  const sides = group(mods, (m) => side(m.id));
  const steps = {
    pl: `<p>Mody działają w <a href="https://github.com/horizon-rust/horizon">Horizon Launcherze</a>, na Minecrafcie ${version.game} i Horizonie <code>${version.horizon}</code>. Pierwsze wydanie jest jeszcze w przygotowaniu, więc na razie każdy mod trzeba <a href="${repository}#build-from-source">zbudować ze źródeł</a>.</p>
<ol><li>Wybierz w launcherze instancję z tą samą wersją Minecrafta i Horizona.</li><li>Skopiuj wybrane pliki <code>.hmod</code> do folderu <code>horizon-native-mods</code> tej instancji.</li><li>Włącz mody w launcherze, zbuduj mody natywne i uruchom grę. Po podmianie pliku zbuduj je jeszcze raz.</li></ol>`,
    en: `<p>The mods run in <a href="https://github.com/horizon-rust/horizon">Horizon Launcher</a>, on Minecraft ${version.game} and Horizon <code>${version.horizon}</code>. The first release is still in development, so for now you have to <a href="${repository}#build-from-source">build each mod from source</a>.</p>
<ol><li>Pick an instance with the same versions of Minecraft and Horizon in the launcher.</li><li>Copy the <code>.hmod</code> files you want into the <code>horizon-native-mods</code> folder of that instance.</li><li>Enable the mods in the launcher, build native mods and start the game. Build them again after replacing a file.</li></ol>`,
  };
  const about = {
    pl: { where: 'Kto instaluje który mod', both: 'Ta sama wersja u hosta i u każdego gracza.', server: 'Wystarczy na serwerze albo na komputerze, który prowadzi świat. Reszta dołącza bez instalowania.', client: 'Tylko u tych, którzy chcą z nich korzystać.', packs: 'Paczka zasobów', pack: [['Dynamics', 'Ruch rąk i ciała przy pracy, walce, jedzeniu i gestach. Wymaga Better Perspective.']], packLead: 'Skopiuj plik ZIP do folderu <code>resourcepacks</code> i włącz paczkę w grze w menu paczek zasobów.' },
    en: { where: 'Who installs which mod', both: 'The same version on the host and for every player.', server: 'Enough on the server or on the computer that hosts the world. Everyone else joins without installing them.', client: 'Only for those who want the feature.', packs: 'Resource pack', pack: [['Dynamics', 'Hand and body motion for work, combat, meals and gestures. It requires Better Perspective.']], packLead: 'Copy the ZIP file into the <code>resourcepacks</code> folder and turn the pack on under Resource Packs in the game.' },
  }[lang];
  page('install.html', {
    title: t.install, lead: steps[lang], kind: 'list',
    body: `<div class="narrow text"><h1>${t.install}</h1>${steps[lang]}
<h2>${about.where}</h2>${['both', 'server', 'client'].map((s) => `<h3>${t.side[s]}</h3><p>${about[s]}</p><ul class="signs">${sides.get(s).map((m) => `<li><a href="${modUrl(m.id)}"><img src="~/a/banner/${m.id}.png" alt="${escape(m.name)}" loading="lazy"></a></li>`).join('')}</ul>`).join('')}
<h2 id="packs">${about.packs}</h2><p>${about.packLead}</p><dl class="packs">${about.pack.map(([n, d]) => `<div><dt>${n}</dt><dd>${d}</dd></div>`).join('')}</dl></div>`,
  });

  /* ---------------------------------------------------------------- home */

  const sign = (m) => `<li><a href="${modUrl(m.id)}"><img src="~/a/banner/${m.id}.png" alt="${escape(m.name)}" width="1600" height="448" loading="lazy"></a><p>${escape(L(m.tagline))}</p></li>`;
  const of = (...g) => mods.filter((m) => g.includes(m.group)).map(sign).join('');
  const n = { mods: mods.length, items: [...things.values()].filter((x) => x.kind !== 'egg').length, recipes: recipes.length, creatures: creatures.length };
  const layer = (id, from, to, heading, body) => `<section class="layer ${id}" data-from="${from}" data-to="${to}"><div class="band"></div><div class="fill"><h2>${heading}</h2>${body}</div></section>`;
  const names = (id) => escape(groups[id][lang === 'pl' ? 0 : 1]);
  page('index.html', {
    title: '', lead: t.pitch(n), kind: 'world',
    body: `<div class="gauge" aria-hidden="true"><b>Y 320</b></div>
<section class="layer sky" data-from="320" data-to="110"><div class="band"><div class="welcome"><h1><img src="~/a/logo.png" alt="HorizonMods wiki"></h1><p>${t.pitch(n)}</p><button type="button" class="seek" data-seek>${t.find}<kbd>/</kbd></button></div></div><div class="fill"><h2>${names('sky')}</h2><ul class="signs">${of('sky')}</ul></div></section>
${layer('land', 110, 64, names('land'), `<ul class="signs">${of('land')}</ul>`)}
${layer('home', 64, 50, names('home'), `<ul class="signs">${of('home')}</ul>`)}
${layer('deep', 45, -59, names('deep'), `<div class="beside"><a href="${modUrl('deepwild')}"><img src="~/a/banner/deepwild.png" alt="Deepwild" width="1600" height="448" loading="lazy"></a><div>${html(blocks(guides.deepwild[lang][0].text)[0], use('deepwild'))}</div></div><div class="caves">${caves.map(caveCard).join('')}</div>`)}
${layer('bedrock', -60, -64, lang === 'pl' ? 'Ekran, dźwięk i serwer' : 'Screen, sound and server', `<ul class="signs">${of('screen', 'host')}</ul>`)}`,
  });

  // A section that only repeats the name of a thing is one click away from it anyway.
  const titles = new Set(index.filter((e) => e[4]).map((e) => e[0].toLowerCase()));
  return { pages, index: index.filter((e) => e[4] || !titles.has(e[0].toLowerCase())) };
}
