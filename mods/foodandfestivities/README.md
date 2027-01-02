# ![Food & Festivities](../../docs/banners/foodandfestivities.png)

The native Horizon mod adds 58 foods and drinks, a kitchen table, a stove
with a copper pot, a flask, a food journal, eight crops, a lemon tree and a date palm.
Install it on the host and each player's client. Open **Food & Festivities**
in the creative inventory or craft the equipment in survival. Worlds made with the old
`christmasfestivities` mod ID do not migrate. Keep them on their original build.

![A pot of borscht simmering on the stove beside the kitchen table, under a window at dusk](../../docs/foodandfestivities.webp)

*Captured in Horizon with [Skyreach](../skyreach) and [Furniture & Decor](../furnitureanddecor).*

## Food journal

Combine a book and an apple anywhere in the crafting grid to make a
**Food Journal**. Right-click with it in either hand to read it. Press
**Esc** to close it. Each copy shows the current reader's progress.
Hover over a dish or a recent meal to see its name,
nutrition and where to find or prepare it. A gold star marks foods you
haven't tried yet, including among the kitchen's recipes.

- Use the upper arrows, **Tab**, **Up** or **Down** to browse the full
  collection, untried foods, kitchen recipes, drinks and soups, fish and
  four seasonal suggestions. All four seasons are available year-round.
- Use the bottom arrows, **Left**, **Right** or the mouse wheel to turn
  pages. Recent meals appear newest first, including repeats.
- Earn **one extra heart of maximum health** at each of 5, 10, 20, 35
  and 50 different foods. Discoveries and recent meals survive death and
  reconnecting. Earning a heart doesn't heal you or affect Lifeline's
  rescue health.

The host records each finished meal by item ID, including vanilla foods,
Angler fish and other mods' items with food and consumable components.
Sulfur Tea counts even without hunger points. Potions, milk and Everlasting
Candy do not count. Creative players can make discoveries too. The journal
keeps up to 512 discoveries with IDs up to 120 bytes, including entries
from mods that have since been removed. The collection counter shows
currently available foods. All recorded discoveries count towards hearts.

Appetite changes **saturation**. You still recover the full number of
hunger points. A food eaten once, twice or at least three times in the
last ten meals gives 90%, 75% or 60% of the usual saturation gain.
After five different meals in a row, eating something absent from the
last ten gives 105%. Other meals give 100%. The game caps saturation
at your current hunger level. Inventory tooltips show uncapped values.

Open **Options → Mods → Food & Festivities → Config** to toggle food
tooltips, kitchen stars or the extra heart animation on your client.
The host can edit `config/foodandfestivities/server.toml` after opening
the world once and restart the world or server. Both settings default
to `true`. Set `appetite = false` for standard saturation or
`rewards = false` to disable the health bonus. Both keep progress.

## Optional Angler ingredients

Baked fish always takes raw cod or salmon. With [Angler](../angler) the same slot also accepts wolffish, silver herring, vendace, burbot, Christmas carp, rainbow trout, ice pike, polar grayling and iced crucian. The recipe takes one fish. Vanilla fish are used first. Hover over the ingredient to see available choices.

### Two meals with fish

* Bake **Fish Platter** with a fish, a baked potato, a carrot and a bowl. Angler also supplies Christmas carp, rainbow trout and iced crucian.
* Cook **Fish Chowder** with a fish, a carrot and a milk bucket. Angler also supplies burbot, wolffish and silver herring.

Both recipes accept raw cod or salmon. Cooking returns the bucket.

