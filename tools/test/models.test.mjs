import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { resolveIcon, resolveIconSources } from '../lib/models.mjs';
import { readPngSize } from '../lib/png.mjs';
import { readZipEntry } from '../lib/zip.mjs';

const fixtures = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const root = path.join(fixtures, 'assets');
const borrowedRoot = path.join(fixtures, 'assets-borrowed');
const sources = { jdte: root, justdirethings: borrowedRoot, minecraftJar: null };
const textures = (...parts) => path.join(root, 'textures', ...parts);

/** 内存里拼一个最小 zip（不含目录条目）：entries = [{ name, data, method }]，method 0 = store、8 = deflate。 */
function buildZip(entries) {
  const locals = [];
  const centrals = [];
  let offset = 0;
  for (const { name, data, method } of entries) {
    const nameBuf = Buffer.from(name, 'utf8');
    const stored = method === 8 ? zlib.deflateRawSync(data) : data;
    const crc = zlib.crc32(data) >>> 0;
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(method, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(stored.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(nameBuf.length, 26);
    local.writeUInt16LE(0, 28);
    locals.push(local, nameBuf, stored);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(method, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(stored.length, 20);
    central.writeUInt32LE(data.length, 24);
    central.writeUInt16LE(nameBuf.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centrals.push(central, nameBuf);
    offset += local.length + nameBuf.length + stored.length;
  }
  const centralDir = Buffer.concat(centrals);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralDir.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);
  return Buffer.concat([...locals, centralDir, eocd]);
}

/** 建一个临时目录并登记清理。 */
function tmpDir(t, prefix) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return dir;
}

test('readPngSize 读取 IHDR 尺寸，非法 PNG 抛错', () => {
  assert.deepEqual(readPngSize(fs.readFileSync(textures('item', 'sample_item.png'))), { width: 16, height: 16 });
  assert.deepEqual(readPngSize(fs.readFileSync(textures('item', 'sample_strip.png'))), { width: 16, height: 160 });
  assert.throws(() => readPngSize(Buffer.from('not a png at all')), /PNG/);
});

test('item/generated 取 layer0 且非条带', () => {
  const spec = resolveIcon(sources, 'sample_item', 'item', {});
  assert.equal(spec.id, 'sample_item');
  assert.equal(spec.kind, 'item');
  assert.equal(spec.shape, 'item');
  assert.equal(spec.unresolved, null);
  assert.equal(spec.layers.length, 1);
  assert.equal(spec.layers[0].texture, 'assets/jdte/textures/item/sample_item.png');
  assert.equal(spec.layers[0].strip, false);
  assert.equal(spec.layers[0].frame, null);
  assert.equal(spec.borrowed, false);
});

test('cube_column 取 end + side', () => {
  const spec = resolveIcon(sources, 'sample_column', 'item', {});
  assert.equal(spec.shape, 'cube_column');
  assert.deepEqual(spec.layers.map((l) => l.texture), [
    'assets/jdte/textures/block/sample_column_end.png',
    'assets/jdte/textures/block/sample_column_side.png',
  ]);
});

test('orientable 取 top + front + side', () => {
  const spec = resolveIcon(sources, 'sample_orientable', 'block', {});
  assert.equal(spec.shape, 'orientable');
  assert.deepEqual(spec.layers.map((l) => l.texture), [
    'assets/jdte/textures/block/sample_orientable_top.png',
    'assets/jdte/textures/block/sample_orientable_front.png',
    'assets/jdte/textures/block/sample_orientable_side.png',
  ]);
});

test('含 elements 的方块模型判为 noncube 且只取 front', () => {
  const spec = resolveIcon(sources, 'sample_noncube', 'block', {});
  assert.equal(spec.shape, 'noncube');
  assert.equal(spec.layers.length, 1);
  assert.equal(spec.layers[0].texture, 'assets/jdte/textures/block/sample_noncube_front.png');
});

test('条带贴图标记 strip 与首帧尺寸', () => {
  const spec = resolveIcon(sources, 'sample_strip', 'item', {});
  assert.equal(spec.layers[0].strip, true);
  assert.deepEqual(spec.layers[0].frame, [16, 16]);
});

test('overrides 优先于模型解析并标记 borrowed', () => {
  const spec = resolveIcon(sources, 'sample_borrowed', 'item', { sample_borrowed: 'justdirethings:item/eclipsealloy_paxel' });
  assert.equal(spec.shape, 'override');
  assert.equal(spec.unresolved, null);
  assert.equal(spec.borrowed, true);
  assert.deepEqual(spec.layers, [
    { texture: 'assets/justdirethings/textures/item/eclipsealloy_paxel.png', strip: false, frame: null },
  ]);
});

test('overrides 数组按顺序产出多层', () => {
  const spec = resolveIcon(sources, 'sample_borrowed', 'item', {
    sample_borrowed: ['jdte:item/sample_item', 'justdirethings:item/eclipsealloy_paxel'],
  });
  assert.deepEqual(spec.layers.map((l) => l.texture), [
    'assets/jdte/textures/item/sample_item.png',
    'assets/justdirethings/textures/item/eclipsealloy_paxel.png',
  ]);
  assert.equal(spec.borrowed, true);
});

test('无法解析时给出 unresolved 原因而不是抛错', () => {
  const spec = resolveIcon(sources, 'does_not_exist', 'item', {});
  assert.notEqual(spec.unresolved, null);
  assert.deepEqual(spec.layers, []);
  assert.equal(spec.id, 'does_not_exist');
  assert.equal(spec.kind, 'item');
});

test('父模型缺失且自带键无法推断形状时 unresolved', () => {
  const spec = resolveIcon(sources, 'sample_borrowed', 'item', {});
  assert.notEqual(spec.unresolved, null);
  assert.deepEqual(spec.layers, []);
});

test('父链合并：elements 来自模板、贴图来自子模型，取层优先级命中 top', () => {
  const spec = resolveIcon(sources, 'sample_panel', 'block', {});
  assert.equal(spec.shape, 'noncube');
  assert.equal(spec.unresolved, null);
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/jdte/textures/block/sample_panel_top.png']);
  assert.equal(spec.borrowed, false);
});

test('借用命名空间父模型：borrowed 为 true 且层来自 justdirethings', () => {
  const spec = resolveIcon(sources, 'sample_borrowed_block', 'block', {});
  assert.equal(spec.shape, 'cube_all');
  assert.equal(spec.unresolved, null);
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/justdirethings/textures/block/sample_block_side.png']);
  assert.equal(spec.borrowed, true);
});

test('父模型缺失时按自带键兜底为 item', () => {
  const spec = resolveIcon(sources, 'sample_orphan', 'item', {});
  assert.equal(spec.shape, 'item');
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/jdte/textures/item/sample_orphan.png']);
  assert.equal(spec.borrowed, false);
});

test('block 条目缺 block 模型时回退 item 模型', () => {
  assert.equal(fs.existsSync(path.join(root, 'models', 'block', 'sample_blockitem.json')), false);
  const spec = resolveIcon(sources, 'sample_blockitem', 'block', {});
  assert.equal(spec.kind, 'block');
  assert.equal(spec.shape, 'cube');
  assert.equal(spec.unresolved, null);
  assert.deepEqual(spec.layers.map((l) => l.texture), [
    'assets/jdte/textures/block/sample_blockitem_top.png',
    'assets/jdte/textures/block/sample_blockitem_side.png',
  ]);
});

test('只有 particle 的模型判为 noncube 单层', () => {
  const spec = resolveIcon(sources, 'sample_fluid', 'block', {});
  assert.equal(spec.shape, 'noncube');
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/jdte/textures/block/sample_fluid_still.png']);
});

test('layer0 为数组时按顺序多层', () => {
  const spec = resolveIcon(sources, 'sample_layers', 'item', {});
  assert.equal(spec.shape, 'item');
  assert.deepEqual(spec.layers.map((l) => l.texture), [
    'assets/jdte/textures/item/a.png',
    'assets/jdte/textures/item/b.png',
  ]);
});

test('#ref 在合并后的 textures 里多跳解析，悬空引用使该键不可用', () => {
  const spec = resolveIcon(sources, 'sample_ref', 'item', {});
  assert.equal(spec.shape, 'item');
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/jdte/textures/item/sample_item.png']);
  const dangling = resolveIcon(sources, 'sample_dangling', 'item', {});
  assert.notEqual(dangling.unresolved, null);
  assert.deepEqual(dangling.layers, []);
});

test('readZipEntry 读取 store 与 deflate 条目、缺失条目抛错且不落盘', (t) => {
  const dir = tmpDir(t, 'jdte-zip-');
  const jar = path.join(dir, 'sample.zip');
  const stored = Buffer.from('stored entry payload\n'.repeat(64));
  const deflated = Buffer.from(JSON.stringify({ note: 'deflate entry', items: Array.from({ length: 256 }, (_, i) => i) }));
  fs.writeFileSync(jar, buildZip([
    { name: 'assets/minecraft/textures/item/paper.png', data: stored, method: 0 },
    { name: 'assets/minecraft/textures/block/lightning_rod.png', data: deflated, method: 8 },
  ]));
  const before = fs.readdirSync(dir);
  assert.deepEqual(before, ['sample.zip']);
  assert.deepEqual(readZipEntry(jar, 'assets/minecraft/textures/item/paper.png'), stored);
  assert.deepEqual(readZipEntry(jar, 'assets/minecraft/textures/block/lightning_rod.png'), deflated);
  assert.throws(() => readZipEntry(jar, 'assets/minecraft/textures/item/missing.png'), /assets\/minecraft\/textures\/item\/missing\.png/);
  assert.deepEqual(fs.readdirSync(dir), before);
});

test('noncube 取层：model 键优先于其他非 particle 键，但仍让位于面键', () => {
  const spec = resolveIcon(sources, 'sample_model_key', 'item', {});
  assert.equal(spec.shape, 'noncube');
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/jdte/textures/item/sample_item.png']);
});

test('noncube 取层：「其他非 particle 键」按模型插入序兜底', () => {
  const spec = resolveIcon(sources, 'sample_other_key', 'block', {});
  assert.equal(spec.shape, 'noncube');
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/jdte/textures/item/a.png']);
});

test('模型 JSON 畸形时降级为 unresolved 而不是抛错', () => {
  const entry = resolveIcon(sources, 'bad', 'item', {});
  assert.match(entry.unresolved, /模型 JSON 解析失败：assets\/jdte\/models\/item\/bad\.json/);
  assert.deepEqual(entry.layers, []);
  const parent = resolveIcon(sources, 'badparent', 'item', {});
  assert.match(parent.unresolved, /模型 JSON 解析失败：assets\/jdte\/models\/item\/bad\.json/);
  assert.deepEqual(parent.layers, []);
});

test('unresolved 原因串用逻辑路径，不含本机绝对路径', () => {
  const missingModel = resolveIcon(sources, 'does_not_exist', 'item', {});
  assert.match(missingModel.unresolved, /^模型不存在：assets\/jdte\/models\/item\/does_not_exist\.json$/);
  const missingTexture = resolveIcon(sources, 'sample_missing_texture', 'item', {});
  assert.match(missingTexture.unresolved, /贴图不存在：assets\/jdte\/textures\/item\/no_such_texture\.png/);
  for (const spec of [missingModel, missingTexture]) {
    assert.equal(spec.unresolved.includes(root), false, '不应含 fixture 根的绝对路径');
    assert.equal(spec.unresolved.includes('\\'), false, '不应含反斜杠路径分隔符');
  }
});

test('带 BOM 的模型 JSON 剥 BOM 后可解析', (t) => {
  const dir = tmpDir(t, 'jdte-bom-');
  const bomRoot = path.join(dir, 'assets');
  fs.cpSync(root, bomRoot, { recursive: true });
  const file = path.join(bomRoot, 'models', 'item', 'sample_item.json');
  fs.writeFileSync(file, Buffer.concat([Buffer.from([0xef, 0xbb, 0xbf]), fs.readFileSync(file)]));
  const spec = resolveIcon({ ...sources, jdte: bomRoot }, 'sample_item', 'item', {});
  assert.equal(spec.unresolved, null);
  assert.deepEqual(spec.layers.map((l) => l.texture), ['assets/jdte/textures/item/sample_item.png']);
});

test('resolveIconSources 解析三个来源，glob 无匹配时 minecraftJar 为 null', (t) => {
  const dir = tmpDir(t, 'jdte-sources-');
  const jar = path.join(dir, 'fake-client-extra.jar');
  fs.writeFileSync(jar, buildZip([{ name: 'assets/minecraft/textures/item/paper.png', data: fs.readFileSync(textures('item', 'sample_item.png')), method: 8 }]));
  const sourceRoot = path.join('D:', 'fake-src');
  const site = { icons: { sources: { justdirethings: borrowedRoot, minecraftJarGlob: path.join(dir, '*client-extra*.jar') } } };
  assert.deepEqual(resolveIconSources(sourceRoot, site), {
    jdte: path.join(sourceRoot, 'src', 'main', 'resources', 'assets', 'jdte'),
    justdirethings: borrowedRoot,
    minecraftJar: jar,
  });
  const none = { icons: { sources: { justdirethings: borrowedRoot, minecraftJarGlob: path.join(dir, '*no-such-jar*.jar') } } };
  assert.equal(resolveIconSources(sourceRoot, none).minecraftJar, null);
  assert.deepEqual(resolveIconSources(sourceRoot, {}), {
    jdte: path.join(sourceRoot, 'src', 'main', 'resources', 'assets', 'jdte'),
    justdirethings: null,
    minecraftJar: null,
  });
});

test('resolveIconSources 的 minecraftJar 取 mtime 最新的匹配，并列时取路径字典序最小', (t) => {
  const dir = tmpDir(t, 'jdte-newest-');
  const jarA = path.join(dir, 'a-client-extra.jar');
  const jarB = path.join(dir, 'b-client-extra.jar');
  const jarZ = path.join(dir, 'z-client-extra.jar');
  const payload = buildZip([{ name: 'assets/minecraft/textures/item/paper.png', data: fs.readFileSync(textures('item', 'sample_item.png')), method: 0 }]);
  for (const jar of [jarA, jarB, jarZ]) fs.writeFileSync(jar, payload);
  const past = new Date(Date.now() - 60_000);
  const now = new Date();
  const glob = path.join(dir, '*client-extra*.jar');
  const pick = () => resolveIconSources('D:/fake-src', { icons: { sources: { minecraftJarGlob: glob } } }).minecraftJar;
  // b 最新 → 选 b，与 glob 的返回顺序无关。
  fs.utimesSync(jarA, past, past);
  fs.utimesSync(jarZ, past, past);
  fs.utimesSync(jarB, now, now);
  assert.equal(pick(), jarB);
  // 三个 mtime 完全相同 → 取路径字典序最小的 a。
  fs.utimesSync(jarB, past, past);
  fs.utimesSync(jarZ, past, past);
  assert.equal(pick(), jarA);
});

test('override 指向 minecraft 时从 jar 条目读取贴图，jar 为 null 时 unresolved', (t) => {
  const dir = tmpDir(t, 'jdte-jar-');
  const jar = path.join(dir, 'fake-client-extra.jar');
  fs.writeFileSync(jar, buildZip([
    { name: 'assets/minecraft/textures/item/paper.png', data: fs.readFileSync(textures('item', 'sample_item.png')), method: 8 },
  ]));
  const spec = resolveIcon({ ...sources, minecraftJar: jar }, 'sample_borrowed', 'item', { sample_borrowed: 'minecraft:item/paper' });
  assert.equal(spec.shape, 'override');
  assert.equal(spec.unresolved, null);
  assert.equal(spec.borrowed, true);
  assert.deepEqual(spec.layers, [{ texture: 'assets/minecraft/textures/item/paper.png', strip: false, frame: null }]);
  const noJar = resolveIcon(sources, 'sample_borrowed', 'item', { sample_borrowed: 'minecraft:item/paper' });
  assert.notEqual(noJar.unresolved, null);
  assert.deepEqual(noJar.layers, []);
});