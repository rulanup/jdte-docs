# JDTE 文档站：提取器与数据快照 实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 subagent-driven-development（推荐）或 executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 把 JDTE 源码里的条目名称、图标映射、配方、配置项、版本元数据提取成可提交的数据快照 `content/generated/`，让生成器在无源码环境下也能产出整站。

**架构：** `tools/extract.mjs` 是唯一入口，内部由 `tools/lib/*.mjs` 六个纯函数模块组成（`paths` / `java-scan` / `lang` / `models` / `recipes` / `config` / `meta` / `write`），每个模块「源码路径进、纯数据对象出」，入口负责写盘（键排序 + 稳定序列化）。测试用 Node 内置 `node:test`，fixture 放 `tools/test/fixtures/`，真实源码只跑结构不变量。

**技术栈：** Node 24（ESM、`node:test`、`node:assert/strict`）、`yaml@2.9.1`（读写 YAML）、PNG 尺寸用自写头部解析（零依赖）。本计划不引入 `marked`。

**规格：** `docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md`（§2.1–2.6 事实基线、§4.5 图标管线、§5.4 软依赖、§6.3 提取器要点、§9.2 路径基准）。执行者必须同时读这份规格。

## 全局约束

- 源码根目录解析顺序：环境变量 `JDTE_SRC` → `content/site.yaml` 的 `source.root` → 默认 `D:\mc-mod\JDTE`。提取器**只读**源码，不得写入源码仓库。
- 依赖版本锁定为精确版本（无 `^`）：`marked@18.4.1`、`yaml@2.9.1`；`node_modules/` 不提交。
- 快照必须可复现：对象键按字典序输出、数组按固定规则排序，同一源码两次运行产物**字节一致**。
- 不写死会随模组更新而变的计数（除 fixture 测试里的精确值）；真实源码测试只断言结构不变量。
- 源码缺失时 `node tools/extract.mjs` 以退出码 1 报错并提示 `JDTE_SRC`；依赖真实源码的测试用 `test.skip` 跳过而不是失败。
- 快照里的中文名/说明原样取自 lang，不改写、不翻译。
- `content/generated/` 由提取器独占：写盘前清空该目录（先校验解析出的绝对路径以 `content\\generated` 结尾再删）。
- **所有 JSON 读取必须剥离前导 UTF-8 BOM**：统一用 `JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''))`。真实配方 JSON 带 BOM（实测抛 `SyntaxError: Unexpected token '\uFEFF'`），`lang/*.json` 无 BOM 但剥离无害。`tools/lib/` 内放一个共享 `readJson(file)`（`paths.mjs` 或 `json.mjs` 均可），`lang.mjs` / `meta.mjs` / `models.mjs` / `recipes.mjs` 一律复用，不各自 `JSON.parse`。

## 审查重点（Review Focus）

1. **Java 语句形态多样**（链式 `.comment().translation().define…`、列表 `defineListAllowEmpty`、私有助手方法、`static final` 符号常量默认值）——漏解析会让文档缺配置项或默认值显示错误。测试：任务 2 fixture 覆盖 6 种形态，任务 8 断言「选项数 == 源码 `define*` 字面量键调用点数 + 助手调用点数」。
2. **配置文件键 ≠ lang 键尾段**（9 项）——若把 lang 键当成 TOML 键，文档会教用户写错键。测试：任务 7 fixture 断言某选项 `key` 来自 `define` 第一个参数、`langKey` 尾段不同，二者都被记录。
3. **缺翻译的选项**（entityAccelerator 13 项）——静默产出空名会让页面出现空白行。测试：任务 7 断言 `nameSource: 'missing'`，任务 8 断言 overrides 合并后 `missing` 为空。
4. **三个配置文件顶层节同为 `jdte` 且都含 `timeAccelerator`**——只用节名做键会让 LOCAL / SERVER 配置互相覆盖丢失。测试：任务 7 fixture 与任务 8 都断言三个 `timeAccelerator` 并存且 `file` 不同。
5. **动画条贴图未标记裁切**——图标会被压扁。测试：任务 5 用合成 PNG fixture 断言 `strip: true` 与 `frame`，任务 8 断言真实源码中所有 `height > width` 的条目贴图都被标记。

---

### 任务 1：脚手架、依赖锁定与源码路径解析

**文件：**
- 创建：`package.json`、`package-lock.json`（由 `npm install` 生成）、`content/site.yaml`、`tools/lib/paths.mjs`
- 修改：`.gitignore`（若不存在则创建，追加 `node_modules/`）
- 测试：`tools/test/paths.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/paths.mjs
export function repoRoot(): string                 // 仓库根绝对路径（由 import.meta.url 向上解析）
export function readSiteConfig(): object           // 解析 content/site.yaml
export function resolveSource(): string            // JDTE_SRC > site.source.root > 默认 D:\mc-mod\JDTE
export function requireSource(): string            // resolveSource() + 目录存在校验，缺失抛错（消息含 "JDTE_SRC"）
export function generatedDir(): string             // <repo>/content/generated
```

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/paths.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { repoRoot, readSiteConfig, resolveSource, requireSource, generatedDir } from '../lib/paths.mjs';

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
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/paths.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/paths.mjs'`

- [ ] **步骤 3：实现 `package.json`、`content/site.yaml`、`tools/lib/paths.mjs`、`.gitignore`**

`package.json` 精确内容：`"name": "jdte-docs"`、`"private": true`、`"type": "module"`、`scripts` 含 `"extract": "node tools/extract.mjs"` 与 `"test": "node --test tools/test/*.test.mjs"`、`dependencies` 为 `"marked": "18.4.1"` 与 `"yaml": "2.9.1"`（精确版本）。

`content/site.yaml` 本任务只写两段（后续计划在此文件上扩展，不得删除这两段）：

```yaml
basePath: /jdte-docs/
source:
  root: D:\mc-mod\JDTE
```

`tools/lib/paths.mjs` 按上方接口实现；`readSiteConfig` 用 `yaml.parse` 读取 `<repo>/content/site.yaml`。

- [ ] **步骤 4：安装依赖并运行测试验证通过**

运行：`npm install` 然后 `node --test tools/test/paths.test.mjs`
预期：PASS（5 个测试全绿），且生成 `package-lock.json`

- [ ] **步骤 5：Commit**

