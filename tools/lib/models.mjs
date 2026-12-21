// 图标解析：把条目 id 解析为 IconSpec（形状、贴图层、动画条判定）；只读模型与贴图，不写盘。

import fs from 'node:fs';
import path from 'node:path';
import { readJson } from './paths.mjs';
import { readPngSize } from './png.mjs';
import { readZipEntry } from './zip.mjs';

/** 内置父形状表：minecraft: 父模型不读 jar，按名称判定形状（无命名空间的 parent 同此）。 */
const BUILTIN_SHAPES = {
  'item/generated': 'item',
  'item/handheld': 'item',
  'item/handheld_rod': 'item',
  'item/template_spawn_egg': 'item',
  'block/cube_column': 'cube_column',
  'block/orientable': 'orientable',
  'block/cube_all': 'cube_all',
  'block/cube_bottom_top': 'cube',
  'block/block': 'block',
};

/**
 * 各形状按顺序取用的贴图键；noncube 只取一层，另有优先级链：
 * 面键 front → top → side → end → all → model → 其他非 particle 键（模型内插入序）→ particle。
 */
const SHAPE_KEYS = {
  item: ['layer0'],
  cube_column: ['end', 'side'],
  orientable: ['top', 'front', 'side'],
  cube_all: ['all'],
  cube: ['top', 'side'],
};
const NONCUBE_PRIORITY = ['front', 'top', 'side', 'end', 'all', 'model'];

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

/** 拆分 "命名空间:路径"；无命名空间时按 minecraft 处理。 */
function splitRef(ref) {
  const colon = ref.indexOf(':');
  return colon === -1 ? ['minecraft', ref] : [ref.slice(0, colon), ref.slice(colon + 1)];
}

/** 资产根下 <folder>/<路径>.<ext> 的磁盘路径。 */
function assetFile(root, folder, ref, ext) {
  const [, p] = splitRef(ref);
  return path.join(root, folder, ...p.split('/')) + ext;
}

/** 与磁盘路径对应的逻辑资产路径 assets/<命名空间>/<folder>/<路径><ext>（POSIX 斜杠）。 */
function logicalAsset(ref, folder, ext) {
  const [namespace, p] = splitRef(ref);
  return `assets/${namespace}/${folder}/${p}${ext}`;
}

/** 已配置的命名空间资产根；只看自有属性，避免 constructor 之类取到原型属性。 */
function sourceRoot(sources, namespace) {
  return Object.hasOwn(sources, namespace) ? sources[namespace] : null;
}

/** 读模型 JSON：文件不存在返回 null，解析失败抛错并点名逻辑路径。 */
function loadModelFile(file, logical) {
  if (!fs.existsSync(file)) return null;
  try {
    return readJson(file);
  } catch (err) {
    throw new Error(`模型 JSON 解析失败：${logical}（${err.message}）`);
  }
}

/**
 * 沿 parent 链收集：textures 子覆盖父（子模型键在前），elements 取链上最近的一个，
 * builtin 为内置父形状；父模型文件缺失、内置表查不到或链成环时 broken 为 true。
 */
function collectChain(sources, entry) {
  const chain = [entry];
  const visited = new Set();
  let builtin = null;
  let broken = false;
  for (let model = entry; ; ) {
    const parent = model.parent;
    if (typeof parent !== 'string' || parent === '') break;
    const [namespace, p] = splitRef(parent);
    if (namespace === 'minecraft') {
      builtin = BUILTIN_SHAPES[p] ?? null;
      broken = builtin === null;
      break;
    }
    if (visited.has(parent)) {
      broken = true;
      break;
    }
    visited.add(parent);
    const root = sourceRoot(sources, namespace);
    const parentModel = root
      ? loadModelFile(assetFile(root, 'models', parent, '.json'), logicalAsset(parent, 'models', '.json'))
      : null;
    if (parentModel === null) {
      broken = true;
      break;
    }
    chain.push(parentModel);
    model = parentModel;
  }
  const textures = {};
  for (const model of chain) {
    if (!isRecord(model.textures)) continue;
    for (const [key, value] of Object.entries(model.textures)) {
      if (!Object.hasOwn(textures, key)) textures[key] = value;
    }
  }
  const hasElements = chain.some((model) => Array.isArray(model.elements));
  return { textures, hasElements, builtin, broken };
}

