// Everything the pages show, collected from the files that the mods give to the game.
import { existsSync, readFileSync } from 'node:fs';
import { mods as achievementTree } from '../shared/achievements/catalog.mjs';
import { tabs as carpentry } from '../mods/furnitureanddecor/design/recipes.mjs';
import { keeper, scolopendra, stalk } from './bodies.mjs';
import { guide } from './guide.mjs';
import { find, lead, row } from './markdown.mjs';
import { byId, order, topics } from './mods.mjs';
import { creature } from './model.mjs';
import { full, json, list, split, tag, text } from './vault.mjs';

const root = new URL('../', import.meta.url);
const source = (path) => (existsSync(new URL(path, root)) ? readFileSync(new URL(path, root), 'utf8') : '');
/** Reads every `start` of a source file, and stops the build when the mod writes them in a way the pattern doesn't know. */
const entries = (path, start, pattern) => {
  const code = source(path);
  const found = [...code.matchAll(pattern)];
  const all = code.split(start).length - 1;
  if (!all || found.length !== all) throw Error(`The wiki reads ${found.length} of ${all} entries "${start}" in ${path}`);
  return found;
};
const both = (pl, en) => ({ pl, en });

/* ---------------------------------------------------------------- items */

// Bottles that the kitchen tells apart by what is inside.
const potions = { 'minecraft:water_bottle': 'water', 'minecraft:fire_resistance': 'fire_resistance', 'minecraft:awkward': 'awkward' };
export const potion = (id) => potions[id];

export function nameOf(id) {
  if (potions[id]) return text(`item.minecraft.potion.effect.${potions[id]}`);
  const [ns, path] = split(id);
  const key = `${ns}.${path.replaceAll('/', '.')}`;
  return text('item.' + key) ?? text('block.' + key) ?? both(path, path);
}

// Blocks that only older worlds still have.
const retired = new Set(
  [...source('mods/foodandfestivities/mod/src/generated.rs').split('pub const RECIPES')[0].matchAll(/\("(foodandfestivities:\w+)", ?"\w+:\w+"\)/g)].map((m) => m[1]),
);

const seconds = (ticks) => Math.round(ticks / 2) / 10;
function effects(components) {
  const out = [];
  for (const e of components['minecraft:consumable']?.on_consume_effects ?? [])
    for (const { id, duration = 0, amplifier = 0 } of [e.effects ?? []].flat()) {
      const [ns, path] = split(id);
      out.push({ name: text(`effect.${ns}.${path}`) ?? both(path, path), level: amplifier + 1, seconds: seconds(duration) });
    }
  return out;
}

export const things = new Map();
for (const mod of order) {
  const blocks = new Set(list(mod, 'horizon/block'));
  const ids = new Set([...list(mod, 'horizon/item'), ...blocks, ...list(mod, 'items', 'assets')]);
  for (const id of ids) {
    const [ns, path] = split(id);
    if (!json(`assets/${ns}/items/${path}.json`) || retired.has(id)) continue;
    const item = json(`data/${ns}/horizon/item/${path}.json`) ?? {};
    const own = json(`data/${ns}/horizon/block/${path}.json`);
    const components = item.components ?? own?.components ?? {};
    const lore = [components['minecraft:lore'] ?? []].flat().flatMap((l) => (l.translate ? [text(l.translate)] : []));
    const food = components['minecraft:food'];
    const effect = effects(components);
    const egg = path.endsWith('_spawn_egg');
    const kind = egg ? 'egg'
      : food || effect.length || components['minecraft:consumable'] ? 'food'
      : mod === 'wardrobe' || components['minecraft:equippable'] ? 'wear'
      : mod === 'furnitureanddecor' ? 'decor'
      : blocks.has(id) ? 'block'
      : components['minecraft:max_damage'] || item.max_damage || /_(rod|pickaxe|saddle|horn|whistle)$|^(musket|glider)$/.test(path) ? 'tool'
      : 'item';
    things.set(id, {
      id, ns, path, mod, kind, name: nameOf(id),
      lore: lore.filter((l) => l && !l.en.includes('%')),
      block: blocks.has(id),
      food: food && { hunger: food.nutrition, saturation: food.saturation },
      effects: effect,
      light: own?.properties?.light,
      stack: components['minecraft:max_stack_size'] ?? item.max_stack_size ?? 64,
      wear: components['minecraft:max_damage'] ?? item.max_damage,
    });
  }
}