```bash
git add package.json package-lock.json .gitignore content/site.yaml tools/lib/paths.mjs tools/test/paths.test.mjs
git commit -m "feat: 提取器脚手架与源码路径解析"
```

---

### 任务 2：Java 语句扫描器

**文件：**
- 创建：`tools/lib/java-scan.mjs`
- 创建：`tools/test/fixtures/java/SampleConfig.java`
- 测试：`tools/test/java-scan.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/java-scan.mjs
export function readCallArgs(src: string, openParenIndex: number): { args: string[]; end: number }
export function splitArgs(argText: string): string[]
export function statementBounds(src: string, index: number): { start: number; end: number; text: string }
export function collectConstants(src: string): Record<string, number | boolean>
export function parseLiteral(raw: string, consts: Record<string, number | boolean>):
  { value: number | boolean | [] | null; kind: 'integer' | 'decimal' | 'boolean' | 'list' | 'const' | 'max-value' | 'unparsed'; raw: string }
export function findDefines(src: string): DefineSite[]
// DefineSite = {
//   kind: 'define' | 'defineInRange' | 'defineListAllowEmpty' | 'defineEnum',
//   key: string | null,            // 第一个参数若是字符串字面量则取其内容，否则 null
//   keyIsLiteral: boolean,
//   args: string[],                // 原始参数文本（已按顶层逗号切分）
//   field: string | null,          // 回溯到的赋值目标字段名
//   statement: string,             // 该语句全文（空白折叠为单空格）
//   translation: string | null,    // 语句内 .translation("...") 的字面量
//   comments: string[],            // 语句内每个 .comment(...) 的文本（相邻字符串字面量拼接后）
//   index: number                  // 调用点在 src 中的偏移
// }
```

- [ ] **步骤 1：编写失败的测试**

先写 fixture `tools/test/fixtures/java/SampleConfig.java`，必须包含这 6 种形态（值照抄，不要改）：链式 `builder.comment("…").translation("config.jdte.jdte.sample.alpha").defineInRange("alpha", 1_000, 1, Integer.MAX_VALUE);`；普通 `builder.define("flag", true);`；列表 `builder.comment("…").translation("config.jdte.jdte.sample.list").defineListAllowEmpty("list", List.of());`；无 translation 的 `builder.defineInRange("orphan", 67_108_864L, 1L, Long.MAX_VALUE);`；符号常量 `builder.defineInRange("scaled", MAX_MULT, 1, 512);` 且文件内含 `private static final int MAX_MULT = 64;`；助手方法 `private static ModConfigSpec.IntValue intValue(ModConfigSpec.Builder builder, String name, int def) { return builder.translation("config.jdte.jdte.sample." + name).defineInRange(name, def, 1, Integer.MAX_VALUE); }` 与两处调用 `a = intValue(builder, "helperA", 46_080);`、`b = intValue(builder, "helperB", 4_608_000);`。

```js
// tools/test/java-scan.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readCallArgs, splitArgs, statementBounds, collectConstants, parseLiteral, findDefines } from '../lib/java-scan.mjs';

const src = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'java', 'SampleConfig.java'), 'utf8');

test('splitArgs 按顶层逗号切分且忽略字符串内逗号与嵌套括号', () => {
  assert.deepEqual(splitArgs('"a,b", List.of("x", "y"), 1'), ['"a,b"', 'List.of("x", "y")', '1']);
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
  assert.equal(alpha.field, 'alpha');
  assert.equal(alpha.translation, 'config.jdte.jdte.sample.alpha');
  assert.equal(alpha.comments.length, 1);
  assert.equal(sites[3].translation, null);   // orphan 无 translation
  assert.equal(sites[3].field, 'orphan');
});

test('findDefines 把助手方法体内的非字面量键标记为 keyIsLiteral=false', () => {
  const helper = findDefines(src).find(s => !s.keyIsLiteral);
  assert.equal(helper.key, null);
  assert.equal(helper.kind, 'defineInRange');
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/java-scan.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/java-scan.mjs'`

- [ ] **步骤 3：实现 `tools/lib/java-scan.mjs`**

要点（签名与测试已钉死，算法自定）：字符串字面量与转义要正确处理；`readCallArgs` 用深度计数找到配对右括号；`statementBounds` 向前回溯到最近的 `;` 或 `{`，向后到最近的 `;`；`field` 从语句起点到调用点之间取最后一个 `标识符 =`；`comments` 用 `readCallArgs` 读取每个 `.comment(` 的参数并把相邻字符串字面量（`"a" + "b"`）拼成一段；`parseLiteral` 的 `Integer.MAX_VALUE` 返回数字 `2147483647`；`Long.MAX_VALUE` 返回**字符串** `'9223372036854775807'`（超出 `Number.MAX_SAFE_INTEGER`，用数字会丢精度）。任务 7 的 `min` / `max` 字段类型因此是 `number | string | null`。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/java-scan.test.mjs`
预期：PASS（7 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/java-scan.mjs tools/test/java-scan.test.mjs tools/test/fixtures/java/SampleConfig.java
git commit -m "feat: Java 配置语句扫描器"
```

---

### 任务 3：lang 读取与配置键分类

**文件：**
- 创建：`tools/lib/lang.mjs`
- 创建：`tools/test/fixtures/lang/zh_cn.json`、`tools/test/fixtures/lang/en_us.json`
- 测试：`tools/test/lang.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/lang.mjs
export function readLang(sourceRoot: string, locale?: string): Record<string, string>   // 默认 'zh_cn'
export function entryNames(lang: Record<string, string>, excludeKeys: string[]):
  { entries: Record<string, string>; excluded: string[] }   // block.jdte.* 与 item.jdte.*，排除 excludeKeys
export function classifyConfigKeys(lang: Record<string, string>):
  {
    titles: Record<string, string>,                                  // 4 段键 config.jdte.jdte.<section>
    options: Record<string, { name: string; desc: string | null; tooltip: string | null }>  // 键为 "<section>.<key>"
  }
```

- [ ] **步骤 1：编写失败的测试**

fixture `zh_cn.json` 至少包含：`block.jdte.sample_machine`、`item.jdte.sample_item`、`item.jdte.guide.tooltip`、`item.jdte.patchouli_guide.name`、`item.jdte.patchouli_guide.landing`、`config.jdte.jdte.sample`（节标题）、`config.jdte.jdte.sample.alpha`、`config.jdte.jdte.sample.alpha.desc`、`config.jdte.jdte.sample.alpha.tooltip`、`config.jdte.jdte.sample.beta`（无 desc）、`config.jdte.jdte.other`、`config.jade.plugin_jdte.sample`（应被忽略）。

