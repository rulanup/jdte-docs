import fs from 'node:fs';
import path from 'node:path';

/** 输出字段 → gradle.properties 键名。 */
const FIELDS = {
  modId: 'mod_id',
  modVersion: 'mod_version',
  minecraftVersion: 'minecraft_version',
  neoVersionRange: 'neo_version_range',
  jdtModVersion: 'jdt_mod_version',
  aeAddonModId: 'ae_addon_mod_id',
};

/** 行解析 key=value：忽略空行与 # 注释行，键值两侧空白去除，值取首个 = 之后的全部。 */
function readProperties(file) {
  const props = new Map();
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const text = line.trim();
    if (text === '' || text.startsWith('#')) continue;
    const eq = text.indexOf('=');
    if (eq === -1) continue;
    props.set(text.slice(0, eq).trim(), text.slice(eq + 1).trim());
  }
  return props;
}

/** 读取 <sourceRoot>/gradle.properties 的模组版本与依赖版本；缺键时抛错并指明键名。 */
export function readMeta(sourceRoot) {
  const file = path.join(sourceRoot, 'gradle.properties');
  const props = readProperties(file);
  const meta = {};
  for (const [field, key] of Object.entries(FIELDS)) {
    if (!props.has(key)) throw new Error(`gradle.properties 缺少键 ${key}（${file}）`);
    meta[field] = props.get(key);
  }
  return meta;
}