/* -------------------------------------------------------------- recipes */

const at = (id) => nameOf('minecraft:' + id);
const inStove = (pl, en) => both(`${nameOf('foodandfestivities:stove').pl}: ${pl}`, `${nameOf('foodandfestivities:stove').en}: ${en}`);
/** Where things are made, in the order of the recipe page. */
export const stations = {
  crafting: { name: at('crafting_table'), icon: 'minecraft:crafting_table' },
  carpentry: { name: nameOf('furnitureanddecor:carpentry_table'), icon: 'furnitureanddecor:carpentry_table' },
  table: { name: nameOf('foodandfestivities:table'), icon: 'foodandfestivities:table' },
  baking: { name: inStove('pieczenie', 'baking'), icon: 'foodandfestivities:stove' },
  frying: { name: inStove('smażenie', 'frying'), icon: 'foodandfestivities:stove' },
  cooking: { name: inStove('gotowanie', 'cooking'), icon: 'foodandfestivities:stove' },
  smelting: { name: at('furnace'), icon: 'minecraft:furnace' },
  smoking: { name: at('smoker'), icon: 'minecraft:smoker' },
  campfire_cooking: { name: at('campfire'), icon: 'minecraft:campfire' },
  stonecutting: { name: at('stonecutter'), icon: 'minecraft:stonecutter' },
  brewing: { name: at('brewing_stand'), icon: 'minecraft:brewing_stand' },
};

/** One slot: the items that fit in it. */
const slot = (v) => {
  if (!v) return null;
  const ids = [v].flat().flatMap((one) => {
    const id = one.item ?? one.id ?? one;
    return id[0] === '#' ? tag(id.slice(1)) : [full(id)];
  });
  return ids.length ? { ids, tag: typeof v === 'string' && v[0] === '#' ? v : undefined } : null;
};
// Where a loose recipe puts its ingredients: together and in the middle of the grid.
const places = [[], [4], [3, 4], [3, 4, 5], [0, 1, 3, 4], [0, 1, 3, 4, 7], [0, 1, 2, 3, 4, 5], [0, 1, 2, 3, 4, 5, 7], [0, 1, 2, 3, 4, 5, 6, 8], [0, 1, 2, 3, 4, 5, 6, 7, 8]];

export const recipes = [];
function add(mod, recipe) {
  const grid = recipe.slots.filter(Boolean);
  // Other mods without which the recipe does not exist: every choice of some slot is theirs.
  const needs = new Set(grid.flatMap(({ ids }) => {
    const from = new Set(ids.map((id) => split(id)[0]));
    return from.size === 1 && byId[[...from][0]] ? [...from] : [];
  }));
  for (const other of recipe.needs ?? []) needs.add(other);
  needs.delete(mod);
  recipes.push({ ...recipe, mod, needs: [...needs], n: recipes.length });
}