```js
// tools/test/lang.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readLang, entryNames, classifyConfigKeys } from '../lib/lang.mjs';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'lang');

test('readLang 读取指定语言文件', () => {
  const lang = readLang(dir, 'zh_cn');
  assert.equal(lang['block.jdte.sample_machine'], '示例机器');
  assert.equal(readLang(dir, 'en_us')['block.jdte.sample_machine'], 'Sample Machine');
});

test('entryNames 收集条目并排除非条目键', () => {
  const { entries, excluded } = entryNames(readLang(dir, 'zh_cn'), [
    'item.jdte.guide.tooltip', 'item.jdte.patchouli_guide.name', 'item.jdte.patchouli_guide.landing',
  ]);
  assert.deepEqual(Object.keys(entries).sort(), ['sample_item', 'sample_machine']);
  assert.equal(excluded.length, 3);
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
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/lang.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/lang.mjs'`

- [ ] **步骤 3：实现 `tools/lib/lang.mjs`**

读文件用共享 `readJson`（见全局约束的 BOM 规则）。`classifyConfigKeys` 规则：只处理 `config.jdte.jdte.` 前缀；按 `.` 分段——4 段为节标题、5 段为选项名、6 段且第 6 段为 `desc` 或 `tooltip` 时归入对应选项；其它前缀（如 `config.jade.*`）一律忽略。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/lang.test.mjs`
预期：PASS（3 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/lang.mjs tools/test/lang.test.mjs tools/test/fixtures/lang
git commit -m "feat: lang 读取与配置键分类"
```

---

### 任务 4：稳定写盘、版本元数据与提取入口骨架

**文件：**
- 创建：`tools/lib/write.mjs`、`tools/lib/meta.mjs`、`tools/extract.mjs`
- 创建：`tools/test/fixtures/meta/gradle.properties`、`tools/test/fixtures/meta/neoforge.mods.toml`
- 测试：`tools/test/write.test.mjs`、`tools/test/meta.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/write.mjs
export function stableStringify(value: unknown): string          // 键字典序、2 空格缩进、末尾换行
export function writeJson(filePath: string, value: unknown): void
export function writeYaml(filePath: string, value: unknown): void   // 用 yaml.stringify，键顺序保持传入顺序
export function clearGenerated(dir: string): void                   // 校验路径以 content/generated 结尾后清空

// tools/lib/meta.mjs
export function readMeta(sourceRoot: string): {
  modId: string; modVersion: string; minecraftVersion: string;
  neoVersionRange: string; jdtModVersion: string; aeAddonModId: string;
}
```

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/write.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { stableStringify, writeJson, clearGenerated } from '../lib/write.mjs';

test('stableStringify 对键排序且末尾带换行', () => {
  assert.equal(stableStringify({ b: 1, a: { d: 2, c: 3 } }), '{\n  "a": {\n    "c": 3,\n    "d": 2\n  },\n  "b": 1\n}\n');
});

test('writeJson 两次写入不同插入顺序得到相同字节', () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'w-')), 'a.json');
  writeJson(f, { b: 1, a: 2 });
  const first = fs.readFileSync(f);
  writeJson(f, { a: 2, b: 1 });
  assert.deepEqual(fs.readFileSync(f), first);
});

test('clearGenerated 拒绝非 generated 路径', () => {
  assert.throws(() => clearGenerated(path.join(os.tmpdir(), 'other')), /generated/);
});
```

```js
// tools/test/meta.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readMeta } from '../lib/meta.mjs';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'meta');

