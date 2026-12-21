import fs from 'node:fs';
import path from 'node:path';
import { classifyConfigKeys } from './lang.mjs';
import { collectConstants, findDefines, parseLiteral } from './java-scan.mjs';

const files = {
  common: { scope: 'COMMON', path: 'config/jdte/jdte.toml' },
  local: { scope: 'CLIENT', path: 'config/jdte/time-accelerator-local.toml' },
  server: { scope: 'SERVER', path: 'world/serverconfig/jdte/time-accelerator-server.toml' },
};

function expandSolar(src, site) {
  if (site.args[0] !== 'name' || site.args[1] !== 'defaultValue') throw Error('太阳能配置助手已改动');
  return [...src.matchAll(/(\w+)\s*=\s*intValue\(builder,\s*"(\w+)",\s*([^)]+)\)/g)]
    .map(([_, field, key, value]) => ({
      ...site, field, key, args: [JSON.stringify(key), value, ...site.args.slice(2)],
      translation: 'config.jdte.jdte.solarPanel.' + key,
    }));
}

export function parseSection(src, filename, lang, overrides = {}, scopeOverride) {
  const scope = scopeOverride ?? (/ServerConfig/.test(filename) ? 'server' : /(?:Client|Local)Config/.test(filename) ? 'local' : 'common');
  const pushes = [...src.matchAll(/\.push\("(\w+)"\)/g)];
  if (pushes.length !== 1) throw Error('无法定位单个配置节 ' + filename);
  const key = pushes[0][1];
  const titleKey = src.slice(0, pushes[0].index).match(/\.translation\("config\.jdte\.jdte\.(\w+)"\)\s*$/)?.[1] || key;
  const title = overrides[titleKey]?.title || lang.titles[titleKey];
  if (!title) throw Error('缺少配置节标题 ' + titleKey);
  const constants = collectConstants(src);
  const sites = findDefines(src).flatMap(s => !s.key && key === 'solarPanel' ? expandSolar(src, s) : [s]);
  const options = sites.map(s => {
    if (!s.key || !s.field) throw Error(filename + ' 无法定位配置项 ' + s.statement);
    const langKey = s.translation?.replace(/^config\.jdte\.jdte\./, '') || titleKey + '.' + s.key;
    const label = lang.options[langKey];
    const name = overrides[titleKey]?.[s.key] || label?.name;
    if (!name) throw Error('缺少配置项译名 ' + langKey);
    function literal(index) {
      const raw = s.args[index];
      const result = parseLiteral(raw, constants);
      if (result.value === null) throw Error(filename + ' 不支持的默认值或范围 ' + raw);
      return result.value;
    }
    return {
      key: s.key, field: s.field, langKey, name, nameSource: overrides[titleKey]?.[s.key] ? 'override' : s.translation ? 'lang' : 'lang-by-key',
      default: literal(1), range: s.kind === 'defineInRange' ? [literal(2), literal(3)] : null,
      desc: label?.desc || null, tooltip: label?.tooltip || null, commentEn: s.comments.join(' ') || null,
    };
  });
  if (!options.length || new Set(options.map(o => o.key)).size !== options.length) throw Error('空节或重复配置 ' + filename);
  return { id: scope + '/' + key, scope, key, title, filename, options };
}

export function collectConfig(root, translations, overrides) {
  const folder = path.join(root, 'src/main/java/com/jdte/setup');
  const read = name => fs.readFileSync(path.join(folder, name), 'utf8');
  const lang = classifyConfigKeys(translations);
  const registry = read('JDTEConfig.java');
  const sections = [...registry.matchAll(/new\s+(\w+Config)\(builder\b/g)].map(([, type]) => {
    const filename = type + '.java';
    return parseSection(read('config/' + filename), filename, lang, overrides);
  });
  // 克隆配置直接定义在 JDTEConfig.Server 中，没有独立的配置类。
  const clones = registry.match(/builder\.translation\("config\.jdte\.jdte\.clones"\)[\s\S]*?builder\.pop\(\);/);
  if (!clones) throw Error('未找到克隆体服务端配置');
  sections.push(parseSection(clones[0], 'JDTEConfig.java', lang, overrides, 'server'));
  if (!sections.length || sections.length !== new Set(sections.map(s => s.id)).size) throw Error('配置注册列表为空或节重复');
  const used = new Set(sections.flatMap(s => s.options.map(o => o.langKey)));
  const staleLangKeys = Object.keys(lang.options).filter(key => !used.has(key)).sort();
  return { files, sections, staleLangKeys };
}