for (const mod of order)
  for (const id of list(mod, 'recipe')) {
    const [ns, path] = split(id);
    const r = json(`data/${ns}/recipe/${path}.json`);
    const kind = r.type.replace('minecraft:', '');
    const needs = (r['neoforge:conditions'] ?? []).filter((c) => c.type === 'neoforge:mod_loaded').map((c) => c.modid);
    const result = r.result && { id: full(r.result.id ?? r.result), count: r.result.count ?? 1 };
    if (kind === 'crafting_shaped') {
      const wide = r.pattern[0].length;
      const left = wide === 1 ? 1 : 0;
      const top = r.pattern.length === 1 ? 1 : 0;
      const slots = Array(9).fill(null);
      r.pattern.forEach((row, y) => [...row].forEach((c, x) => (slots[(y + top) * 3 + x + left] = slot(r.key[c]))));
      add(mod, { station: 'crafting', slots, result, needs });
    } else if (kind === 'crafting_shapeless') {
      const slots = Array(9).fill(null);
      r.ingredients.forEach((v, i) => (slots[places[r.ingredients.length][i]] = slot(v)));
      add(mod, { station: 'crafting', loose: true, slots, result, needs });
    } else if (kind === 'brewing') {
      const before = { 'minecraft:awkward': 'minecraft:awkward' }[r.input.potion_contents?.potions] ?? full(r.input.item);
      const effect = r.output.components?.['minecraft:potion_contents'];
      // Splash and lingering bottles are brewed the same way, so the drink stands for all three.
      if (r.input.item !== 'minecraft:potion') continue;
      const given = effect?.custom_effects?.[0];
      const label = effect?.custom_name && text(`item.minecraft.potion.effect.${effect.custom_name}`);
      add(mod, { station: 'brewing', slots: [slot(before), slot(r.reagent)], result: { id: 'minecraft:potion', count: 1, colour: effect?.custom_color, name: label, effect: given && { name: text(`effect.${split(given.id).join('.')}`), level: 1, seconds: seconds(given.duration) } }, needs });
    } else add(mod, { station: kind, slots: [slot(r.ingredient)], result, time: r.cookingtime && r.cookingtime / 20, xp: r.experience, needs });
  }

for (const tab of carpentry)
  for (const { id, slots, count } of tab.recipes)
    add('furnitureanddecor', { station: 'carpentry', slots: slots.map((s) => (s.length ? slot(s) : null)), result: { id: 'furnitureanddecor:' + id, count }, tab: both(tab.pl, tab.en) });

const jobs = ['baking', 'frying', 'cooking'];
for (const [, station, job, slots, output, count, returns, pot] of entries(
  'mods/foodandfestivities/mod/src/generated.rs',
  'Recipe{station:',
  /Recipe\{station:"(\w+)",job:(\d),slots:\[(.*?)\],output:"([^"]+)",count:(\d+),returns:&\[(.*?)\],pot:(true|false)\}/g,
)) {
  const ids = (t) => [...t.matchAll(/"([^"]+)"/g)].map((m) => m[1]);
  add('foodandfestivities', {
    station: station === 'table' ? 'table' : jobs[job],
    slots: [...slots.matchAll(/&\[([^\]]*)\]/g)].map(([, t]) => (ids(t).length ? slot(ids(t)) : null)),
    result: { id: output, count: +count },
    back: ids(returns),
    pot: pot === 'true',
  });
}

const index = (pairs) => pairs.reduce((m, [k, v]) => m.set(k, [...(m.get(k) ?? []), v]), new Map());
/** Recipes that make an item, and recipes that take it. */
export const makes = index(recipes.filter((r) => r.result.id !== 'minecraft:potion').map((r) => [r.result.id, r]));
export const takes = index(recipes.flatMap((r) => [...new Set(r.slots.filter(Boolean).flatMap((s) => s.ids))].map((id) => [id, r])));

/* ----------------------------------------------------------------- loot */

/** What falls out of a loot table, in plain rows. */
function loot(table) {
  const rows = [];
  const count = (v) => (typeof v === 'number' ? [v, v] : [v?.min ?? 1, v?.max ?? 1]);
  const conditions = (c) => [c ?? []].flat().flatMap((one) => (one.type?.endsWith('all_of') ? conditions(one.terms) : [one]));
  function walk(entry, above, share) {
    const all = [...above, ...conditions(entry.condition ?? entry.conditions)];
    const id = entry.type?.replace('minecraft:', '');
    if (entry.children) return entry.children.forEach((child) => walk(child, all, share));
    if (id !== 'item') return;
    const row = { id: full(entry.name), min: 1, max: 1, share };
    for (const f of [entry.modifier ?? entry.functions ?? []].flat()) if (f.count !== undefined) [row.min, row.max] = count(f.count);
    row.min = Math.max(0, row.min);
    for (const c of all) {
      const how = JSON.stringify(c);
      if (how.includes('inverted')) continue;
      if (how.includes('can_silk_touch')) row.silk = true;
      if (how.includes('can_shear') || how.includes('minecraft:shears')) row.shears = true;
      if (c.type?.endsWith('random_chance')) row.share = (row.share ?? 1) * c.chance;
    }
    if (!rows.some((r) => r.id === row.id && !!r.silk === !!row.silk && !!r.shears === !!row.shears)) rows.push(row);
  }
  for (const pool of table?.pools ?? []) {
    const weight = pool.entries.reduce((n, e) => n + (e.weight ?? 1), 0);
    for (const e of pool.entries) walk(e, conditions(pool.condition ?? pool.conditions), pool.entries.length > 1 ? (e.weight ?? 1) / weight : undefined);
  }
  return rows;
}