test('readMeta 从 gradle.properties 与 mods.toml 取版本与依赖', () => {
  assert.deepEqual(readMeta(dir), {
    modId: 'jdte',
    modVersion: '0.6.5.9',
    minecraftVersion: '1.21.1',
    neoVersionRange: '[21.1.216,)',
    jdtModVersion: '1.5.7',
    aeAddonModId: 'jdte_ae',
  });
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/write.test.mjs tools/test/meta.test.mjs`
预期：FAIL，两个文件都报 `Cannot find module`

- [ ] **步骤 3：实现三个文件**

`tools/lib/meta.mjs`：`gradle.properties` 用行解析（`key=value`，忽略注释与空行）取 `mod_version` / `minecraft_version` / `neo_version_range` / `jdt_mod_version` / `ae_addon_mod_id`；`modId` 从 `neoforge.mods.toml` 的 `modId` 字段读。fixture 的 `neoforge.mods.toml` 只需含 `modId="jdte"`。

`tools/extract.mjs` 本任务先落地骨架：解析 `--check` / 无参数两种模式；无参数时 `requireSource()` → 依次调用已实现的提取步骤（当前只有 names + meta）→ 写 `content/generated/names.json` 与 `meta.json`；`--check` 只打印统计不写盘。后续任务在此文件上追加步骤，**不重写已有调用**。

`content/generated/names.json` 结构：`{ "locale": "zh_cn", "entries": { "<id>": "<中文名>" }, "excluded": ["<langKey>", ...] }`；`excluded` 取自 `content/site.yaml` 的 `lang.excludeEntryKeys`（本任务在 site.yaml 追加该段，值为规格 §2.1 的 3 个键）。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/*.test.mjs`
预期：PASS（任务 1–4 全部测试绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/write.mjs tools/lib/meta.mjs tools/extract.mjs tools/test/write.test.mjs tools/test/meta.test.mjs tools/test/fixtures/meta content/site.yaml
git commit -m "feat: 稳定写盘、版本元数据与提取入口骨架"
```

---

### 任务 5：图标映射提取

**文件：**
- 创建：`tools/lib/png.mjs`、`tools/lib/models.mjs`
- 创建：`tools/test/fixtures/assets/`（最小模型与贴图集，见步骤 1）
- 修改：`content/site.yaml`（追加 `icons.overrides` 与 `icons.sources` 两段，内容见步骤 3）
- 测试：`tools/test/models.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/png.mjs
export function readPngSize(buffer: Buffer): { width: number; height: number }   // 只读 IHDR，非法 PNG 抛错

// tools/lib/models.mjs
export function resolveIcon(sourceRoot: string, id: string, kind: 'block' | 'item', overrides: Record<string, string | string[]>): IconSpec
// IconSpec = {
//   id: string; kind: 'block' | 'item';
//   shape: 'item' | 'cube' | 'cube_column' | 'orientable' | 'noncube';
//   layers: Array<{ texture: string; strip: boolean; frame: [number, number] | null }>;  // texture 为相对源码根的 POSIX 路径
//   borrowed: boolean;                       // 贴图不在 jdte 命名空间
//   unresolved: string | null                // 无法解析时的原因；成功为 null
// }
```

- [ ] **步骤 1：编写失败的测试**

fixture 目录 `tools/test/fixtures/assets/` 需要：`models/item/sample_item.json`（parent `minecraft:item/generated`，`textures.layer0 = "jdte:item/sample_item"`）；`models/item/sample_column.json`（parent `jdte:block/sample_column`）；`models/block/sample_column.json`（parent `minecraft:block/cube_column`，`textures.end`/`side` 指向两张贴图）；`models/block/sample_orientable.json`（parent `minecraft:block/orientable`，`textures.top`/`front`/`side`）；`models/block/sample_noncube.json`（含 `elements` 与 `textures.front`）；`models/item/sample_borrowed.json`（parent `justdirethings:item/eclipsealloy_paxel`）；贴图用脚本生成的最小合法 PNG（16×16、16×160 两种尺寸，用 `zlib` 手写 IHDR/IDAT/IEND 即可，或用 Python Pillow 一次性生成后提交）。

```js
// tools/test/models.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readPngSize } from '../lib/png.mjs';
import { resolveIcon } from '../lib/models.mjs';
import fs from 'node:fs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'assets');

test('readPngSize 读取 IHDR 尺寸', () => {
  const buf = fs.readFileSync(path.join(root, 'textures', 'item', 'sample_item.png'));
  assert.deepEqual(readPngSize(buf), { width: 16, height: 16 });
});

test('item/generated 取 layer0 且非条带', () => {
  const spec = resolveIcon(root, 'sample_item', 'item', {});
  assert.equal(spec.shape, 'item');
  assert.equal(spec.layers.length, 1);
  assert.equal(spec.layers[0].texture, 'assets/jdte/textures/item/sample_item.png');
  assert.equal(spec.layers[0].strip, false);
  assert.equal(spec.borrowed, false);
});

test('cube_column 取 end + side', () => {
  const spec = resolveIcon(root, 'sample_column', 'item', {});
  assert.equal(spec.shape, 'cube_column');
  assert.deepEqual(spec.layers.map(l => l.texture), [
    'assets/jdte/textures/block/sample_column_end.png',
    'assets/jdte/textures/block/sample_column_side.png',
  ]);
});

test('orientable 取 top + front + side', () => {
  const spec = resolveIcon(root, 'sample_orientable', 'block', {});
  assert.equal(spec.shape, 'orientable');
  assert.deepEqual(spec.layers.map(l => l.texture), [
    'assets/jdte/textures/block/sample_orientable_top.png',
    'assets/jdte/textures/block/sample_orientable_front.png',
    'assets/jdte/textures/block/sample_orientable_side.png',
  ]);
});

test('含 elements 的方块模型判为 noncube 且只取 front', () => {
  const spec = resolveIcon(root, 'sample_noncube', 'block', {});
  assert.equal(spec.shape, 'noncube');
  assert.equal(spec.layers.length, 1);
  assert.equal(spec.layers[0].texture, 'assets/jdte/textures/block/sample_noncube_front.png');
});

test('条带贴图标记 strip 与首帧尺寸', () => {
  const spec = resolveIcon(root, 'sample_strip', 'item', {});
  assert.equal(spec.layers[0].strip, true);
  assert.deepEqual(spec.layers[0].frame, [16, 16]);
});

test('overrides 优先于模型解析并标记 borrowed', () => {
  const spec = resolveIcon(root, 'sample_borrowed', 'item', { sample_borrowed: 'justdirethings:item/eclipsealloy_paxel' });
  assert.equal(spec.borrowed, true);
  assert.equal(spec.layers[0].texture, 'assets/justdirethings/textures/item/eclipsealloy_paxel.png');
});

test('无法解析时给出 unresolved 原因而不是抛错', () => {
  const spec = resolveIcon(root, 'does_not_exist', 'item', {});
  assert.notEqual(spec.unresolved, null);
  assert.deepEqual(spec.layers, []);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/models.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/models.mjs'`

- [ ] **步骤 3：实现 `tools/lib/png.mjs` 与 `tools/lib/models.mjs`**

规则（规格 §4.5 / §6.3）：
1. `overrides` 命中时直接按 `命名空间:路径` 解析为 `assets/<命名空间>/textures/<路径>.png`，`borrowed` = 命名空间 ≠ `jdte`；`overrides` 值为数组时按顺序产出多层。`overrides` 由调用方从 `content/site.yaml` 的 `icons.overrides` 读入，本任务在该文件追加（键为条目 id，值为 `命名空间:路径` 或其数组）：

```yaml
icons:
  overrides:
    looting_upgrade: justdirethings:item/abilityupgrades/potionarrow
    sharpness_upgrade: justdirethings:item/abilityupgrades/negatefalldamage
    time_multitool: justdirethings:item/eclipsealloy_paxel
    crafting_pattern: minecraft:item/paper
    thunderstorm_upgrade:
      - jdte:item/overclock_upgrade
      - minecraft:block/lightning_rod
  sources:
    justdirethings: D:\mc-mod\JustDireThings-1.21.1\JustDireThings-1.21.1\src\main\resources\assets\justdirethings
    minecraftJarGlob: D:\mc-mod\JDTE\build\moddev\artifacts\*client-extra*.jar
```

`icons.sources` 只声明**借用命名空间**的贴图根目录；`jdte` 自身由 `resolveSource()` 推导，不写进配置。
2. 否则用共享 `readJson` 读 `assets/jdte/models/item/<id>.json`（`kind==='block'` 时读 `models/block/<id>.json`；JSON 读取同样走 BOM 剥离）；沿 `parent` 链向上解析（父模型在 `assets/jdte/models/` 或原版 jar 里时，父链只用于判定形状，原版父模型按名称内置判定：`minecraft:block/cube_column` / `minecraft:block/orientable` / `minecraft:block/cube_all` / `minecraft:block/cube_bottom_top` / `minecraft:item/generated`）。
3. 形状判定：`item/generated` → `item`（取 `textures.layer0`，数组则多层）；`cube_column` → `end` + `side`；`orientable` → `top` + `front` + `side`；模型自带 `elements` → `noncube`（取 `textures.front`，缺则取第一个贴图）；其余含 `top` + `side` 的立方体 → `cube`（取 `top` + `side`）。
4. 每张贴图用 `readPngSize` 量尺寸：`height > width` 时 `strip = true`、`frame = [width, width]`，否则 `strip = false`、`frame = null`。**判断必须是动态的**，不得读规格 §2.6 的清单或写死计数。
5. 贴图文件缺失或模型不存在时返回 `unresolved` 原因字符串，`layers` 为空数组，不抛错。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/models.test.mjs`
预期：PASS（8 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/png.mjs tools/lib/models.mjs tools/test/models.test.mjs tools/test/fixtures/assets
git commit -m "feat: 图标映射与动画条检测"
```

---

### 任务 6：配方提取

**文件：**
- 创建：`tools/lib/recipes.mjs`
- 创建：`tools/test/fixtures/recipes/`
- 测试：`tools/test/recipes.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/recipes.mjs
export function readRecipes(sourceRoot: string, entryIds: Set<string>): {
  byEntry: Record<string, Recipe[]>;        // 键为条目 id
  machine: Array<{ id: string; type: string; file: string }>;   // 无 result 的机器配方
  unassigned: Array<{ id: string; type: string; result: string }>;  // result 不是 JDTE 条目
}
// Recipe = {
//   id: string; type: string; kind: 'shaped' | 'shapeless' | 'smithing' | 'custom';
//   pattern?: string[]; key?: Record<string, Array<{ item?: string; tag?: string }>>;
//   ingredients?: Array<{ item?: string; tag?: string }>;
//   template?: { item?: string; tag?: string }; base?: { item?: string; tag?: string }; addition?: { item?: string; tag?: string };
//   result: { id: string; count: number };
// }
```

- [ ] **步骤 1：编写失败的测试**

fixture `tools/test/fixtures/recipes/` 放 6 个 JSON（**`sample_bom.json` 必须以 UTF-8 BOM `EF BB BF` 开头**，内容为 `minecraft:crafting_shapeless`，`result.id = "jdte:sample_item"`）：`sample_shaped.json`（`minecraft:crafting_shaped`，`result: { id: "jdte:sample_item", count: 2 }`，`key` 同时含 `{"item": "minecraft:iron_ingot"}` 与 `{"tag": "c:crops"}`）；`sample_shapeless.json`（`minecraft:crafting_shapeless`，`ingredients` 含一个 tag、`result.id = "jdte:sample_machine"`）；`sample_smithing.json`（`minecraft:smithing_transform`，含 `template`/`base`/`addition`，`result.id = "jdte:sample_item"`）；`sample_custom.json`（`jdte:entity_acceleration_smithing`，`result` 为**纯字符串** `"jdte:sample_machine"`）；`sample_machine.json`（`type: "jdte:life_synthesis"`，**无 `result`**）。

```js
// tools/test/recipes.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readRecipes } from '../lib/recipes.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures');
const ids = new Set(['sample_item', 'sample_machine']);

test('shaped 配方按 result.id 归属并保留 item 与 tag', () => {
  const r = readRecipes(root, ids);
  const shaped = r.byEntry.sample_item.find(x => x.kind === 'shaped');
  assert.equal(shaped.type, 'minecraft:crafting_shaped');
  assert.deepEqual(shaped.result, { id: 'jdte:sample_item', count: 2 });
  assert.ok(Object.values(shaped.key).flat().some(v => v.tag === 'c:crops'));
  assert.ok(Object.values(shaped.key).flat().some(v => v.item === 'minecraft:iron_ingot'));
});

test('shapeless 与 smithing 归属正确', () => {
  const r = readRecipes(root, ids);
  assert.equal(r.byEntry.sample_machine.filter(x => x.kind === 'shapeless').length, 1);
  const smith = r.byEntry.sample_item.find(x => x.kind === 'smithing');
  assert.equal(smith.type, 'minecraft:smithing_transform');
  assert.ok(smith.template && smith.base && smith.addition);
});

test('纯字符串 result 归一化为 { id, count: 1 } 且自定义类型记为 custom', () => {
  const r = readRecipes(root, ids);
  const custom = r.byEntry.sample_machine.find(x => x.kind === 'custom');
  assert.deepEqual(custom.result, { id: 'jdte:sample_machine', count: 1 });
});

test('无 result 的机器配方进入 machine 列表', () => {
  const r = readRecipes(root, ids);
  assert.deepEqual(r.machine.map(m => m.type), ['jdte:life_synthesis']);
  assert.equal(r.unassigned.length, 0);
});

test('带 UTF-8 BOM 的配方文件照常解析', () => {
  const r = readRecipes(root, ids);
  const bom = r.byEntry.sample_item.find(x => x.id.endsWith('sample_bom'));
  assert.ok(bom, 'BOM 文件应被解析而不是抛 SyntaxError');
  assert.equal(bom.kind, 'shapeless');
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/recipes.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/recipes.mjs'`

- [ ] **步骤 3：实现 `tools/lib/recipes.mjs`**

规则：**所有 JSON 读取统一走 `readJson(file)` = `JSON.parse(fs.readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))`**（真实配方文件带 UTF-8 BOM，不剥离会抛 `SyntaxError: Unexpected token '\uFEFF'`；`lang/*.json` 与指南 `.md` 无 BOM，剥离对它们无害）；遍历 `<sourceRoot>/src/main/resources/data/jdte/recipe/*.json`（递归）；`kind` 判定：`crafting_shaped` → `shaped`、`crafting_shapeless` → `shapeless`、`smithing_transform` 与 `jdte:*_smithing` → `smithing`、其它 → `custom`；`result` 为对象取 `{ id, count }`（`count` 缺省 1），为字符串取 `{ id, count: 1 }`，缺失则进 `machine`；归属键 = `result.id` 去掉 `jdte:` 前缀后若在 `entryIds` 内则进 `byEntry`，否则进 `unassigned`；tag 材料原样保留 `{ tag }`，不解析成物品。输出按 `id` 升序、每个条目的配方数组按 `id` 升序。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/recipes.test.mjs`
预期：PASS（5 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/recipes.mjs tools/test/recipes.test.mjs tools/test/fixtures/recipes
git commit -m "feat: 配方提取"
```

---

### 任务 7：配置提取（本计划最重的一项）

**文件：**
- 创建：`tools/lib/config.mjs`、`content/config-overrides.yaml`（本任务只写空骨架 `{}` 与注释，内容由内容计划补写）
- 创建：`tools/test/fixtures/config/`（`JDTEConfig.java` + 5 个配置类 + `lang/zh_cn.json` + `overrides.yaml`，确切构成见步骤 1）
- 测试：`tools/test/config.test.mjs`
- 修改：`content/site.yaml`（追加 `config.langSectionMap` 段）

**接口（供后续任务使用）：**
```js
// tools/lib/config.mjs
export function extractConfig(sourceRoot: string, lang: Record<string, string>, overrides: object, langSectionMap: Record<string, string>): ConfigSnapshot
// ConfigSnapshot = {
//   files: Array<{ id: 'common' | 'client' | 'server'; path: string; scope: string; rootSection: 'jdte'; titleKey: string }>,
//   sections: Array<Section>,
//   staleLangKeys: string[],          // "<langSection>.<key>"，lang 有而代码无 define
//   stats: { sections: number; options: number; missingName: number; noDesc: number }
// }
// Section = {
//   id: string;                       // "<file>/<name>"，如 "common/timeAccelerator"
//   file: 'common' | 'client' | 'server'; name: string; tomlPath: string;   // tomlPath 形如 "jdte.timeAccelerator"
//   className: string; title: string | null; titleKey: string; titleSource: 'lang' | 'override' | 'missing';
//   langSection: string;              // 名称取自 lang 的节名（可能与 name 不同）
//   options: Option[]
// }
// Option = {
//   key: string;                      // 配置文件键（define 第一个参数）
//   field: string | null;             // Java 字段名
//   langKey: string | null;           // 语句里的 .translation() 字面量
//   name: string | null; desc: string | null; tooltip: string | null; commentEn: string[];
//   type: 'int' | 'double' | 'boolean' | 'list';
//   default: number | boolean | [] | string;   // 列表默认值用字符串保存原始表达式
//   min: number | string | null; max: number | string | null;   // Long.MAX_VALUE 为字符串
//   nameSource: 'lang' | 'lang-by-key' | 'override' | 'missing';
//   descSource: 'lang' | 'override' | 'none'
// }
```

- [ ] **步骤 1：编写失败的测试**

fixture 必须复现真实源码的 7 个坑：`common` / `server` / `local` 三个 `push("jdte")` 根节；`common/timeAccelerator` 与 `server/timeAccelerator` 与 `local/timeAccelerator` 三者并存；一个「配置文件键 ≠ lang 键尾段」的选项（如 `defineInRange("shortKey", 5, 1, 10).translation("config.jdte.jdte.sample.longKey")`）；一个无 `.translation()` 但 lang 里有 `config.jdte.jdte.sample.byKey` 的选项；一个 lang 有键但代码无 define 的残留键；一个由助手方法创建的选项；一个范围上界为 `Long.MAX_VALUE` 的选项（`defineInRange("bigMax", 1L, 1L, Long.MAX_VALUE)`）。`overrides.yaml` 覆盖其中一个 `missing` 选项的名字与说明。

fixture 确切构成（测试断言依赖这些值，不得增删）：
- `JDTEConfig.java`：`class Common` 构造器 `builder.comment("JDT Extras Settings").translation("config.jdte.jdte").push("jdte")` 后依次 `new SampleConfig(builder)`、`new TimeAcceleratorConfig(builder)`、`new SolarLikeConfig(builder)`；`class Local` 构造器 `push("jdte")` + `.translation("config.jdte.jdte.local")` 后 `new TimeAcceleratorLocalConfig(builder)`；`class Server` 构造器 `push("jdte")` + `.translation("config.jdte.jdte.server")` 后 `new TimeAcceleratorServerConfig(builder)`。
- `SampleConfig`（节 `sample`）：`shortKey`（配置文件键与 lang 键尾段不同）、`byKey`（无 `.translation()`）、`noLang`（lang 也没有，靠 overrides 补）、`bigMax`（`Long.MAX_VALUE` 上界）。
- `TimeAcceleratorConfig`（节 `timeAccelerator`）：1 个选项，lang 键 `config.jdte.jdte.timeAccelerator.alpha`。
- `SolarLikeConfig`（节 `solar`）：私有助手 `intValue(builder, name, def)` 与调用 `concentratedGeneration = intValue(builder, "concentratedGeneration", 46_080)`。
- `TimeAcceleratorLocalConfig`（节 `timeAccelerator`）：1 个选项，lang 键 `config.jdte.jdte.localTimeAccelerator.beta`。
- `TimeAcceleratorServerConfig`（节 `timeAccelerator`）：**恰好 2 个**选项，lang 键 `config.jdte.jdte.serverTimeAccelerator.*`。
- `lang/zh_cn.json`：`config.jdte.jdte.sample`（节标题）、`sample.longKey`、`sample.longKey.desc`、`sample.byKey`、`sample.ghostKey`（残留键）、`config.jdte.jdte.solar`、`config.jdte.jdte.timeAccelerator` + `timeAccelerator.alpha`、`config.jdte.jdte.localTimeAccelerator` + `localTimeAccelerator.beta`、`config.jdte.jdte.serverTimeAccelerator` + 两个选项键。
- `overrides.yaml`：`common/sample.options.noLang.name` 与 `.desc`。

```js
// tools/test/config.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'yaml';
import { extractConfig } from '../lib/config.mjs';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'config');
const lang = JSON.parse(fs.readFileSync(path.join(dir, 'lang', 'zh_cn.json'), 'utf8'));
const overrides = yaml.parse(fs.readFileSync(path.join(dir, 'overrides.yaml'), 'utf8')) ?? {};
const map = { 'client/timeAccelerator': 'localTimeAccelerator', 'server/timeAccelerator': 'serverTimeAccelerator' };
const snap = extractConfig(dir, lang, overrides, map);

test('三个文件的根节都是 jdte 且路径正确', () => {
  assert.deepEqual(snap.files.map(f => f.id), ['common', 'client', 'server']);
  assert.ok(snap.files.every(f => f.rootSection === 'jdte'));
});

test('同名节按文件区分且各自独立', () => {
  const ids = snap.sections.map(s => s.id).filter(id => id.endsWith('/timeAccelerator'));
  assert.deepEqual(ids.sort(), ['client/timeAccelerator', 'common/timeAccelerator', 'server/timeAccelerator']);
  const server = snap.sections.find(s => s.id === 'server/timeAccelerator');
  assert.equal(server.tomlPath, 'jdte.timeAccelerator');
  assert.equal(server.langSection, 'serverTimeAccelerator');
  assert.equal(server.options.length, 2);
});

test('配置文件键与 lang 键尾段不同时两者都记录', () => {
  const opt = snap.sections.find(s => s.id === 'common/sample').options.find(o => o.key === 'shortKey');
  assert.equal(opt.langKey, 'config.jdte.jdte.sample.longKey');
  assert.equal(opt.name, '长键名');
  assert.equal(opt.nameSource, 'lang');
});

test('无 translation 时按 <langSection>.<key> 兜底取名', () => {
  const opt = snap.sections.find(s => s.id === 'common/sample').options.find(o => o.key === 'byKey');
  assert.equal(opt.langKey, null);
  assert.equal(opt.nameSource, 'lang-by-key');
  assert.equal(opt.name, '按键兜底');
});

test('overrides 补写缺失名称与说明', () => {
  const opt = snap.sections.find(s => s.id === 'common/sample').options.find(o => o.key === 'noLang');
  assert.equal(opt.nameSource, 'override');
  assert.equal(opt.name, '人工补写名');
  assert.equal(opt.descSource, 'override');
});

test('残留 lang 键进入 staleLangKeys 且不出现在任何节里', () => {
  assert.ok(snap.staleLangKeys.includes('sample.ghostKey'));
  assert.equal(snap.sections.flatMap(s => s.options).some(o => o.key === 'ghostKey'), false);
});

test('助手方法创建的选项拿到键、默认值与固定范围', () => {
  const opt = snap.sections.find(s => s.id === 'common/solar').options.find(o => o.key === 'concentratedGeneration');
  assert.equal(opt.default, 46080);
  assert.equal(opt.min, 1);
  assert.equal(opt.max, 2147483647);
  assert.equal(opt.type, 'int');
});

test('Long.MAX_VALUE 上界以字符串保存', () => {
  const opt = snap.sections.find(s => s.id === 'common/sample').options.find(o => o.key === 'bigMax');
  assert.equal(opt.max, '9223372036854775807');
  assert.equal(opt.min, 1);
});

test('统计字段与实际一致', () => {
  assert.equal(snap.stats.sections, snap.sections.length);
  assert.equal(snap.stats.options, snap.sections.reduce((n, s) => n + s.options.length, 0));
  assert.equal(snap.stats.missingName, snap.sections.flatMap(s => s.options).filter(o => o.nameSource === 'missing').length);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/config.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/config.mjs'`

- [ ] **步骤 3：实现 `tools/lib/config.mjs`**

实现要点（接口与断言已钉死）：
1. **文件与节归属**：解析 `<sourceRoot>/src/main/java/com/jdte/setup/JDTEConfig.java`，在 `class Common` / `class Server` / `class Local` 各自构造器里按出现顺序收集 `new XxxConfig(builder)`；`Common` → `common`（`config/jdte/jdte.toml`）、`Local` → `client`（`config/jdte/time-accelerator-local.toml`）、`Server` → `server`（`world/serverconfig/jdte/time-accelerator-server.toml`）；`scope` 分别写 `COMMON` / `CLIENT` / `SERVER`；`titleKey` 取根节 `.translation()`：COMMON = `config.jdte.jdte`、CLIENT = `config.jdte.jdte.local`、SERVER = `config.jdte.jdte.server`（三个类都 `push("jdte")`；根标题键只有 3 段，不参与节标题分类）。
2. **节**：对每个配置类读 `push("name")` 建立时间线，`findDefines` 的每个调用点用「该点之前最近的 push」定节；`id = <file>/<name>`、`tomlPath = jdte.<name>`；`langSection = langSectionMap[id] ?? name`。
3. **助手方法**：先识别 `private static ModConfigSpec.<T> <helper>(ModConfigSpec.Builder, String, <基本类型>)`，把其方法体内的 `define*` 调用排除在普通扫描之外（它们的 `keyIsLiteral` 为 false），再扫描 `<field> = <helper>(builder, "<key>", <default>)` 调用点，用助手体里的 `.translation("前缀" + name)` 与 `defineInRange(name, def, min, max)` 补齐 `langKey` / `min` / `max` / `type`。
4. **名称解析顺序**：语句有 `.translation()` 且该键在 lang 里 → `nameSource: 'lang'`；无 `.translation()` 但 `config.jdte.jdte.<langSection>.<key>` 在 lang 里 → `lang-by-key`；`overrides[<sectionId>].options[<key>].name` 存在 → `override`；否则 `missing`（`name: null`）。`desc`/`tooltip` 同理（`descSource` 只有 `lang` / `override` / `none`）。
5. **类型与默认值**：`define` 且默认值为布尔 → `boolean`；数值 → `int` 或 `double`（有小数点或 `D`/`F` 后缀）；`defineListAllowEmpty` → `list`，`default` 保存原始表达式字符串（如 `"List.of()"`）；`defineInRange` 必须给出 `min`/`max`，缺失时置 `null`。
6. **`commentEn`**：取语句里每个 `.comment()` 的文本，原样保留，**不参与名称/说明解析**。
7. **`staleLangKeys`**：`classifyConfigKeys(lang).options` 中所有 `<langSection>.<key>`，若既不是某选项的 `langKey` 尾段组合、也不是某选项的 `<langSection>.<key>` 兜底键，则计入。
8. **写盘由入口负责**：本模块只返回对象。
9. 本任务在 `content/site.yaml` 追加：

```yaml
config:
  langSectionMap:
    client/timeAccelerator: localTimeAccelerator
    client/timeMultitool: localTimeMultitool
    server/timeAccelerator: serverTimeAccelerator
```

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/config.test.mjs`
预期：PASS（9 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/config.mjs tools/test/config.test.mjs tools/test/fixtures/config content/config-overrides.yaml content/site.yaml
git commit -m "feat: 配置项提取与 lang 兜底解析"
```

---

### 任务 8：入口整合、真实源码不变量与快照提交

**文件：**
- 修改：`tools/extract.mjs`
- 创建：`tools/test/extract-snapshot.test.mjs`
- 创建：`content/generated/**`（由运行生成并提交）

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/extract-snapshot.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { resolveSource, generatedDir } from '../lib/paths.mjs';
import { extractAll } from '../extract.mjs';

const src = resolveSource();
const available = fs.existsSync(path.join(src, 'gradle.properties'));
const maybe = available ? test : test.skip;

maybe('真实源码：条目集合等于 lang 条目键', async () => {
  const snap = await extractAll(src);
  const lang = JSON.parse(fs.readFileSync(path.join(src, 'src/main/resources/assets/jdte/lang/zh_cn.json'), 'utf8'));
  const expected = Object.keys(lang).filter(k => /^(block|item)\.jdte\./.test(k)).length - snap.names.excluded.length;
  assert.equal(Object.keys(snap.names.entries).length, expected);
  assert.ok(Object.values(snap.names.entries).every(v => typeof v === 'string' && v.length > 0));
});

maybe('真实源码：配置结构不变量', async () => {
  const snap = await extractAll(src);
  const opts = snap.config.sections.flatMap(s => s.options);
  assert.ok(snap.config.sections.every(s => s.tomlPath.startsWith('jdte.')));
  assert.equal(new Set(snap.config.sections.map(s => s.id)).size, snap.config.sections.length);
  assert.deepEqual(
    snap.config.sections.map(s => s.id).filter(id => id.endsWith('/timeAccelerator')).sort(),
    ['client/timeAccelerator', 'common/timeAccelerator', 'server/timeAccelerator'],
  );
  assert.ok(opts.every(o => o.key && o.type && o.nameSource));
  const missing = snap.config.sections.flatMap(s => s.options.filter(o => o.nameSource === 'missing').map(() => s.id));
  const allowed = new Set(['common/entityAccelerator', 'common/mineralExtractor', 'common/timeAccelerator']);
  assert.ok(missing.every(id => allowed.has(id)), '缺名选项只允许出现在已知缺翻译的三个节（内容计划补写 overrides）');
  assert.ok(snap.config.staleLangKeys.every(k => !opts.some(o => k.endsWith('.' + o.key))));
});

maybe('真实源码：图标全部解析且条带贴图被标记', async () => {
  const snap = await extractAll(src);
  const ids = Object.keys(snap.names.entries);
  const unresolved = ids.filter(id => snap.icons[id]?.unresolved);
  assert.deepEqual(unresolved, []);
  const strips = ids.filter(id => snap.icons[id].layers.some(l => l.strip));
  assert.ok(strips.length > 0, '源码中存在动画条贴图，必须被标记');
  for (const id of ids) for (const l of snap.icons[id].layers) if (l.strip) assert.equal(l.frame[0], l.frame[1]);
});

maybe('真实源码：配方归属完整', async () => {
  const snap = await extractAll(src);
  const ids = new Set(Object.keys(snap.names.entries));
  assert.ok(Object.keys(snap.recipes.byEntry).every(id => ids.has(id)));
  assert.ok(snap.recipes.machine.length > 0);
});

maybe('幂等：两次提取产物字节一致', async () => {
  const a = await extractAll(src);
  const b = await extractAll(src);
  assert.equal(JSON.stringify(a), JSON.stringify(b));
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/extract-snapshot.test.mjs`
预期：FAIL，报错 `extractAll is not a function`（或 `does not provide an export named 'extractAll'`）

- [ ] **步骤 3：在 `tools/extract.mjs` 实现 `extractAll(sourceRoot)` 并接好写盘**

```js
export async function extractAll(sourceRoot: string): Promise<{
  names: { locale: string; entries: Record<string, string>; excluded: string[] };
  icons: Record<string, IconSpec>;
  recipes: { byEntry: Record<string, Recipe[]>; machine: unknown[]; unassigned: unknown[] };
  config: ConfigSnapshot;
  meta: ReturnType<typeof readMeta>;
}>
```

写盘：`names.json`、`icons.json`、`recipes.json`、`meta.json`、`config-index.json`（`files` + `sections` 概要 + `staleLangKeys` + `stats`）、`icon-sources.json` 以及 `config/<file>/<section>.yaml`（每节一个文件，内容为该节 `Section` 对象）。写盘前 `clearGenerated(generatedDir())`。

`icon-sources.json` 结构：`{ "jdte": "<绝对路径>", "justdirethings": "<绝对路径或 null>", "minecraftJar": "<绝对路径或 null>", "missing": ["<键名>", ...] }`。解析规则：`jdte` = `<resolveSource()>/src/main/resources/assets/jdte`；`justdirethings` 取 `icons.sources.justdirethings`（路径不存在时置 `null` 并记入 `missing`）；`minecraftJar` 把 `icons.sources.minecraftJarGlob` 展开后取**修改时间最新**的一个（展开为空时置 `null` 并记入 `missing`）。图标脚本（计划 2）只读这个 JSON，不解析 YAML。`--check` 模式只打印 `stats` 与 `missing` 列表，不写盘。

`extractAll` 从 `content/site.yaml` 读三段配置：`lang.excludeEntryKeys`（条目键排除）、`icons.overrides`（借用贴图）、`config.langSectionMap`（节名 → lang 节名）；三段缺任一段时抛错并指出缺失的键名。

- [ ] **步骤 4：运行真实提取并验证通过**

运行：`node tools/extract.mjs --check`，然后 `node --test tools/test/*.test.mjs`
预期：`--check` 退出码 0，打印的 `missingName` 条目只出现在 `common/entityAccelerator`、`common/mineralExtractor`、`common/timeAccelerator` 三节（内容计划补写 `content/config-overrides.yaml` 后重跑 `node tools/extract.mjs`，该数字应降为 0）；全部测试 PASS

- [ ] **步骤 5：生成并提交快照**

```bash
node tools/extract.mjs
git add content/generated content/site.yaml tools/extract.mjs tools/test/extract-snapshot.test.mjs
git commit -m "feat: 提取器整合与数据快照"
```

- [ ] **步骤 6：确认快照可复现**

运行：`node tools/extract.mjs && git status --porcelain content/generated`
预期：无输出（重跑不产生差异）