/** 父链给不出形状时按合并后的贴图键推断；推不出返回 null。 */
function inferShape(textures) {
  const has = (key) => Object.hasOwn(textures, key);
  if (has('layer0')) return 'item';
  if (has('end') && has('side')) return 'cube_column';
  if (has('top') && has('front') && has('side')) return 'orientable';
  if (has('front') || has('crystal')) return 'noncube';
  if (has('top') && has('side')) return 'cube';
  if (has('all')) return 'cube_all';
  if (Object.keys(textures).length === 1 && has('particle')) return 'noncube';
  return null;
}

/** 把 #name 形式的引用在合并后的 textures 里解析成字面量（可多跳）；悬空或成环返回 null。 */
function resolveRef(textures, value) {
  const seen = new Set();
  let current = value;
  while (typeof current === 'string' && current.startsWith('#')) {
    const name = current.slice(1);
    if (seen.has(name) || !Object.hasOwn(textures, name)) return null;
    seen.add(name);
    current = textures[name];
  }
  return typeof current === 'string' && current !== '' ? current : null;
}

/** 按形状取贴图字面量列表（保持规则顺序；数组值按顺序展开）。 */
function pickTextures(shape, textures) {
  if (shape === 'noncube') {
    const others = Object.keys(textures).filter((key) => key !== 'particle' && !NONCUBE_PRIORITY.includes(key));
    for (const key of [...NONCUBE_PRIORITY, ...others, 'particle']) {
      const literal = resolveRef(textures, textures[key]);
      if (literal !== null) return [literal];
    }
    return [];
  }
  const picked = [];
  for (const key of SHAPE_KEYS[shape]) {
    const value = textures[key];
    for (const item of Array.isArray(value) ? value : [value]) {
      const literal = resolveRef(textures, item);
      if (literal !== null) picked.push(literal);
    }
  }
  return picked;
}

/** 贴图字节：jdte / justdirethings 读文件，minecraft 读 jar 条目；缺失时抛错。 */
function readTextureBytes(sources, ref, texture) {
  const [namespace, p] = splitRef(ref);
  if (namespace === 'minecraft') {
    if (!sources.minecraftJar) {
      throw new Error(`贴图源未配置：${texture}（icons.sources.minecraftJarGlob 无匹配）`);
    }
    try {
      return readZipEntry(sources.minecraftJar, texture);
    } catch (err) {
      // zip.mjs 的错误信息带 jar 的本机路径；原因串只留 jar 内条目路径，jar 用来源键名代替。
      throw new Error(err.message.replaceAll(sources.minecraftJar, 'minecraftJar'));
    }
  }
  const root = sourceRoot(sources, namespace);
  if (!root) {
    throw new Error(`贴图源未配置：${texture}（未配置 ${namespace} 资产根）`);
  }
  const file = assetFile(root, 'textures', ref, '.png');
  if (!fs.existsSync(file)) {
    throw new Error(`贴图不存在：${texture}`);
  }
  return fs.readFileSync(file);
}

/** 逐张量贴图尺寸：height > width 判为动画条（strip），首帧为 [宽, 宽]。 */
function buildLayers(sources, refs) {
  return refs.map((ref) => {
    const texture = logicalAsset(ref, 'textures', '.png');
    const { width, height } = readPngSize(readTextureBytes(sources, ref, texture));
    const strip = height > width;
    return { texture, strip, frame: strip ? [width, width] : null };
  });
}

function unresolved(id, kind, reason) {
  return { id, kind, shape: null, layers: [], borrowed: false, unresolved: reason };
}

