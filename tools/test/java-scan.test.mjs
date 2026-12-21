import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCallArgs, splitArgs, statementBounds, collectConstants, parseLiteral, findDefines } from '../lib/java-scan.mjs';

const src = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'java', 'SampleConfig.java'), 'utf8');

test('splitArgs 按顶层逗号切分且忽略字符串内逗号与嵌套括号', () => {
  assert.deepEqual(splitArgs('"a,b", List.of("x", "y"), 1'), ['"a,b"', 'List.of("x", "y")', '1']);
  assert.deepEqual(splitArgs(''), []);
});

test('readCallArgs 返回参数与右括号偏移', () => {
  const i = src.indexOf('defineInRange("alpha"');
  const r = readCallArgs(src, src.indexOf('(', i));
  assert.deepEqual(r.args.slice(0, 4), ['"alpha"', '1_000', '1', 'Integer.MAX_VALUE']);
  assert.equal(src[r.end], ')');
});

test('statementBounds 覆盖整条链式语句', () => {
  const i = src.indexOf('defineInRange("alpha"');
  const b = statementBounds(src, i);
  assert.ok(b.text.includes('.comment('));
  assert.ok(b.text.includes('.translation('));
  assert.ok(b.text.trimEnd().endsWith(';'));
});

test('collectConstants 读取 static final 字面量', () => {
  assert.equal(collectConstants(src).MAX_MULT, 64);
});

test('parseLiteral 处理下划线、后缀、布尔、列表、常量与 MAX_VALUE', () => {
  const c = collectConstants(src);
  assert.deepEqual(parseLiteral('1_000', c), { value: 1000, kind: 'integer', raw: '1_000' });
  assert.deepEqual(parseLiteral('67_108_864L', c), { value: 67108864, kind: 'integer', raw: '67_108_864L' });
  assert.deepEqual(parseLiteral('2.5D', c), { value: 2.5, kind: 'decimal', raw: '2.5D' });
  assert.deepEqual(parseLiteral('true', c), { value: true, kind: 'boolean', raw: 'true' });
  assert.deepEqual(parseLiteral('List.of()', c), { value: [], kind: 'list', raw: 'List.of()' });
  assert.deepEqual(parseLiteral('List.of("occultism", "mod:egg")', c).value, ['occultism', 'mod:egg']);
  assert.equal(parseLiteral('List.of(dynamicName)', c).kind, 'unparsed');
  assert.deepEqual(parseLiteral('MAX_MULT', c), { value: 64, kind: 'const', raw: 'MAX_MULT' });
  assert.deepEqual(parseLiteral('Integer.MAX_VALUE', c), { value: 2147483647, kind: 'max-value', raw: 'Integer.MAX_VALUE' });
  assert.deepEqual(parseLiteral('Long.MAX_VALUE', c), { value: '9223372036854775807', kind: 'max-value', raw: 'Long.MAX_VALUE' });
  assert.equal(parseLiteral('someExpr(1)', c).kind, 'unparsed');
});

test('findDefines 找到全部字面量键调用点并记录字段、translation、comment', () => {
  const sites = findDefines(src).filter(s => s.keyIsLiteral);
  assert.deepEqual(sites.map(s => s.key), ['alpha', 'flag', 'list', 'orphan', 'scaled']);
  const alpha = sites[0];
  assert.equal(alpha.kind, 'defineInRange');
  assert.equal(sites[2].kind, 'defineListAllowEmpty');
  assert.equal(alpha.field, 'alpha');
  assert.equal(alpha.translation, 'config.jdte.jdte.sample.alpha');
  assert.equal(alpha.translationRaw, '"config.jdte.jdte.sample.alpha"');
  assert.equal(alpha.comments.length, 1);
  assert.equal(sites[3].translation, null);   // orphan 无 translation
  assert.equal(sites[3].translationRaw, null);
  assert.equal(sites[3].field, 'orphan');
});

