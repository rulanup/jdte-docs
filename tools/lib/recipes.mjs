import fs from 'node:fs';
import path from 'node:path';
import { readJson } from './paths.mjs';

const formats = new Set(['minecraft:crafting_shaped','minecraft:crafting_shapeless','minecraft:smithing_transform']);

export function groupRecipes(data, entries) {
  const byResult = {}, special = [], counts = {};
  for (const [file, raw] of data) {
    const { type } = raw;
    counts[type] = (counts[type] || 0) + 1;
    // LargePortableContainerRecipe.matches checks totals, with no fixed grid positions.
    const recipe = type === 'jdte:large_portable_container' ? {
      type: 'minecraft:crafting_shapeless', sourceType: type,
      ingredients: [{item:raw.source_item}, ...Array.from({length:4},()=>({item:'justdirethings:eclipsealloy_ingot'})), {item:'jdte:time_fluid_catalyst'}],
      result: {id:raw.result, count:1},
    } : raw;
    if (!formats.has(recipe.type)) {
      special.push({ file, type });
      continue;
    }
    const { result } = recipe;
    const id = result?.id?.split(':')[1];
    if (!result?.id?.startsWith('jdte:') || !Object.hasOwn(entries, id)) throw Error('配方产物不在清单中 ' + file);
    if (recipe.pattern) {
      for (const row of recipe.pattern) {
        if (row.length > 3 || [...row].some(c => c !== ' ' && !recipe.key[c])) throw Error('工作台格子缺少材料 ' + file);
      }
    }
    (byResult[id] ??= []).push({ ...recipe, file });
  }
  return { byResult, special, counts };
}

export function collectRecipes(root, entries) {
  const folder = path.join(root, 'src/main/resources/data/jdte/recipe');
  const names = fs.readdirSync(folder, {recursive:true}).filter(f => f.endsWith('.json')).map(f => f.replaceAll('\\', '/')).sort();
  const data = names.map(f => [f, readJson(path.join(folder, f))]);
  if (data.some(([, r]) => r.type === 'jdte:large_portable_container')) {
    const src = fs.readFileSync(path.join(root,'src/main/java/com/jdte/common/recipes/LargePortableContainerRecipe.java'),'utf8');
    if (!/sourceCount == 1 && ingotCount == 4 && catalystCount == 1/.test(src)
        || !src.includes('eclipsealloy_ingot') || !src.includes('TIME_FLUID_CATALYST')) {
      throw Error('大型便携容器的合成规则已变更，请复核材料数量');
    }
  }
  return groupRecipes(data, entries);
}
