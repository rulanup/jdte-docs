import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readLang, entryNames, classifyConfigKeys } from '../lib/lang.mjs';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');

test('readLang 读取指定语言文件', () => {
  const lang = readLang(dir, 'zh_cn');
  assert.equal(lang['block.jdte.sample_machine'], '示例机器');
  assert.equal(readLang(dir, 'en_us')['block.jdte.sample_machine'], 'Sample Machine');
  assert.equal(readLang(dir)['block.jdte.sample_machine'], '示例机器');
});

test('entryNames 收集条目并排除非条目键', () => {
  const { entries, excluded, kinds } = entryNames(readLang(dir, 'zh_cn'), [
    'item.jdte.guide.tooltip', 'item.jdte.patchouli_guide.name', 'item.jdte.patchouli_guide.landing',
    'item.jdte.not_in_lang',
  ]);
  assert.deepEqual(Object.keys(entries).sort(), ['sample_item', 'sample_machine']);
  assert.deepEqual(excluded, [
    'item.jdte.guide.tooltip', 'item.jdte.patchouli_guide.name', 'item.jdte.patchouli_guide.landing',
  ]);
  assert.deepEqual(kinds, { sample_machine: 'block', sample_item: 'item' });
});

test('entryNames 保留含点的条目 id', () => {
  const { entries, excluded, kinds } = entryNames(readLang(dir, 'zh_cn'), []);
  assert.deepEqual(Object.keys(entries).sort(), [
    'guide.tooltip', 'patchouli_guide.landing', 'patchouli_guide.name', 'sample_item', 'sample_machine',
  ]);
  assert.deepEqual(excluded, []);
  assert.equal(kinds['guide.tooltip'], 'item');
  assert.equal(kinds['sample_machine'], 'block');
});

test('classifyConfigKeys 区分节标题、选项、desc 与 tooltip', () => {
  const c = classifyConfigKeys(readLang(dir, 'zh_cn'));
  assert.deepEqual(Object.keys(c.titles).sort(), ['other', 'sample']);
  assert.equal(c.titles.sample, '示例设置');
  assert.deepEqual(c.options['sample.alpha'], { name: '阿尔法', desc: '阿尔法说明', tooltip: '阿尔法提示' });
  assert.deepEqual(c.options['sample.beta'], { name: '贝塔', desc: null, tooltip: null });
  assert.equal(c.options['other'], undefined);
  assert.equal(Object.keys(c.options).some(k => k.includes('plugin_jdte')), false);
});

test('classifyConfigKeys 不依赖键顺序，忽略根标题、未知后缀与无选项名的说明', () => {
  const c = classifyConfigKeys({
    'config.jdte.jdte.s.gamma.desc': '伽马说明',
    'config.jdte.jdte.s.gamma': '伽马',
    'config.jdte.jdte.s.gamma.hint': '未知后缀',
    'config.jdte.jdte.s.orphan.tooltip': '无选项名',
    'config.jdte.jdte': '根标题',
  });
  assert.deepEqual(c.titles, {});
  assert.deepEqual(c.options, { 's.gamma': { name: '伽马', desc: '伽马说明', tooltip: null } });
});

test('仅收录有物品注册的翻译，缺少名称时报错',()=>{
  const lang={'block.jdte.tank':'储罐','block.jdte.tank_part':'占位','item.jdte.tank.tooltip':'说明'};
  assert.deepEqual(entryNames(lang,[],new Set(['tank'])).entries,{tank:'储罐'});
  assert.throws(()=>entryNames(lang,[],new Set(['bucket'])),/bucket/);
});