test('findDefines 把助手方法体内的非字面量键标记为 keyIsLiteral=false', () => {
  const helper = findDefines(src).find(s => !s.keyIsLiteral);
  assert.equal(helper.key, null);
  assert.equal(helper.kind, 'defineInRange');
  assert.equal(helper.translation, null);
  assert.equal(helper.translationRaw, '"config.jdte.jdte.sample." + name');
});

test('findDefines 把 .comment 的相邻字符串字面量拼成一段', () => {
  const code = [
    'spawnEggModBlacklist = builder',
    '        .comment("Mod ids (resource namespaces) whose spawn eggs are excluded, "',
    '                + "e.g. \\"occultism\\". As a result no recipe is generated.")',
    '        .translation("config.jdte.jdte.infusion.spawnEggModBlacklist")',
    '        .defineListAllowEmpty("spawnEggModBlacklist", List.of("occultism"),',
    '                entry -> entry instanceof String);',
  ].join('\n');
  const [site] = findDefines(code);
  assert.equal(site.field, 'spawnEggModBlacklist');
  assert.deepEqual(site.comments, ['Mod ids (resource namespaces) whose spawn eggs are excluded, e.g. "occultism". As a result no recipe is generated.']);
  assert.deepEqual(site.args, ['"spawnEggModBlacklist"', 'List.of("occultism")', 'entry -> entry instanceof String']);
  assert.ok(site.statement.startsWith('spawnEggModBlacklist = builder .comment('));
  assert.ok(site.statement.endsWith('entry -> entry instanceof String);'));
  assert.ok(!site.statement.includes('\n'));
});

test('扫描器不把字符串与注释里的分号、花括号和调用点当作代码', () => {
  const code = [
    'public class Demo {',
    '    // builder.define("commentedOut", 1);',
    '    x = builder.comment("a;b {c} \\"d\\"").define("x", 1);',
    '}',
  ].join('\n');
  const sites = findDefines(code);
  assert.deepEqual(sites.map(s => s.key), ['x']);
  assert.equal(sites[0].field, 'x');
  assert.deepEqual(sites[0].comments, ['a;b {c} "d"']);
});

test('findDefines 识别 defineEnum 调用点', () => {
  const code = 'mode = builder.comment("Mode").defineEnum("mode", Mode.A);';
  const [site] = findDefines(code);
  assert.equal(site.kind, 'defineEnum');
  assert.equal(site.key, 'mode');
  assert.equal(site.field, 'mode');
});

test('findDefines 把多参数 .comment 的字面量参数用单个空格拼成一段', () => {
  const code = [
    'duration = builder',
    '        .comment(',
    '                "Local singleplayer default acceleration duration per submission.",',
    '                "Valid range: 1-60 seconds.")',
    '        .defineInRange("duration", 5, 1, 60);',
  ].join('\n');
  const [site] = findDefines(code);
  assert.deepEqual(site.comments, ['Local singleplayer default acceleration duration per submission. Valid range: 1-60 seconds.']);
});

test('findDefines 在 .comment 含非字面量参数时回退为参数原文', () => {
  const code = 'x = builder.comment("a", name).define("x", 1);';
  const [site] = findDefines(code);
  assert.deepEqual(site.comments, ['"a", name']);
});

test('statementBounds 不把前一个块的右花括号带进语句', () => {
  const code = 'if (c) { reset(); }\nx = builder.define("x", 1);';
  const i = code.indexOf('define(');
  assert.equal(statementBounds(code, i).text.trim(), 'x = builder.define("x", 1);');
  assert.equal(findDefines(code)[0].statement, 'x = builder.define("x", 1);');
});

test('parseLiteral 把前导零的八进制字面量判为 unparsed', () => {
  const c = collectConstants(src);
  assert.deepEqual(parseLiteral('017', c), { value: null, kind: 'unparsed', raw: '017' });
  assert.deepEqual(parseLiteral('0', c), { value: 0, kind: 'integer', raw: '0' });
  assert.deepEqual(parseLiteral('0.0D', c), { value: 0, kind: 'decimal', raw: '0.0D' });
});

test('readCallArgs 括号不匹配时抛错', () => {
  const code = 'builder.define("a", 1;';
  assert.throws(() => readCallArgs(code, code.indexOf('(')), /没有配对/);
});
