import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { repoRoot, readSiteConfig, resolveSource, requireSource, generatedDir, readJson } from '../lib/paths.mjs';

test('repoRoot 指向含 package.json 的目录', () => {
  assert.ok(fs.existsSync(path.join(repoRoot(), 'package.json')));
});

test('generatedDir 位于 content/generated', () => {
  assert.equal(generatedDir(), path.join(repoRoot(), 'content', 'generated'));
});

test('site.yaml 提供 basePath 与 source.root', () => {
  const site = readSiteConfig();
  assert.equal(site.basePath, '/jdte-docs/');
  assert.equal(typeof site.source.root, 'string');
});

test('JDTE_SRC 覆盖 site.source.root', () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jdte-src-'));
  process.env.JDTE_SRC = tmp;
  assert.equal(resolveSource(), tmp);
  delete process.env.JDTE_SRC;
});

test('requireSource 对不存在的目录抛错并提示 JDTE_SRC', () => {
  process.env.JDTE_SRC = path.join(os.tmpdir(), 'jdte-missing-' + Date.now());
  assert.throws(() => requireSource(), /JDTE_SRC/);
  delete process.env.JDTE_SRC;
});

test('readJson 剥离前导 BOM 并解析对象', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'jdte-json-'));
  const bom = path.join(dir, 'bom.json');
  const plain = path.join(dir, 'plain.json');
  const data = { block: 'jdte:sample', count: 2 };
  try {
    fs.writeFileSync(bom, '\uFEFF' + JSON.stringify(data), 'utf8');
    fs.writeFileSync(plain, JSON.stringify(data), 'utf8');
    assert.deepEqual(readJson(bom), data);
    assert.deepEqual(readJson(plain), data);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