/** Items and the blocks and creatures they fall from. */
export const drops = new Map();
const falls = (id, from) => drops.set(id, [...(drops.get(id) ?? []), from]);
for (const mod of order)
  for (const id of list(mod, 'horizon/block')) {
    const [ns, path] = split(id);
    const rows = loot(json(`data/${ns}/loot_table/blocks/${path}.json`)).filter((r) => r.id !== id);
    const thing = things.get(id);
    if (thing) thing.drops = rows;
    if (thing) for (const r of rows) falls(r.id, { block: id, ...r });
  }

/* ------------------------------------------------------------ creatures */

// Models that go by another name than their creature, and clips that show them at their best.
const bodies = { sandman_red: 'sandman', vine_snatcher: 'vine_snatcher_ground', intruder: 'krampus_postman', krampus: 'krampus_sack' };
/** Entities for the game, but things to everyone else. */
const vehicles = new Set(['snowbound:sled', 'snowbound:dog_sled']);
/** The guide calls this one by what it is, and its name in the game would only confuse. */
const called = { krampus: both('Wór', 'The Sack') };
/** Creatures that fold up while nothing happens show themselves in the last frame of this clip. */
const awake = { glow_bud: 'open', vine_snatcher: 'reveal' };
export const creatures = [];
for (const mod of order)
  for (const id of list(mod, 'horizon/entity_type')) {
    if (vehicles.has(id)) continue;
    const [ns, path] = split(id);
    const name = called[path] ?? text(`entity.${ns}.${path}`);
    const built = path === 'crystal_scolopendra' ? scolopendra(...['head', 'ring', 'tail'].map((part) => creature(mod, 'scolopendra_' + part)))
      : path === 'ring_keeper' ? keeper(creature(mod, path)) : creature(mod, bodies[path] ?? path);
    const model = built && awake[path] ? stalk(built) : built;
    if (!name || !model) continue;
    if (awake[path]) model.calm = awake[path];
    const e = json(`data/${ns}/horizon/entity_type/${path}.json`);
    const trait = (k) => e.attributes?.['minecraft:' + k];
    const rows = loot(json(`data/${ns}/loot_table/entities/${path}.json`));
    const beast = {
      id, ns, path, mod, name, model,
      health: trait('max_health'), damage: trait('attack_damage'), armour: trait('armor'),
      size: [e.width, e.height], peaceful: e.allowed_in_peaceful !== false, drops: rows,
      egg: things.get(`${ns}:${path}_spawn_egg`)?.id,
    };
    creatures.push(beast);
    for (const r of rows) falls(r.id, { creature: beast, ...r });
  }

/* ---------------------------------------------------------- achievements */

export const achievements = achievementTree
  .map(({ id, name, list: all }) => ({ id, name, list: all.filter((a) => !a.waits).map((a) => ({ ...a, title: both(...a.title), text: both(...a.text) })) }))
  .filter((m) => byId[m.id]);

/* ----------------------------------------------------- mods in company */

