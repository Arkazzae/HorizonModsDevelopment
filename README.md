# HorizonMods

Twenty-one native Minecraft mods for [Horizon Launcher](https://github.com/horizon-rust/horizon).
The first release, **0.1.0**, is in development. Build individual mods from
source for **Minecraft 26.4.1** on Horizon **`nightly-2026-12-28-a397cae`**.

[Wiki for players](https://arkazzae.github.io/HorizonModsDevelopment/) · [Screenshots](#screenshots) · [Build from source](#build-from-source) · [Install](#install) · [Settings](#settings) · [Achievements](#achievements) · [Contribute](CONTRIBUTING.md)

## Client only

Install these on the computer of each player who wants the feature.

<table>
<tr>
<td width="50%" valign="top">
<a href="mods/betterperspective"><img src="docs/banners/betterperspective.png" alt="Better Perspective"></a><br>
Free third-person camera with optional <a href="#resource-packs">3D item models and player animations</a><br>
<code>tools/betterperspective pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/frostui"><img src="docs/banners/frostui.png" alt="Frost UI"></a><br>
Custom menus, movable HUD widgets, winter snow, inventory blur and an offline layout editor<br>
<code>tools/frostui pack</code>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="mods/sightline"><img src="docs/banners/sightline.png" alt="Sightline"></a><br>
Names, health and light levels under the crosshair<br>
<code>tools/sightline pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/skyreach"><img src="docs/banners/skyreach.png" alt="Skyreach"></a><br>
Water, lava, ice and sky shaders with weather-dependent terrain distance<br>
<code>tools/skyreach pack</code>
</td>
</tr>
</table>

## Host only

Install these on the dedicated server or the computer hosting the world.
Joining players can use the commands, dialogs and effects without installing either mod.

<table>
<tr>
<td width="50%"><a href="mods/breakfall"><img src="docs/banners/breakfall.png" alt="Breakfall"></a></td>
<td width="50%">
Falling trees, ore veins that crack and scatter fragments, and 5×5 crop harvesting<br>
<code>tools/breakfall pack</code>
</td>
</tr>
<tr>
<td width="50%"><a href="mods/essentials"><img src="docs/banners/essentials.png" alt="Essentials"></a></td>
<td width="50%">
Homes, teleport requests, sleep and dimension rules, mob spawning, permissions and inventory recovery<br>
<code>tools/essentials pack</code>
</td>
</tr>
</table>

## Host and players

Use the same version on the host and every player's client.

<table>
<tr>
<td width="50%" valign="top">
<a href="mods/angler"><img src="docs/banners/angler.png" alt="Angler"></a><br>
Rod upgrades, a fishing minigame and a 33-species album<br>
<code>tools/angler pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/deepwild"><img src="docs/banners/deepwild.png" alt="Deepwild"></a><br>
Ice caves and frost gardens, river halls full of ferns, giant mushrooms with walking Caplings, burst geodes full of giant crystals, desert caves lit by lightning glass, hot springs, the Icicle Lurker and the Vine Snatcher<br>
<code>tools/deepwild pack</code>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="mods/foodandfestivities"><img src="docs/banners/foodandfestivities.png" alt="Food &amp; Festivities"></a><br>
Kitchen stations, crops, a food journal, appetite and extra hearts for a varied diet<br>
<code>tools/foodandfestivities pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/furnitureanddecor"><img src="docs/banners/furnitureanddecor.png" alt="Furniture &amp; Decor"></a><br>
118 pieces of furniture, kitchen fittings, paintings, clocks and ornaments with a carpentry table to craft them<br>
<code>tools/furnitureanddecor pack</code>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="mods/heknockstwice"><img src="docs/banners/heknockstwice.png" alt="He Knocks Twice"></a><br>
Night encounters with the Postman and a seven-minute escape<br>
<code>tools/heknockstwice pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/hydroflow"><img src="docs/banners/hydroflow.png" alt="Hydroflow"></a><br>
Rivers that flow to the sea, storm waves that carry boats, surf, splashes and foaming waterfalls<br>
<code>tools/hydroflow pack</code>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="mods/lifeline"><img src="docs/banners/lifeline.png" alt="Lifeline"></a><br>
Teammate rescue and gear recovery after death<br>
<code>tools/lifeline pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/pulse"><img src="docs/banners/pulse.png" alt="Pulse"></a><br>
Frame and tick timings, profiling, optimizations and chunk pregeneration<br>
<code>tools/pulse pack</code>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="mods/snowbound"><img src="docs/banners/snowbound.png" alt="Snowbound"></a><br>
Sleds, husky teams and reindeer<br>
<code>tools/snowbound pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/toysandgadgets"><img src="docs/banners/toysandgadgets.png" alt="Toys &amp; Gadgets"></a><br>
Grappling hooks, a glider, skates, sonar and weapons<br>
<code>tools/toysandgadgets pack</code>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="mods/trailbound"><img src="docs/banners/trailbound.png" alt="Trailbound"></a><br>
Shared chalk drawings, signposts, travel crystals and backpacks<br>
<code>tools/trailbound pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/voxtrail"><img src="docs/banners/voxtrail.png" alt="Voxtrail"></a><br>
Proximity voice chat and room acoustics<br>
<code>tools/voxtrail pack</code>
</td>
</tr>
<tr>
<td width="50%" valign="top">
<a href="mods/wardrobe"><img src="docs/banners/wardrobe.png" alt="Wardrobe"></a><br>
Headwear, 19 outfits and a shared back slot over armor<br>
<code>tools/wardrobe pack</code>
</td>
<td width="50%" valign="top">
<a href="mods/weatherfront"><img src="docs/banners/weatherfront.png" alt="Weatherfront"></a><br>
Physical snow, fog, blizzards, wetness and cold<br>
<code>tools/weatherfront pack</code>
</td>
</tr>
</table>

### [Undersky](mods/undersky) · World generation preview

Choose **Undersky** in Create World for a 1,024-block Overworld with sea
level at Y 63 and bedrock at Y −512. Build it with `tools/undersky pack`.

## Build from source

Run commands in Bash from the repository root. Start with rustup and install
the Horizon CLI at the revision pinned in the mod manifests.

```sh
rustup toolchain install 1.99.1 --profile minimal
cargo +1.99.1 install --locked --git https://github.com/horizon-rust/horizon --rev a397caeaceaf33013856fcc42e439022effa5edb cargo-horizon-mod
```

| Additional requirement | Where you need it |
| --- | --- |
| Node.js 24+ | All mods except Breakfall, Essentials, Hydroflow, Pulse, Sightline, Skyreach and Undersky |
| Python 3.9+ | Better Perspective and its resource pack, Deepwild, Trailbound, Wardrobe, Furniture & Decor model archives, Angler model exports and selected Pulse tools |
| Python 3.11+ and rsync | Skyreach. Its [shader tests](mods/skyreach#build-on-linux) also require `horizon-shader`. |
| pkg-config and ALSA development headers | Voxtrail on Linux |

Pick one build command from the tables above. For example, to build Angler
and run its tests, use the following commands.

```sh
tools/angler pack
tools/angler test
```

Every mod supports `pack` and `test`. Start with `pack` on a fresh checkout
so the Horizon CLI can fetch the pinned SDK into `.horizon/` before any
standalone Cargo tests. Some mods run tests during packaging as well.
The scripts copy shared sources and generate any required assets.
For Hydroflow, Skyreach and Weatherfront, the CLI reports that native mixins
require the launcher. The scripts still check the archives. The launcher compiles
the native code during installation.

## Install

1. Select the matching Minecraft and Horizon versions in your launcher instance.
2. Copy the selected `.hmod` files from `dist/` into the instance's `horizon-native-mods` folder.
3. Enable the mods in the launcher, build native mods and start the game. Rebuild native mods after replacing an archive.

For a dedicated server, build the [Voxtrail relay](mods/voxtrail#build-and-test)
with `tools/voxtrail server` and use `dist/server/voxtrail.hmod` in the server
export. Keep `dist/voxtrail.hmod` on clients and LAN hosts. Both packages
have the same mod ID, so install only one per instance.

To share native mods, include the `horizon-native-mods` folder and
`horizon-mods.txt` from a clean instance. The pinned launcher's instance
export omits native archives. Extract the files directly into a fresh
instance and build native mods before connecting.

## Resource pack

Run `tools/resourcepacks pack` with Node.js 24+ and Python 3.9+ to build
**Dynamics**. `tools/betterperspective pack` also builds it alongside the camera mod.
Copy `dist/dynamics.zip` to the client's `resourcepacks/` folder and enable it in
**Options → Resource Packs**.

Dynamics adds hand and body motion for tools, combat, meals and gestures. It requires
[Better Perspective](mods/betterperspective#resource-pack). The camera works without it.

## Settings

Use `/breakfall` to choose which tools harvest multiple blocks. Tree and crop
harvesting moved from Essentials to [Breakfall](mods/breakfall). Install both
host packages to keep harvesting with your existing Essentials permissions.

For [Essentials](mods/essentials), open `/essentials admin` in the world.
Use `/essentials help` for available commands and `/essentials lang pl` for Polish.

Join a world once, then open **Options → Mods** and select the mod's configuration.
For mods that save settings to `config/<mod id>/client.toml`, close the game before
editing the file by hand. Choice numbers start at zero and colors use quoted hex
values such as `"#f4efe2"`.

Mods that add to each other list their companions under **Works with** on the
same page. Hover over one to see what it adds and where to install it. A pop-up
names missing companions once, soon after you join a world.

- Open [Frost UI’s layout editor](web/index.html) locally or use [Studio](mods/frostui/README.md#live-java-preview) for a live Java preview. In either menu, **F9** reloads the layout and **F8** toggles the original screen. In a world **F7** opens the [keyboard with all key bindings](mods/frostui/README.md#key-bindings).
- Press **J** for the [food journal](mods/foodandfestivities#food-journal).
- Select **Skyreach** in **Options → Video Settings → Shaders → Shader Packs**.
- Press **H** for the [Voxtrail mixer](mods/voxtrail#controls). The host sets the [voice port](mods/voxtrail#voice-port) separately.
- [Trailbound](mods/trailbound) stores chalk preferences in Horizon.

## Achievements

Every mod for host and players except [Hydroflow](mods/hydroflow) and
[Pulse](mods/pulse) has achievements of its own. They hang from one tree named
HorizonMods in the game's **Advancements** screen, with a branch for each mod in
the world. A few need two mods and appear only with both. With
[Frost UI](mods/frostui#achievements) the tree gets a screen of its own.

![The spruce with the branches of Furniture & Decor, Food & Festivities, Trailbound and Angler](docs/frostui-achievements.webp)

Add a mod to a world you already play and it looks back where it can: fish in
the album, foods in the journal and clothes you wear count from the next login.

## Screenshots

### [Skyreach](mods/skyreach)

![Skyreach at sunset on a forest shore](docs/skyreach.webp)

### [Weatherfront](mods/weatherfront)

![Warming up by a campfire during snowfall in a village, with two wetness drops beside the hotbar](docs/weatherfront.webp)

### [Deepwild](mods/deepwild)

![A dark Icicle Lurker with amber eyes on the ice bridge, next to an open Echo Blossom and a lantern](docs/deepwild-ambush.webp)

[Ambush on the bridge](mods/deepwild#icicle-lurker) · Staged in an Ice Rift with Skyreach and ray tracing.

![A Vine Snatcher with open jaws under a glowing willow, next to a Moss Snail](docs/deepwild-snatcher.webp)

[Under the willow](mods/deepwild#vine-snatcher) · Staged in a Fern Garden with Skyreach and ray tracing.

![A player in the forager's outfit with a row of eight Caplings behind, under giant mushrooms](docs/deepwild-halls.webp)

[A walk with the hat on](mods/deepwild#mushroom-halls) · Staged in a Mushroom Hall with Skyreach and ray tracing.

![Giant violet crystals leaning across a burst geode, with a Crystal Sloth hanging under one of them](docs/deepwild-crystals.webp)

[Inside a burst geode](mods/deepwild#crystal-caves) · A naturally generated Crystal Cave with Skyreach.

![A long dark scolopendra hangs from the roof of a grey geode full of black crystals and feels around with its antennae](docs/deepwild-scolopendra.webp)

[Don't move](mods/deepwild#crystal-scolopendra) · Staged in the black geode of a Crystal Cave with Skyreach.

![A shaft of daylight falls from a tube of glass into a narrow sandstone cave, with pale veins of glass in the walls](docs/deepwild-storm.webp)

[Daylight in a Storm Cave](mods/deepwild#storm-caves) · A naturally generated cave with Skyreach and ray tracing.

![Two Springbacks at a pool of hot water in a cave, with horsetails of different heights](docs/deepwild-springs.webp)

[Hot Springs](mods/deepwild#hot-springs) · Staged in a naturally generated cave without shaders.

![The Brood Mother asleep in a hall of violet flesh, between a pool of yellow acid and hundreds of eggs](docs/deepwild-brood-warrens.webp)

[Brood Warrens](mods/deepwild#brood-warrens) · A naturally generated nest without shaders.

![Ice ferns beneath an arch of lamps and echo ice in a naturally generated Frost Garden, with Skyreach shaders](docs/deepwild.webp)

### [Wardrobe](mods/wardrobe)

![A player wearing Santa’s outfit on fresh snow](docs/wardrobe.webp)

### [Voxtrail](mods/voxtrail)

![Voxtrail sound settings with separate voice and world reverb](docs/voxtrail.webp)

### [Sightline](mods/sightline)

![A bee above a cherry grove with its name, health and ID](docs/sightline.webp)

### [Snowbound](mods/snowbound)

![A reindeer facing four huskies harnessed to a sled on a snowy shore](docs/snowbound.webp)

### [Angler](mods/angler)

![Fishing from a lantern-lit dock beside the Angler workbench at sunrise](docs/angler.webp)

### [Trailbound](mods/trailbound)

![A lantern and a caver's backpack beneath a chalk map at a mountain camp](docs/trailbound-skyreach.webp)

### [Lifeline](mods/lifeline)

![A teammate waiting for help and a heart on the locator bar](docs/lifeline.webp)

### [Furniture & Decor](mods/furnitureanddecor)

![A Christmas tree and presents between a glowing fireplace and a table set for six](docs/furnitureanddecor.webp)

### [Food & Festivities](mods/foodandfestivities)

![A pot of borscht simmering on the stove beside the kitchen table, under a window at dusk](docs/foodandfestivities.webp)

### [Better Perspective](mods/betterperspective)

![Third-person view of a player drinking hot cocoa by the fireplace](docs/betterperspective.webp)

### [Toys & Gadgets](mods/toysandgadgets)

![A player banking away under the glider at dawn, above a workshop deck with the musket, grappling hooks, slime boots and ice skates](docs/toysandgadgets-workshop.webp)

[The workshop](mods/toysandgadgets) · All eight gadgets, staged with Skyreach and ray tracing.

### [He Knocks Twice](mods/heknockstwice)

![The Postman tilts his head and smiles through a cabin window at midnight](docs/heknockstwice.webp)

## License

This repository uses the [MIT License](LICENSE). The [Horizon-derived portions of Pulse](mods/pulse/mod/assets/pulse/licenses/notice.txt) retain their upstream license.
