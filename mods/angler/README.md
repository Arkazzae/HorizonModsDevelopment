# ![Angler](../../docs/banners/angler.png)

Fish in the Overworld, Nether lava and even the void below the End.
Angler adds a fishing minigame, 12 rods and a 33-species album. With [Deepwild](../deepwild) you can also fish in
acid, and the album has four more species. Angler runs independently of
MerryChristmasCraft.
The interface supports English and Polish.

![Fishing from a dock beside the workbench at sunrise with Skyreach](../../docs/angler.webp)

## Install

[Build the mod](#build-and-test) and [install](../../README.md#install)
`dist/angler.hmod` on the host and every player's client. Rods and fish look
flat in the hand, like the game's own.
Update clients and host together. The workbench uses version 3 of Angler's network protocol.

**Before upgrading**, back up the world. Albums and records from earlier
versions keep their original order. Some fish used a different namespace
in earlier builds. Items with those IDs have no automatic conversion. Fish no
longer swim in the world: the ones in older saves disappear, along with their
eggs, the Glowing Lure and the Bucket of Glowing Fish.

## Your first catch

1. Hold a regular or bamboo rod in your main hand. Optionally put bait in
   your off hand. Right-click to cast. A cast into a suitable fishing spot
   consumes one matching bait.
2. When the exclamation mark appears, right-click again to strike. Hold
   **Use** to reel in. Release briefly when tension rises. Too much slack
   lets the fish escape and too much tension snaps the line.
3. Your first catch starts the album. Use a Fishing Album or right-click
   a Fishing Records board. Click the header to switch between your catches
   and world records. Use the footer to turn pages. Missing entries give
   clues about where to fish.
4. Hang a board on a full block face. Every five seconds it shows another
   record, the angler's name and the length. Adjacent boards show different records.

The bobber flashes and dips at a bite. Other players see the standard bobber on the water.

## Recipes

Arrange the ingredients in any order.

| Result | Ingredients |
| --- | --- |
| Bamboo Fishing Rod | 3 bamboo, 2 string |
| 6 Worm Tins | Wheat, rotten flesh |
| Fishing Album | Book, string |
| Fishing Workbench | 4 spruce planks, 2 copper ingots, 1 iron ingot |
| Fishing Records | 4 spruce planks, 3 oak signs, 1 iron ingot |
| Braided Line | 3 string, 1 copper ingot |
| Barbed Hook | 2 iron ingots |
| Brass Reel | 3 copper ingots, 1 iron ingot |
| Chitin Fishing Rod, with Deepwild | Fishing rod, 2 Brood Chitin Plates, burrower claw, acid gland |

## Workbench and progression

Only the first 24 species count toward workbench milestones. Each species
counts once and the requirements are cumulative. All rods are available in Creative.

| Stage | Album requirement | Upgrade slots | Max level per part |
| --- | --- | ---: | ---: |
| First cast | Start | 0 | 0 |
| Workbench | 3 different Overworld species | 2 | I |
| Nether | 7 Overworld species in total | 4 | II |
| End water | 3 Nether species | 5 | III |
| Void | Gingerbread Eel and Void Koi in End water | 6 | III |

The workbench has two tabs. **New rod** shows all the recipes with their stats,
even without a rod. Red ingredients are missing and a lock marks the rods that
need more species in your album. Advanced models use up a standard rod. With
more than one in your inventory, click the one to use. **Craft** puts the new rod
in its slot. The new rod keeps fitted parts, enchantments and a custom
name. Ordinary crafting recipes remain available.

In **Rod upgrades**, choose a rod at the top or in your inventory and click parts
in your inventory to add them. Each level costs one part and one slot. Click a
fitted part to take a level off. **Fit** confirms the change and returns the parts
you took off. Switch rods or close the window to cancel. Bonuses apply to base stats.

The host backs up each nonempty album in the world's
`horizon-mod-data/angler/albums-v1/<uuid>.dat`. After a catch, on login,
on dimension change and at respawn, Angler keeps the higher count and
longest fish for each species from the player's data and this backup.
Restore both files together when rolling back a player. If a backup fails,
the live album still updates and the host logs the error. A new achievement
criterion waits until the next login with the saved catch.

The host warns on login or dimension change if an earned album criterion
still has no corresponding catch. Criteria contain no counts or lengths.
Recover older missing records from a verified backup.

## Fishing spots and enchantments

The biome at the bobber determines which fish can bite.

| Fishing spot | Rods | Bait |
| --- | --- | --- |
| Overworld water | Standard, Bamboo, Reinforced, Cork, Gilded, Abyssal, Ice | Worm Tin, glow berries, raw cod |
| Nether lava | Crimson, Warped, Netherite | Nether wart, magma cream, warped fungus |
| Acid in a brood nest, with Deepwild | Chitin | Raw larva, acid gland, royal jelly |
| End water | Pearl | Chorus fruit, ender pearl |
| End void | Void | Chorus fruit, ender pearl |

Bring water to the End. Catch the eel on the main island and the koi on the
outer islands. Once you have both, cast the Void rod over an edge with no
blocks below the bobber.

The four rarity weights are 48, 24, 8 and 1. Loot accounts for 20% of the
pool. Bait doubles the weight of matching fish. Rods support `lure`,
`luck_of_the_sea`, `unbreaking`, `mending` and `vanishing_curse`.
Fishing can also yield books for two mutually exclusive specializations.

- **Collector I** increases the weight of one missing entry by 50%.
- **Trophy Hunter I** gives a 25% chance of rolling length twice and keeping
  the longer result within the species' range.

### Acid lakes

![Reeling in a fish from an acid lake with the Chitin rod, with egg clutches and the Keeper's gate on the far shore](../../docs/angler-acid.webp)

The Chitin rod is the only one that lasts in the acid of
[Brood Warrens](../deepwild#brood-warrens). It needs the Workbench stage.
Fish bite 6% sooner and stay on a slack line 12% longer. They live only in
the lakes of a nest, so acid poured out elsewhere stays empty.

| Catch | Where | Bait |
| --- | --- | --- |
| Pickled Carp | Any lake in the nest | Raw larva |
| Spinefish | Any lake in the nest | Acid gland |
| Mother's Leech | Only the lakes in the hall of the Brood Mother | Royal jelly |

The leech is rare and grows up to 2.4 metres. Eat it for ten seconds of
Regeneration II. Instead of a fish you can also pull out slimeballs, acid
glands, Brood Chitin Plates, royal jelly or an enchanted book.

## Fish of the seas and caves

The last nine album entries cover cod, salmon, tropical fish, pufferfish
and five species of the open sea and the caves. Only a catch with a rod fills
the album, even when a mob drops the same item. Every fish you land also
counts towards **Fish Caught** in the game's statistics. Vanilla fish keep their IDs.

| Species | Where to cast | Bait |
| --- | --- | --- |
| Greenland Shark | Deep cold ocean | Raw cod |
| Wolffish | Cold ocean | Raw cod |
| Anglerfish | Deep ocean | Glow berries |
| Glowing Fish | Lukewarm ocean at night | Glow berries |
| Blind Fish | Water in a dark cave outside oceans | Worm Tin |

Dolphins and nautiluses eat every fish from Angler. Huskies from
[Snowbound](../snowbound) eat the raw ones.

### Diver's Pickaxe

Every Greenland Shark you land also gives you a **Shark Tooth**. Combine two
teeth, an iron pickaxe and a prismarine shard for a **Diver's Pickaxe**. It
mines as quickly underwater as on land and takes the usual pickaxe
enchantments. Repair it with a tooth at an anvil.

## Optional integrations

- [Deepwild](../deepwild) adds acid lakes with three species, a rod for them
  and cave plants that attract certain fish.
- [Food & Festivities](../foodandfestivities) lets you bake wolffish,
  serve Christmas carp on a platter and make chowder with burbot.
- [Wardrobe](../wardrobe) adds a fishing outfit. Its belt hides the float
  when you hold a rod in either hand.

## Build and test

Use Node.js 24+ and the [pinned Horizon tools](../../README.md#build-from-source).
Run commands from the repository root.

| Command | Result |
| --- | --- |
| `tools/angler pack` | Generate assets, run tests, build and check `dist/angler.hmod` |
| `tools/angler test` | Run the same checks without copying the archive to `dist/` |
| `tools/angler run` | Launch a development game with the mod |
| `tools/angler models` | Export models, icons and the standalone rod resource pack using Python 3 |
| `node mods/angler/design/pace.mjs` | Simulate 20,000 trials per album milestone with equal biome weights, including loot and excluding bait, enchantments, travel, crafting and failed catches |

`dist/angler-models.zip` contains GLB meshes, PNG textures, and JSON models
for the workbench and rod. Icons are also available in `dist/angler-icons.zip`.
`dist/angler-rod-26.4.1.zip` replaces the standard rod before and after casting.

## Asset sources

[The generator](design/game.mjs) writes the resources and `mod/src/catalog.rs`.
[The icons](design/icons.mjs) are drawn by hand, and [the held models](design/hands.mjs)
rest for now, because everything in the hand is flat.
Run it before using Cargo directly. The host resolves catches, upgrades and
records. The fishing logic, world interactions, networking and UI live in `mod/src/`.

The fish data, album animation and sounds, rod motion and minigame
tuning come from MerryChristmasCraft. [fish.js](design/fish.js) adds drawings
for Rainbow Trout, Magma Carp, Soul Ray and Void Koi. To refresh the models and icon pixels in
`mcc.js` from a local checkout, run
`node import-mcc.mjs /path/to/merrychristmascraft` in `mods/angler/design/`.
