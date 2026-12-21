import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { parse } from 'yaml';
import { stableStringify, writeJson, writeYaml, clearGenerated } from '../lib/write.mjs';

/** 建临时目录并登记清理。 */
function tmpDir(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jdte-write-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('stableStringify 对键排序且末尾带换行', () => {
  assert.equal(stableStringify({ b: 1, a: { d: 2, c: 3 } }), '{\n  "a": {\n    "c": 3,\n    "d": 2\n  },\n  "b": 1\n}\n');
});

test('stableStringify 递归排序对象键但保持数组顺序', () => {
  assert.equal(
    stableStringify({ list: [{ b: 1, a: 2 }, 'x'], n: null }),
    '{\n  "list": [\n    {\n      "a": 2,\n      "b": 1\n    },\n    "x"\n  ],\n  "n": null\n}\n',
  );
});

test('writeJson 两次写入不同插入顺序得到相同字节', (t) => {
  const f = path.join(tmpDir(t), 'a.json');
  writeJson(f, { b: 1, a: 2 });
  const first = fs.readFileSync(f);
  writeJson(f, { a: 2, b: 1 });
  assert.deepEqual(fs.readFileSync(f), first);
});

test('writeJson 与 writeYaml 在父目录不存在时自动创建', (t) => {
  const dir = tmpDir(t);
  const jsonFile = path.join(dir, 'nested', 'deep', 'a.json');
  const yamlFile = path.join(dir, 'other', 'deep', 'a.yaml');
  writeJson(jsonFile, { a: 1 });
  writeYaml(yamlFile, { a: 1 });
  assert.deepEqual(JSON.parse(fs.readFileSync(jsonFile, 'utf8')), { a: 1 });
  assert.deepEqual(parse(fs.readFileSync(yamlFile, 'utf8')), { a: 1 });
});

test('writeYaml 读回值相等且键顺序保持传入顺序', (t) => {
  const f = path.join(tmpDir(t), 'a.yaml');
  const value = { zeta: 1, alpha: { nested: [3, 1, 2], flag: true, none: null }, 'k.v': '带 中文' };
  writeYaml(f, value);
  const loaded = parse(fs.readFileSync(f, 'utf8'));
  assert.deepEqual(loaded, value);
  assert.deepEqual(Object.keys(loaded), ['zeta', 'alpha', 'k.v']);
  assert.deepEqual(Object.keys(loaded.alpha), ['nested', 'flag', 'none']);
});

test('clearGenerated 拒绝非 generated 路径且不删除其中内容', (t) => {
  const dir = path.join(tmpDir(t), 'other');
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, 'keep.txt'), 'keep');
  assert.throws(() => clearGenerated(dir), /generated/);
  assert.equal(fs.readFileSync(path.join(dir, 'keep.txt'), 'utf8'), 'keep');
});

test('clearGenerated 拒绝后缀不同的 generated-backup 路径', (t) => {
  const dir = path.join(tmpDir(t), 'content', 'generated-backup');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, 'keep.txt'), 'keep');
  assert.throws(() => clearGenerated(dir), /generated/);
  assert.equal(fs.readFileSync(path.join(dir, 'keep.txt'), 'utf8'), 'keep');
});

test('clearGenerated 清空目录内容并保留目录本身', (t) => {
  const dir = path.join(tmpDir(t), 'content', 'generated');
  fs.mkdirSync(path.join(dir, 'config', 'jdte'), { recursive: true });
  fs.writeFileSync(path.join(dir, 'names.json'), '{}');
  fs.writeFileSync(path.join(dir, 'config', 'jdte', 'common.yaml'), 'a: 1');
  clearGenerated(dir);
  assert.deepEqual(fs.readdirSync(dir), []);
  assert.ok(fs.statSync(dir).isDirectory());
});

test('clearGenerated 目录不存在时创建，重复调用保持为空', (t) => {
  const dir = path.join(tmpDir(t), 'content', 'generated');
  clearGenerated(dir);
  assert.ok(fs.statSync(dir).isDirectory());
  fs.writeFileSync(path.join(dir, 'meta.json'), '{}');
  clearGenerated(dir);
  assert.deepEqual(fs.readdirSync(dir), []);
});