/** 用 refs 生成 IconSpec；任一贴图读不到时降级为 unresolved（不抛错）。 */
function finish(id, kind, shape, sources, refs) {
  try {
    const layers = buildLayers(sources, refs);
    const borrowed = refs.some((ref) => splitRef(ref)[0] !== 'jdte');
    return { id, kind, shape, layers, borrowed, unresolved: null };
  } catch (err) {
    return unresolved(id, kind, `${err.message}（条目 ${id}）`);
  }
}

/** glob 匹配里修改时间最新的一个（mtimeMs 最大）；mtime 并列时取路径字典序最小，保证可复现。 */
function newestJar(matches) {
  let best = null;
  let bestMtime = -Infinity;
  for (const file of matches) {
    const mtime = fs.statSync(file).mtimeMs;
    if (best === null || mtime > bestMtime || (mtime === bestMtime && file < best)) {
      best = file;
      bestMtime = mtime;
    }
  }
  return best;
}

/**
 * 解析图标来源：jdte 命名空间资产根、借用命名空间资产根、原版贴图 jar。
 * 未配置的来源为 null；minecraftJar 取 glob 展开后修改时间最新的一个
 * （mtime 并列时取路径字典序最小）。三个来源键都是本机绝对路径。
 */
export function resolveIconSources(sourceRoot, siteConfig) {
  const config = siteConfig?.icons?.sources ?? {};
  const matches = typeof config.minecraftJarGlob === 'string' ? fs.globSync(config.minecraftJarGlob) : [];
  return {
    jdte: path.join(sourceRoot, 'src', 'main', 'resources', 'assets', 'jdte'),
    justdirethings: config.justdirethings ?? null,
    minecraftJar: newestJar(matches),
  };
}

/**
 * 解析单个条目的图标：overrides 命中直接按 "命名空间:路径" 取贴图（shape 为 'override'），
 * 否则读 models/item/<id>.json（block 条目优先 models/block/<id>.json，缺失时回退 item 模型）
 * 并沿父链合并后按形状取层。无法解析时返回 unresolved 原因与空 layers，不抛错。
 * IconSpec = { id, kind, shape, layers: [{ texture, strip, frame }], borrowed, unresolved }，
 * texture 为逻辑路径 assets/<命名空间>/textures/<路径>.png；unresolved 非 null 时 shape 为 null。
 * unresolved 原因串只含逻辑路径（模型、贴图、jar 内条目），不含本机绝对路径。
 */
export function resolveIcon(sources, id, kind, overrides = {}) {
  try {
    const override = overrides?.[id];
    if (override !== undefined) {
      return finish(id, kind, 'override', sources, Array.isArray(override) ? override : [override]);
    }
    const dirs = kind === 'block' ? ['block', 'item'] : ['item'];
    const entryLogical = (dir) => logicalAsset(`jdte:${id}`, `models/${dir}`, '.json');
    let entry = null;
    let entryPath = null;
    for (const dir of dirs) {
      entryPath = entryLogical(dir);
      entry = loadModelFile(path.join(sources.jdte, 'models', dir, `${id}.json`), entryPath);
      if (entry !== null) break;
    }
    if (entry === null) {
      return unresolved(id, kind, `模型不存在：${entryLogical(dirs[0])}`);
    }
    const { textures, hasElements, builtin, broken } = collectChain(sources, entry);
    let shape = null;
    if (!broken) {
      if (hasElements) shape = 'noncube';
      else if (builtin !== null && builtin !== 'block') shape = builtin;
    }
    if (shape === null) shape = inferShape(textures);
    if (shape === null) {
      const keys = Object.keys(textures).join(' / ') || '无';
      return unresolved(id, kind, `无法判定形状（${broken ? '父链不可解析，' : ''}贴图键 ${keys}）：${entryPath}`);
    }
    const refs = pickTextures(shape, textures);
    if (refs.length === 0) {
      return unresolved(id, kind, `形状 ${shape} 没有可用贴图键：${entryPath}`);
    }
    return finish(id, kind, shape, sources, refs);
  } catch (err) {
    return unresolved(id, kind, `${err.message}（条目 ${id}）`);
  }
}