export const companions = entries('shared/companions.rs', '\n    link(', /^ {4}link\(\s*"(\w+)",\s*"(\w+)",\s*"((?:[^"\\]|\\.)*)",\s*"((?:[^"\\]|\\.)*)",?\s*\)/gm)
  .map(([, owner, other, en, pl]) => ({ owner, other, text: both(pl, en) }))
  .filter((l) => byId[l.owner] && byId[l.other]);

/* ----------------------------------------------------------------- fish */

const biome = (name) => text('biome.minecraft.' + name);
const waters = [
  ['river', 'taiga', 'frozen_river', 'frozen_ocean', 'swamp', 'lush_caves', 'deep_dark', 'mangrove_swamp', 'warm_ocean', 'cherry_grove', 'ocean', 'deep_ocean'].map(biome),
  ['nether_wastes', 'basalt_deltas', 'soul_sand_valley', 'crimson_forest', 'warped_forest'].map(biome),
  [text('gui.angler.spot21'), ...['end_highlands', 'small_end_islands', 'end_barrens', 'end_midlands'].map(biome)],
];
const baits = [
  ['angler:bait', 'minecraft:glow_berries', 'minecraft:cod'],
  ['minecraft:nether_wart', 'minecraft:magma_cream', 'minecraft:warped_fungus'],
  ['minecraft:chorus_fruit', 'minecraft:ender_pearl'],
];
/** The album of Angler: where each species lives, how rare and how long it is, what it likes. */
export const fish = [
  ...entries('mods/angler/mod/src/catalog.rs', 'Species{id:', /Species\{id:"([^"]+)",dim:(\d),habitats:(\d+),weight:(\d+),bait:(\d),mm:\((\d+),(\d+)\)/g).map(
    ([, id, dim, habitats, weight, bait, low, high]) => ({ id, dim: +dim, weight: +weight, bait: baits[dim]?.[bait], cm: [low / 10, high / 10], where: (waters[dim] ?? []).filter((w, i) => w && (habitats >> i) & 1) }),
  ),
  ...['greenland_shark', 'wolffish', 'anglerfish', 'glow_fish', 'blind_fish', 'pickled_carp', 'spinefish', 'mothers_leech'].flatMap((id) => {
    const where = text('gui.angler.fishing.' + id);
    return where && things.has('angler:' + id) ? [{ id: 'angler:' + id, where: [where], needs: /carp$|spinefish|leech/.test(id) ? ['deepwild'] : [] }] : [];
  }),
];

/* ------------------------------------------------------ places in guides */

export const guides = Object.fromEntries(order.map((mod) => [mod, guide(mod, process.env.WIKI_QUIET ? undefined : (line) => console.warn('!', line))]));
const quoted = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/['’]/g, "['’]");
const named = new Set([...things.values()].map((t) => t.name?.en?.toLowerCase()));
const passages = (text, home) => {
  const other = (words) => words.toLowerCase() !== text.toLowerCase() && named.has(words.toLowerCase());
  const word = new RegExp(`(?<![\\w-])${quoted(text)}(?:s|es)?(?![\\w-])`, 'i');
  return order
    .flatMap((mod) => guides[mod].en.flatMap((s, n) => {
      const own = word.test(s.title);
      if (!own && !word.test(s.text)) return [];
      const piece = find(s.text, word, other);
      // A section of its own says the most, the opening of a guide the least.
      return own || piece ? [{ mod, n, id: s.id, own, at: piece?.at, rank: (own ? 5 : piece.rank) + (mod === home ? 3 : 0) - (s.id === 'intro' ? 2.5 : 0) }] : [];
    }))
    .sort((a, b) => b.rank - a.rank);
};
/** Sections that talk about something: by its name, or by the list of topics when no guide uses that name. */
export function mentions(name, home) {
  const exact = passages(name.en, home);
  if (exact.length) return exact;
  const topic = topics.find(([mod, like]) => mod === home && like.test(name.en));
  if (!topic) return [];
  const [mod, , id, where] = topic;
  const n = guides[mod].en.findIndex((s) => s.id === id);
  const { text } = guides[mod].en[n] ?? {};
  const at = typeof where === 'string' ? row(text ?? '', where) : lead(text ?? '', where);
  if (!at) throw new Error(`The topic ${mod} ${like(topic)} points at nothing in ${id}`);
  return [{ mod, n, id, own: false, at, rank: 1 }];
}
const like = ([, name, , where]) => `${name} (${where ?? 'first paragraph'})`;