Recipes with a bowl use one per portion. Soups need it only when you take
a serving [from the pot](#the-copper-pot). You get the bowl back when you
finish eating.

## Dishes from the garden

Everything here comes from the [crops of this mod](#growing-ingredients) and from
the game itself.

| Dish | Station | Ingredients | Good to know |
| --- | --- | --- | --- |
| Tomato Soup | Stove, Cooking | 3 tomatoes, wheat, carrot | +20 warmth |
| Bigos | Stove, Cooking | 2 cabbages, cooked porkchop, mushroom | Very filling, +30 warmth |
| Cabbage Rolls | Stove, Baking | Cabbage, rice, cooked porkchop, tomato, bowl | Very filling |
| Strawberry Rice | Table | Rice, 2 strawberries, milk, bowl | |
| Pizza | Stove, Baking | 3 wheat, 2 tomatoes, milk | Four pieces for everybody at the table |
| Roasted Corn | Stove, Baking | Corn | |
| Popcorn | Stove, Frying | Corn, bowl | Eaten twice as fast |
| Strawberry Shake | Table | 2 strawberries, milk, sugar, glass bottle | Cools you in the heat |
| Lemonade | Table | 2 lemons, sugar, water bottle | Cools you in the heat |

Tomato soup and bigos stay [in the pot](#the-copper-pot). Put a pizza down and use it
to eat a piece, as you would with a cake. Break a whole one to take it back. The
warmth and the cooling need [Weatherfront](../weatherfront).

## Polar kitchen

Station menus show these recipes when the [Deepwild](../deepwild)
ingredients are available. Raw cod or salmon can replace the matching
Angler fish in the chowder, pierogi and husky ration.

| Dish | Station | Ingredients | Effect |
| --- | --- | --- | --- |
| Glacier Chowder | Stove, Cooking | Burbot, milk, carrot, spores | +35 warmth |
| Polar Pierogi | Table | 2 wheat, egg, ice pike, ice fern, bowl | 25% slower cooling for 5 min |
| Echo Blossom Tea | Stove, Cooking | Stamen, honey bottle, water bottle | Echo Ice reaches 12 blocks for 2 min |
| Frost Bun | Stove, Baking | 2 wheat, sugar, mimosa seeds, sweet berries | Regeneration I for 8 s |
| Ice Pancakes | Stove, Frying | Wheat, egg, milk, syrup, frost flower, bowl | Better grip on foot for 90 s |
| Polar Sorbet | Table | Pineapple, mint, syrup, winter petal, bowl | Fire resistance for 60 s |
| 2 Candied Ice Fans | Stove, Cooking | Fan rim, honey bottle, sugar | Half fall damage for 45 s |
| 4 Resonant Candies | Table | Sugar, echo pollen | Night vision for 45 s |
| Fern Rolls | Table | 2 fern shoots, raw cod or salmon, wheat, bowl | Quiet steps for 2 min |
| Snatcher Juice | Stove, Cooking | Snatcher fruit, sugar, water bottle | Vine Snatchers ignore you for 2 min |
| Stuffed Glowcap | Stove, Baking | 2 glowcaps, fern shoot, egg, bowl | Nearby mobs glow through walls for 10 s |
| Forager's Soup | Stove, Cooking | Chanterelle, oyster mushroom, lion's mane, carrot | Mold spores do nothing to you for 3 min |
| Black Pasta | Stove, Cooking | 2 inkcaps, 2 wheat, oyster mushroom, bowl | Ink in the face of whoever hits you, for 2 min |
| Eggs with Chanterelles | Stove, Frying | 2 eggs, 2 chanterelles, bowl | Very filling |
| Crispy Larvae | Stove, Frying | 2 raw larvae, wheat, bowl | You take on half as much scent for 2 min |
| 4 Sour Jellies | Table | Acid bucket, 2 sugar | Acid doesn't hurt you for 30 s |
| Burrower Broth | Stove, Cooking | Burrower claw, carrot, water bottle | Haste I for 60 s |
| Brood Egg Omelette | Stove, Frying | Brood eggs, milk, bowl | The most filling dish of all |
| 2 Geode Cookies | Stove, Baking | Wheat, honey bottle, sugar, a violet, a rose and a honey shard | Ores within 12 blocks shine through walls for 10 s |

Fern Rolls, Snatcher Juice and Stuffed Glowcap use ingredients from
Deepwild's [Fern Gardens](../deepwild#fern-gardens). The next three use the
mushrooms of its [Mushroom Halls](../deepwild#mushroom-halls), and the four
after them come from its [Brood Warrens](../deepwild#brood-warrens). Geode
Cookies need shards from its [Crystal Caves](../deepwild#crystal-caves).

[Weatherfront](../weatherfront) adds warmth for Glacier Chowder, Forager's
Soup (+25), cocoa (+25), borscht (+20), Fish Chowder (+30), fruit compote (+10)
and Sulfur Tea (+40). From [the flask](#the-flask) each sip warms as much. Once the
flask has gone lukewarm, it is half of that. Mint candy costs 5 warmth.
Plain pierogi slow cooling by 15% for three minutes. The most recent
pierogi meal sets the bonus. Cooking warms the area for 30 seconds,
or one minute after baking. Lit brick fireplaces and hearths also warm it.

For [Snowbound](../snowbound), combine a fish, wheat and mimosa seeds
at the kitchen table for four husky rations. Each heals an injured pet
by five hearts.

## Cooking in the game

Use the table or the stove to open its recipes and pick a dish at the top.
The grid shows what the station will take from your inventory. Red
slots indicate missing ingredients. Dishes you can make now are bright
and the others are faded. **Prepare** makes one batch and
returns any empty containers. Leave room for the result in your bag.

- The kitchen table handles dumplings, spreads, sweets and other cold dishes.
- The stove has a tab for each way of cooking. **Baking** makes loaves, rolls,
  buns, gingerbread and fish. **Frying** makes pancakes and eggs. **Cooking**
  makes soups and hot drinks in the [copper pot](#the-copper-pot), and syrup and sweets.
- The stove makes eight batches per coal or charcoal. The remaining heat
  belongs to that block.

Ovens and griddles from earlier versions turn into the new stove when
their part of the world loads. They keep their heat.

### The copper pot

Craft a **Copper Pot** from five copper ingots, in the shape of a bucket with a
full bottom row, and put it on top of the stove. Soups and hot drinks stay in it,
one serving for each batch. It holds eight servings of one dish, as many as one
piece of coal cooks. You see how much is left.

- Use a bowl on the pot to fill it. With an empty hand you take a serving too.
  The bowl for a soup then comes from your bag, and a drink has its own mug.
- Sneak and use the pot with an empty hand to pick it up, or break it. It keeps
  what is inside. Put it on a table, and everybody helps themselves as with a cake.
- Use a [flask](#the-flask) on the pot to fill the flask.

### The flask

Craft an **Expedition Flask** with an iron ingot above two copper ingots and
leather beside the upper copper ingot. You use it again and again. It holds one
kind of drink at a time, eight sips of it, so a full pot fills one flask.

| Pour in | How |
| --- | --- |
| Soup or a hot drink | Use the flask on a copper pot, on the stove or anywhere else |
| Milk | Use it on a cow, a mooshroom or a goat |
| Water | Use it on a water source or on the sink of [Furniture & Decor](../furnitureanddecor) |
| Any other drink | Hold it in your other hand and use the flask. Milk buckets, water and honey bottles, juice, tea and stews from the game fit. You get the containers back. |

Use the flask to drink. Each sip feeds you and works like the whole dish, also in
the food journal. The tooltip names the drink, and the bar shows how much is left.
Drinks don't mix: to change the drink, finish it, or sneak and use the flask to
pour it out. Hot drinks stay hot for one day of the game, which is 20 minutes.
Fresh soup warms up what is left of the old one.

[Weatherfront](../weatherfront) makes use of it. Hot soup warms you in the cold,
and milk, water, juice or a soup that has cooled down help in the heat.
[Trailbound](../trailbound) accepts the flask in a cooking pack.

Datapacks can add drinks with the `foodandfestivities:flask_drinks` item tag.

### Cooking from the cupboards

Both also use ingredients and fuel from kitchen storage up to eight
blocks away on each side and four above or below. Your bag goes first, then the
nearest cupboard. A small shelf marks ingredients that come from the furniture.
Hover over one to see how many are left there. Finished dishes and empty containers
go to your bag.

The storage comes from [Furniture & Decor](../furnitureanddecor#fitting-out-a-kitchen):
counters, drawers, shelves, wall cupboards and the
[pantry](../furnitureanddecor#stocking-the-pantry). The kitchen leaves ordinary
chests and barrels alone.

The ice box, bread box, storage jars, racks and vegetable crate used to belong to
this mod. With Furniture & Decor installed they move there together with what is
inside. Without it they stay in the world and keep their contents, but don't open.

Another mod can add its storage with the `c:kitchen_storage` block tag. The block
needs a block entity and the standard `ITEMS` capability.

### Growing ingredients

A harvest is its own seed: plant what you have picked. Use bone meal or wait for
growth. Crops ripen as fast as wheat, so wet farmland and rows of different crops help.

| Plant | Where | Harvest |
| --- | --- | --- |
| Tomato | Farmland, two blocks high | Use the ripe bush to pick 1–3 tomatoes. It bears again. |
| Strawberry | Farmland | Use the ripe plant to pick 2 or 3 strawberries. It bears again. |
| Corn | Farmland, two blocks high | Break it for 2–4 cobs |
| Cabbage | Farmland | Break it for 2 or 3 heads |
| Pineapple | Farmland | Break it for 2 pineapples |
| Sunflower | Farmland, two blocks high | Break it for the flower and craft that into four seeds |
| Rice | Dirt or mud under one block of still water, with air above | Break it for 3–5 handfuls |
| Lemon | Grass or dirt, with room for a tree five blocks high and five wide | Use leaves with ripe lemons to pick 1 or 2. They blossom again. |
| Date palm | Sand, with room for a tree eight blocks high | Break a cluster for dates |

Leaves of a lemon tree fall when its trunk is gone. Shears take them whole.
Bone meal works on all of these, except for lemons that are still in blossom.

![Sunflowers in bloom above rows of ripe pineapples in the morning sun](../../docs/foodandfestivities-garden.webp)

| Break | Extra drop | Chance |
| --- | --- | --- |
| Jungle leaves | Pineapple | 1 in 24 |
| Sunflower base | Sunflower seeds | Always |
| Fern | Mint | 1 in 4 |
| Cactus | Barrel cactus | 1 in 4 |
| Dead bush | Date palm sapling | 1 in 12 |
| Acacia leaves | Lemon | 1 in 30 |
| Grass or fern in a savanna | Tomato | 1 in 20 |
| Grass on plains or a meadow | Corn | 1 in 20 |
| Grass or fern in a taiga | Cabbage | 1 in 20 |
| Grass or fern in a forest | Strawberry | 1 in 20 |
| Grass in a swamp | Rice | 1 in 20 |

Shears take grass and acacia leaves without the extra drop.

Everlasting candy is available in creative. Recipes finish immediately.
Dishes look flat, like the game's own food. For meal animations, install Better Perspective and
enable Dynamics.

Right-click a table from [Furniture & Decor](../furnitureanddecor) with a dish to
set it down there. An empty hand takes it back.

## Adding food

Use the `foodandfestivities:` namespace for new ingredients and meals. The crops of the
field have their pictures and models in [one file](design/fields.mjs), and newer dishes
are listed with their recipes in [another](design/polar.mjs). Add other foods to
[the catalog](design/catalog.mjs), their icons to [the icons](design/icons.mjs),
their English names and nutrition to [the native generator](design/native.mjs) and
preparation steps to [the recipe list](design/recipes.mjs). A recipe of the stove
also names its tab. The generator uses the registered IDs to distinguish local
ingredients from vanilla ingredients.

[The pantry list](../furnitureanddecor/design/pantry/pantry.mjs) of Furniture & Decor
says what each piece of storage takes. Give a new food a place there, so that players
can keep it.

[The held models](design/held.mjs) rest for now, because every dish is flat in the
hand and on a table. Run `tools/resourcepacks pack` after changing meal animations.

## Build and test

Use Node.js 24+ and the [pinned Horizon tools](../../README.md#build-from-source).
Run these commands from the repository root.

```sh
tools/foodandfestivities pack
tools/foodandfestivities test
```

Both commands generate resources and Rust recipe data, test the designs,
check the package and run the native tests. The pack command writes
`dist/foodandfestivities.hmod`. Edit the sources in `design/` and `mod/src/`.
The build regenerates the resource directories and `mod/src/generated.rs`.

To compare food IDs and timings with a local Minecraft 26.4.1 registry, run
`HORIZON_ITEMS=/path/to/items.json node --test mods/foodandfestivities/design/vanilla.test.mjs`.

## Export models and recipes

Run `tools/foodandfestivities models` with Node.js to export the models
and textures to `dist/foodandfestivities-models/` and
`dist/foodandfestivities-vanilla/`. The recipe book is in
`dist/foodandfestivities-recipes.json`. Recipes use nine slots in row order.
A null slot is empty and an array lists alternatives. Shapeless recipes show
one possible arrangement. Gathering entries have no slots. The vanilla
examples show one common material or method where the game allows more.
