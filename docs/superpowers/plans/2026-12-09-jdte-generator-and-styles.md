# JDTE 文档站：生成器、样式与校验 实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 subagent-driven-development（推荐）或 executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 实现 `tools/build.mjs`（内容 + 快照 → 纯静态 HTML）、`css/site.css`、`js/site.js`、`tools/validate.mjs`、`tools/serve.mjs`，并用 fixture 内容做端到端构建验证。

**架构：** `content/`（`site.yaml` + `entries.yaml` + `pages/**.md` + `releases/*.md` + `generated/` 快照）与 `assets/icons/`（计划 2 产物）是输入；`tools/build.mjs` 读取后经 `tools/lib/content.mjs`（内容契约与版本排序）→ `tools/lib/nav.mjs`（分类、详情页序列、面包屑、上下页、搜索索引）→ `tools/lib/templates.mjs`（HTML 片段与外壳）→ `tools/lib/marked-ext.mjs`（Markdown 渲染）产出 HTML。`css/site.css` 与 `js/site.js` 是**手写源文件**，不由生成器产出、也不被生成器删除。

**技术栈：** Node 24（内置 `node:test` / `node:assert/strict`）、`marked@18.4.1`、`yaml@2.9.1`（计划 1 已在 `package.json` 锁定精确版本）。前端零依赖、零构建。

**规格：** `docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md` §3（信息架构与跨分类共享页）、§4（视觉）、§5.3（内容契约）、§6（校验）、§9.2（深路径 404）、§10.1（本地验收）。执行者必须同时读这份规格。

## 全局约束

- 所有本地产出路径一律带 `basePath` 前缀（来自 `site.yaml`），**禁止**写 `./` 或相对根的裸路径；只有 `#锚点`、`mailto:`、`http(s)://` 例外。
- 生成器只写 HTML、`search-index.json`、`404.html`；**不生成、不删除** `css/`、`js/`、`assets/`、`content/`、`tools/`。
- 渲染配置表时：`staleLangKeys` 中的键永不出现；`commentEn` 永不渲染；`nameSource: 'missing'` 的名称渲染为构建告警并由 `validate.mjs` 判为错误。
- 不引入任何外部资源（字体、CDN、统计脚本）。
- 不使用图标字体或 SVG 图标库；图标一律是 `assets/icons/<id>.png`，且 `<img>` 必须同时写 `width` / `height`。
- `Long.MAX_VALUE` 一类字符串范围值原样输出，不转数字。
- 计划 4 才写真实内容与删除旧站点文件；本计划**不得**改动仓库根的 `index.html`、`docs.html`、`machines/`、旧 `css/*.css`、旧 `js/*.js`。
- 条目**必须有锚点可达**：有 `page` 的条目锚点由详情页 `entryHeader` 提供；没有 `page` 的条目（3 个玩偶、`life_fluid_block`）锚点由**分类页卡片**提供，`search-index.json` 的 `page` 相应写 `<分类页>#<id>`。
- `hidden: true` 的条目默认不可见但**必须**在同页提供 `data-toggle-show-when` 开关；`hidden` 只影响可见性，不影响搜索索引与分类聚合。
- 金色（`--color-gold*`）只允许出现在 `.badge-tier` 一类徽章规则里，不得用于正文、边框或强调色。

## 内容契约（计划 4 按此撰写内容）

```yaml
# content/site.yaml
basePath: /jdte-docs/
source:
  root: D:\mc-mod\JDTE
version: 0.6.5.9
lang:
  excludeEntryKeys: [...]
icons:
  overrides: {...}
  sources: {...}
config:
  langSectionMap: {...}
nav:                                  # 顶部导航，顺序即侧边栏分组顺序
  - { id: home, label: 首页, href: index.html }
  - { id: docs, label: 文档, href: docs.html }
  - { id: upgrades, label: 升级, href: upgrades.html }
  - { id: time, label: 时间, href: time.html }
  - { id: machines, label: 机器, href: machines.html }
  - { id: extended, label: 扩展, href: extended.html }
  - { id: logistics, label: 物流, href: logistics.html }
  - { id: items, label: 物品, href: items.html }
  - { id: config, label: 配置, href: config.html }
  - { id: changelog, label: 更新日志, href: changelog.html }
categories:                           # 分类页（layout: category 的页面）
  - { id: upgrades, name: 升级, page: upgrades.html }
  - { id: time, name: 时间, page: time.html }
  - { id: machines, name: 机器, page: machines.html }
  - { id: extended, name: 扩展, page: extended.html }
  - { id: logistics, name: 物流, page: logistics.html }
  - { id: items, name: 物品, page: items.html }
```

```yaml
# content/entries.yaml（数组，顺序即分类内条目顺序）
- id: bio_crusher            # 必须存在于 content/generated/names.json
  kind: block                # block | item
  category: machines         # 必须是 categories 里的 id
  page: machines/bio_crusher.html   # 详情页路径；条目只出现在分类页时可省略
  summary: 一句话说明
  tags: [机器, 自动化]
  icon: auto                 # 固定写 auto（由图标管线按 id 解析）
  config: [common/bioCrusher]      # 可选：注入该页的配置表
  hidden: false              # 可选：默认隐藏（fumo 玩偶）
  showWhen: showFumoDolls    # 可选：配合 hidden 使用
  tier: ultimate             # 可选：渲染金色「顶级」徽章
  meta: { slots: 4 }         # 可选：详情页条目头右侧的键值小标签
```

```yaml
# content/pages/**.md 的 frontmatter
---
title: 生物粉碎机
layout: detail               # home | doc | category | detail | config | changelog
category: machines           # 页面所属分类（面包屑用）
entries: [bio_crusher]       # 该页承载的条目 id
description: 页面摘要（写入 meta description 与搜索索引）
config: [common/bioCrusher]  # 页面级配置表（与条目级合并去重）
stats:                       # 可选：详情页标题下方的指标条
  - { value: 4, label: 标准升级槽 }
  - { value: 8, label: 扩展版升级槽 }
---
```

`content/releases/*.md`：更新日志源文件（从 `JDTE/docs/releases/` 原样复制，首行 `# JDT Extras <版本>`）。

**四个渲染契约（任务 2 / 3 / 4 / 5 / 7 必须实现，各有测试）：**

1. **无独立页的条目仍要有锚点**：`hidden` 或无 `page` 的条目（3 个玩偶、`life_fluid_block`）在**分类页**的卡片上必须输出 `id="<条目 id>"`，卡片 `href` 为 `<分类页>#<id>`（自引用锚点）；`search-index.json` 中该条目的 `page` 写 `<分类页>#<id>`。详情页里的条目锚点由 `entryHeader` 提供（`id="<id>"`），分类页里的由 `categoryGrid` 提供。
2. **`hidden` 与 `showWhen`**：条目 `hidden: true` 时**不进入 `detailSequence`、不生成详情页**（它本来就没有 `page`）；分类页卡片照常渲染，但外包一层 `<div class="card-hidden" data-show-when="showFumoDolls" hidden>`，`js/site.js` 在 `localStorage['jdte-show-fumo-dolls'] === '1'` 时移除 `hidden` 属性，并在分类页正文顶部渲染一个「显示彩蛋内容」开关（`data-toggle-show-when="showFumoDolls"`）。默认状态下玩偶不出现在页面上。
3. **`tier: ultimate` 金色徽章**：`entryCard` 与 `entryHeader` 在 `entry.tier === 'ultimate'` 时输出 `<span class="badge badge-tier">顶级</span>`；CSS 里 `.badge-tier` 使用 `var(--color-gold)`（任务 5 的金色断言已经允许 `badge|tier|top` 规则）。
4. **页面 frontmatter `stats`**：`detail` 页在标题下方输出 `<dl class="stats">`，每项 `<div class="stat"><dt>label</dt><dd>value</dd></div>`；`stats` 缺省时不输出该元素。

配置表锚点仍是 `<file>-<section>`（`/` 换成 `-`），与条目锚点不冲突。

## 审查重点（Review Focus）

1. **`basePath` 漏写**——线上资源 404、样式全丢。测试：任务 1 链接扩展测试；任务 7 `validate` 的 basePath 规则（fixture 故意放一个未加前缀的 `src`，断言报错）。
2. **深路径 404 失效**——旧外链打不开。测试：任务 4 断言 `404.html` 含 `<base href="/jdte-docs/">`；任务 7 `serve` 测试断言 `/jdte-docs/a/b/c.html` 返回 404 状态码且正文是 `404.html`。
3. **导航序列错乱**（自跳 / 漏页 / 重复 / 合并页占两位）——上下页错乱。测试：任务 2 `nav` 测试断言序列覆盖全部 detail 页、无重复、`prev`/`next` 不等于自身、合并页只占一位。
4. **配置表渲染出不该出现的内容**（stale 键、英文 `commentEn`、缺失名称）——文档给出错误信息。测试：任务 3 `configTable` 测试；任务 7 `validate` 扫描生成 HTML 断言 stale 键不出现。
5. **搜索索引指向不存在的页面或锚点**——搜索结果点进去 404。测试：任务 4 端到端断言 `search-index.json` 每个 `page` 的文件存在且锚点在对应 HTML 中出现。
6. **无独立页条目的锚点丢失 / 彩蛋内容永久不可见**——4 个无详情页的条目搜索后点不进去，或 3 个玩偶被 `hidden` 藏住却没有任何开关能打开。测试：任务 2 `nav` 断言无 `page` 条目的索引 `page` 落在分类页；任务 3 `entryCard` / `categoryGrid` 断言 `id` 与 `card-hidden`；任务 6 `showWhenKey` / `shouldReveal` 断言开关逻辑；任务 7 校验规则 10 与 11。

---

### 任务 1：Markdown 渲染扩展

**文件：**
- 创建：`tools/lib/marked-ext.mjs`
- 测试：`tools/test/marked-ext.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/marked-ext.mjs
import { Marked } from 'marked';

export function slugify(text) {
  // 小写；保留 CJK、字母、数字、连字符；其余字符删除；空白转单个连字符；首尾连字符去掉
}

export function createMarkdown({ basePath }) {
  // 返回 { render(md) -> html, slugs } ；每次 render() 调用前重置 slug 去重表
}
```

三个扩展：容器（`::: tip 标题` … `:::`）、标题（带 `id` 与去重）、链接（`basePath` 前缀与外链标记）。

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/marked-ext.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { createMarkdown, slugify } from '../lib/marked-ext.mjs';

const md = createMarkdown({ basePath: '/jdte-docs/' });

test('slugify 保留中文并去掉标点', () => {
  assert.equal(slugify('生物粉碎机'), '生物粉碎机');
  assert.equal(slugify('Energy / 能量 消耗'), 'energy-能量-消耗');
  assert.equal(slugify('  多个   空格  '), '多个-空格');
});

test('标题带 id 且同名去重', () => {
  const html = md.render('# 概述\n\n## 概述\n\n## 概述\n');
  assert.match(html, /<h1 id="概述">概述<\/h1>/);
  assert.match(html, /<h2 id="概述-2">概述<\/h2>/);
  assert.match(html, /<h2 id="概述-3">概述<\/h2>/);
});

test('每次 render 重置去重表', () => {
  assert.match(md.render('# 概述\n'), /<h1 id="概述">/);
  assert.match(md.render('# 概述\n'), /<h1 id="概述">/);
});

test('容器渲染为 callout', () => {
  const html = md.render('::: tip 小提示\n正文内容\n:::\n');
    assert.match(html, /<div class="callout callout-tip">/);
  assert.match(html, /<p class="callout-title">小提示<\/p>/);
  assert.match(html, /<p>正文内容<\/p>/);
  assert.match(html, /<\/div>/);
});

test('容器无标题时省略标题行', () => {
  const html = md.render('::: warning\n注意\n:::\n');
  assert.match(html, /<div class="callout callout-warning">/);
  assert.doesNotMatch(html, /callout-title/);
});

test('内部链接补 basePath', () => {
  assert.match(md.render('[文档](docs.html)'), /<a href="\/jdte-docs\/docs\.html">文档<\/a>/);
  assert.match(md.render('[相对](./machines/a.html)'), /<a href="\/jdte-docs\/machines\/a\.html">/);
  assert.match(md.render('[已带前缀](/jdte-docs/docs.html)'), /<a href="\/jdte-docs\/docs\.html">/);
});

test('锚点链接保持不变', () => {
  assert.match(md.render('[锚点](#概述)'), /<a href="#概述">锚点<\/a>/);
});

test('外链加 target 与 rel', () => {
  assert.match(
    md.render('[GitHub](https://github.com/rulanup/jdte-docs)'),
    /<a href="https:\/\/github\.com\/rulanup\/jdte-docs" target="_blank" rel="noopener noreferrer">GitHub<\/a>/,
  );
});

test('图片 src 补 basePath', () => {
  assert.match(md.render('![图](assets/icons/bio_crusher.png)'), /<img src="\/jdte-docs\/assets\/icons\/bio_crusher\.png" alt="图">/);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/marked-ext.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/marked-ext.mjs'`

- [ ] **步骤 3：实现 `tools/lib/marked-ext.mjs`**

- 容器用 `extensions: [{ name: 'container', level: 'block', start(src) { return src.match(/^:::/m)?.index; }, tokenizer(src) { ... }, renderer(token) { ... } }]`。`tokenizer` 正则：`/^:::[ \t]*([a-z]+)[ \t]*([^\n]*)\n([\s\S]*?)\n:::[ \t]*(?:\n|$)/`，`tokens: this.lexer.blockTokens(body)`，`renderer` 用 `this.parser.parse(token.tokens)`。
- 标题用 `renderer: { heading({ tokens, depth }) { ... } }`，文本取 `this.parser.parseInline(tokens)`，`id` 取 `slugify(text)` 并用 `Map` 去重（第二次出现追加 `-2`）。
- 链接与图片用 `renderer: { link({ href, title, tokens }), image({ href, title, text }) }`；判断顺序：`#` 开头原样 → `http(s)://` / `mailto:` 外链 → 其余补 `basePath`（已带前缀则不重复补）。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/marked-ext.test.mjs`
预期：PASS（9 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/marked-ext.mjs tools/test/marked-ext.test.mjs
git commit -m "feat: Markdown 渲染扩展"
```

---

### 任务 2：内容契约、版本排序与导航模型

**文件：**
- 创建：`tools/lib/content.mjs`、`tools/lib/nav.mjs`
- 创建：`tools/test/fixtures/site/`（见步骤 1）
- 测试：`tools/test/content.test.mjs`、`tools/test/nav.test.mjs`

**接口（供后续任务使用）：**
```js
// tools/lib/content.mjs
export function readContent(root) -> {   // 读 <root>/content/ 下的 site.yaml / entries.yaml / pages/**.md / releases/*.md
  site,            // site.yaml 对象
  entries,         // entries.yaml 数组（保持文件顺序）
  pages,           // [{ path, frontmatter, body }]，path 由文件路径推导：pages/docs.md → docs.html
  releases,        // [{ version, body }]，按版本降序
}
export function compareVersions(a, b) -> number   // 升序比较
export function sortReleases(list) -> list          // 降序（最新在前）

// tools/lib/nav.mjs
export function buildModel({ site, entries, pages, names, icons, recipes, config }) -> {
  nav, categories, pages, pageByPath, entryById,
  detailSequence,        // 详情页路径数组（顺序见下）
  breadcrumb(path, entryId?) -> [{ label, href }],
  prevNext(path) -> { prev, next },
  sidebarActive(path, entryId?) -> categoryId,
  searchIndex,           // [{ title, page, category, kind, snippet }]
  warnings,              // 字符串数组
}
```

**详情页序列顺序：** 先按 `site.categories` 的声明顺序分组（页面 `category`），组内按该页**第一个条目**在 `entries.yaml` 中的位置排序；无条目的详情页排在同组末尾并按 `path` 字典序。

- [ ] **步骤 1：编写失败的测试与 fixture**

fixture 根目录 `tools/test/fixtures/site/`，其下 `content/`（`site.yaml`、`entries.yaml`、`pages/`、`releases/`、`generated/`）与 `assets/icons/`（4 个 1×1 占位 PNG + `manifest.json`）——**与真实仓库布局一致**。以下文件均位于 `content/` 下：

```yaml
# site.yaml
basePath: /jdte-docs/
version: 0.6.5.9
nav:
  - { id: home, label: 首页, href: index.html }
  - { id: machines, label: 机器, href: machines.html }
  - { id: items, label: 物品, href: items.html }
categories:
  - { id: machines, name: 机器, page: machines.html }
  - { id: extended, name: 扩展, page: extended.html }
  - { id: items, name: 物品, page: items.html }
```

```yaml
# entries.yaml
- { id: alpha, kind: block, category: machines, page: machines/alpha.html, summary: 甲, tags: [机器], icon: auto, tier: ultimate }
- { id: alpha_t3, kind: block, category: extended, page: machines/alpha.html, summary: 甲扩展, tags: [扩展], icon: auto }
- { id: beta, kind: item, category: items, page: items/beta.html, summary: 乙, tags: [物品], icon: auto }
- { id: gamma, kind: block, category: machines, page: machines/alpha.html, summary: 丙, tags: [机器], icon: auto }
- { id: delta, kind: item, category: items, summary: 丁（无独立页）, tags: [物品], icon: auto }
- { id: epsilon, kind: item, category: items, summary: 戊（彩蛋）, tags: [物品], icon: auto, hidden: true, showWhen: showFumoDolls }
```

```markdown
<!-- pages/index.md -->
---
title: 首页
layout: home
description: 首页
---
欢迎。

<!-- pages/machines.md -->
---
title: 机器
layout: category
category: machines
description: 机器分类
---
机器列表。

<!-- pages/items.md -->
---
title: 物品
layout: category
category: items
description: 物品分类
---
物品列表。

<!-- pages/machines/alpha.md -->
---
title: 甲机器
layout: detail
category: machines
entries: [alpha, alpha_t3, gamma]
description: 甲机器详情
config: [common/alphaSection]
---
正文。

<!-- pages/items/beta.md -->
---
title: 乙物品
layout: detail
category: items
entries: [beta]
description: 乙物品详情
---
正文。
```

`content/releases/` 放三个文件：`0.6.0.md`、`0.6.0-pre6.md`、`0.6.1.0.md`，正文首行分别为 `# JDT Extras 0.6.0` 等。

另需两个页面（`config.html` 承载配置节的搜索锚点，`extended.html` 承载跨分类条目）：

```markdown
<!-- pages/extended.md -->
---
title: 扩展
layout: category
category: extended
description: 扩展分类
---
扩展列表。

<!-- pages/config.md -->
---
title: 配置
layout: config
description: 配置总览
---
配置说明。
```

`assets/icons/` 放在 fixture 根下（不在 `content/` 里），`manifest.json` 键为六个 id（`alpha`、`alpha_t3`、`beta`、`gamma`、`delta`、`epsilon`），`file` 为 `assets/icons/<id>.png`，`size` 为 `[64, 64]`，`shape` 为 `cube`，`strip` 为 `false`，`sources` 为空数组。占位 PNG 用下面这条命令生成（Pillow 已在环境中验证可用）：

```bash
python -c "from PIL import Image; import os; d=os.path.join('tools','test','fixtures','site','assets','icons'); os.makedirs(d, exist_ok=True); [Image.new('RGBA',(1,1)).save(os.path.join(d, i + '.png')) for i in ('alpha','alpha_t3','beta','gamma','delta','epsilon')]"
```

`content/generated/`：`names.json` = `{ "locale": "zh_cn", "entries": { "alpha": "甲", "alpha_t3": "甲扩展", "beta": "乙", "gamma": "丙", "delta": "丁", "epsilon": "戊" }, "excluded": [] }`；`icons.json` = 六个 id 各一个 `{ id, kind, shape: 'cube', layers: [], borrowed: false, unresolved: null }`；`recipes.json` = `{ "byEntry": { "alpha": [ { id, type: 'minecraft:crafting_shaped', kind: 'shaped', pattern: ['AB', 'CD'], key: { A: { item: 'minecraft:iron_ingot' }, B: { tag: 'c:ingots' }, C: { item: 'beta' }, D: { item: 'minecraft:stick' } }, result: { id: 'alpha', count: 1 } } ] }, "machine": [], "unassigned": [] }`；`config-index.json` = `{ "files": [ { id: 'common', path: 'config/jdte/jdte.toml', scope: 'COMMON', rootSection: 'jdte', titleKey: 'config.jdte.jdte' } ], "sections": [ { id: 'common/alphaSection', file: 'common', name: 'alphaSection', tomlPath: 'jdte.alphaSection', className: 'AlphaConfig', title: '甲配置', titleKey: 'config.jdte.jdte.alphaSection', titleSource: 'lang', langSection: 'alphaSection' } ], "staleLangKeys": ['config.jdte.jdte.alphaSection.ghost'], "stats": { "sections": 1, "options": 1, "missingName": 0, "noDesc": 0 } }`；`config/common/alphaSection.yaml` = 该节 `Section` 对象，含一个 `options` 元素：`{ key: 'speed', field: 'speed', langKey: 'config.jdte.jdte.alphaSection.speed', name: '速度', desc: '运转速度', tooltip: null, commentEn: 'speed comment', type: 'int', default: 4, min: 1, max: 2147483647, nameSource: 'lang', descSource: 'lang' }`。

```js
// tools/test/content.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readContent, compareVersions, sortReleases } from '../lib/content.mjs';

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'site');

test('readContent 读出站点、条目、页面与更新日志', () => {
  const c = readContent(FIX);
  assert.equal(c.site.basePath, '/jdte-docs/');
  assert.equal(c.entries.length, 4);
  assert.deepEqual(c.pages.map((p) => p.path).sort(), ['config.html', 'extended.html', 'index.html', 'items.html', 'items/beta.html', 'machines.html', 'machines/alpha.html']);
  assert.equal(c.releases.length, 3);
});

test('页面路径由文件路径推导', () => {
  const c = readContent(FIX);
  const alpha = c.pages.find((p) => p.path === 'machines/alpha.html');
  assert.equal(alpha.frontmatter.layout, 'detail');
  assert.deepEqual(alpha.frontmatter.entries, ['alpha', 'alpha_t3', 'gamma']);
});

test('compareVersions 升序：预发布早于正式版，补丁号大于母版', () => {
  const list = ['0.6.0', '0.6.0.1', '0.6.0-pre6', '0.6.0-fix1', '0.6.0.2', '0.6.0.2-fix1', '0.6.1.0'];
  assert.deepEqual([...list].sort(compareVersions), [
    '0.6.0-pre6', '0.6.0-fix1', '0.6.0', '0.6.0.1', '0.6.0.2-fix1', '0.6.0.2', '0.6.1.0',
  ]);
});

test('sortReleases 最新在前', () => {
  const c = readContent(FIX);
  assert.deepEqual(sortReleases(c.releases).map((r) => r.version), ['0.6.1.0', '0.6.0', '0.6.0-pre6']);
});
```

```js
// tools/test/nav.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { readContent } from '../lib/content.mjs';
import { buildModel } from '../lib/nav.mjs';

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'site');
const c = readContent(FIX);
const names = { entries: { alpha: '甲', alpha_t3: '甲扩展', beta: '乙', gamma: '丙' } };
const icons = Object.fromEntries(['alpha', 'alpha_t3', 'beta', 'gamma'].map((id) => [id, { id, shape: 'cube', layers: [], unresolved: null }]));
const recipes = { byEntry: {}, machine: [], unassigned: [] };
const config = { sections: [{ id: 'common/alphaSection', file: 'common', name: 'alphaSection', title: '甲配置', options: [] }], staleLangKeys: ['config.jdte.jdte.alphaSection.ghost'] };
const model = buildModel({ site: c.site, entries: c.entries, pages: c.pages, names, icons, recipes, config });

test('详情页序列覆盖全部 detail 页且无重复', () => {
  const detail = c.pages.filter((p) => p.frontmatter.layout === 'detail').map((p) => p.path);
  assert.deepEqual([...model.detailSequence].sort(), [...detail].sort());
  assert.equal(new Set(model.detailSequence).size, model.detailSequence.length);
});

test('详情页序列按分类顺序排列，合并页只占一位', () => {
  assert.deepEqual(model.detailSequence, ['machines/alpha.html', 'items/beta.html']);
});

test('prevNext 不自跳且首尾为 null', () => {
  assert.deepEqual(model.prevNext('machines/alpha.html'), { prev: null, next: 'items/beta.html' });
  assert.deepEqual(model.prevNext('items/beta.html'), { prev: 'machines/alpha.html', next: null });
});

test('面包屑按页面分类，跨分类条目不改面包屑', () => {
  assert.deepEqual(model.breadcrumb('machines/alpha.html', 'alpha_t3'), [
    { label: '首页', href: '/jdte-docs/index.html' },
    { label: '机器', href: '/jdte-docs/machines.html' },
    { label: '甲机器', href: '/jdte-docs/machines/alpha.html' },
  ]);
});

test('侧边栏高亮按条目分类', () => {
  assert.equal(model.sidebarActive('machines/alpha.html', 'alpha'), 'machines');
  assert.equal(model.sidebarActive('machines/alpha.html', 'alpha_t3'), 'extended');
  assert.equal(model.sidebarActive('items/beta.html'), 'items');
});

test('分类按声明顺序聚合条目', () => {
  const machines = model.categories.find((x) => x.id === 'machines');
  assert.deepEqual(machines.entries.map((e) => e.id), ['alpha', 'gamma']);
  const extended = model.categories.find((x) => x.id === 'extended');
  assert.deepEqual(extended.entries.map((e) => e.id), ['alpha_t3']);
});

test('搜索索引覆盖页面、条目与配置节', () => {
  const kinds = new Set(model.searchIndex.map((s) => s.kind));
  assert.deepEqual([...kinds].sort(), ['config', 'entry', 'page']);
  const alphaEntry = model.searchIndex.find((s) => s.kind === 'entry' && s.title === '甲');
  assert.equal(alphaEntry.page, 'machines/alpha.html#alpha');
  const cfg = model.searchIndex.find((s) => s.kind === 'config');
  assert.equal(cfg.page, 'config.html#common-alphaSection');
});

test('条目页目标必须存在', () => {
  for (const e of c.entries) {
    if (e.page === undefined) continue;   // delta / epsilon 无独立页
    assert.ok(model.pageByPath.has(e.page), e.id);
  }
});

test('无独立页条目的锚点落在分类页', () => {
  const delta = model.searchIndex.find((s) => s.kind === 'entry' && s.title === '丁');
  assert.equal(delta.page, 'items.html#delta');
});

test('hidden 条目仍进搜索索引与分类，但不进详情页序列', () => {
  assert.ok(!model.detailSequence.includes('items/epsilon.html'));
  const eps = model.searchIndex.find((s) => s.kind === 'entry' && s.title === '戊');
  assert.equal(eps.page, 'items.html#epsilon');
  const items = model.categories.find((x) => x.id === 'items');
  assert.deepEqual(items.entries.map((e) => e.id), ['beta', 'delta', 'epsilon']);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/content.test.mjs tools/test/nav.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/content.mjs'` 与 `Cannot find module '../lib/nav.mjs'`

- [ ] **步骤 3：实现 `tools/lib/content.mjs`**

- `readContent(root)`：用 `yaml` 解析 `<root>/content/site.yaml` / `<root>/content/entries.yaml`；递归遍历 `<root>/content/pages/**.md`，frontmatter 用 `---` 分隔，`yaml.parse` 解析；`path` 推导规则：相对 `pages/` 的路径去掉 `.md` 加 `.html`，`frontmatter.path` 存在时优先。
- `compareVersions`：把版本拆成数字数组与 `-` 后的标签；数字逐位比较（缺位补 0）；数字全等时「无标签」排在「有标签」之后；两个标签按 `pre` < `fix` < 其它（字典序）比较。
- `sortReleases`：`[...list].sort((a, b) => compareVersions(b.version, a.version))`；`version` 取正文首行 `# JDT Extras <版本>` 的版本号，解析不到时用文件名。

- [ ] **步骤 4：实现 `tools/lib/nav.mjs`**

按「接口」与「详情页序列顺序」实现。条目 \`name\` 取 \`entries.yaml\` 的 \`name\`，缺省用 \`names.entries[id]\`；页面没有 \`category\` 时 \`breadcrumb\` 只返回 \`[首页, 页面标题]\`、\`sidebarActive\` 返回 \`null\`。`searchIndex` 的 `page` 字段：页面条目写 `path`；条目条目写 `<page>#<id>`（**条目没有 `page` 时写 `<分类页路径>#<id>`**，分类页路径取 `categories` 里该 `category` 的 `page`）；配置节写 `config.html#<file>-<section>`（把 `/` 换成 `-`）。`hidden: true` 的条目照常进 `searchIndex` 与 `categories`，只是不产生详情页；`detailSequence` 只由 `layout: detail` 的页面构成，与条目 `hidden` 无关。`warnings` 收集：条目 `page` 指向不存在的页面、页面 `entries` 含未知 id、条目 `category` 不在 `categories` 中。

- [ ] **步骤 5：运行测试验证通过**

运行：`node --test tools/test/content.test.mjs tools/test/nav.test.mjs`
预期：PASS（content 4 个 + nav 10 个测试全绿）

- [ ] **步骤 6：Commit**

```bash
git add tools/lib/content.mjs tools/lib/nav.mjs tools/test/content.test.mjs tools/test/nav.test.mjs tools/test/fixtures/site
git commit -m "feat: 内容契约、版本排序与导航模型"
```

---

### 任务 3：模板与组件

**文件：**
- 创建：`tools/lib/templates.mjs`
- 测试：`tools/test/templates.test.mjs`

**接口（供后续任务使用）：** 全部返回字符串，`base` 为 `site.basePath`。
```js
export function layout({ model, page, body, breadcrumbItems, prev, next, activeCategory, is404 })   // 完整 HTML 文档
export function sidebar({ model, activeCategory, base })         // <nav class="sidebar">
export function breadcrumb(items)                                // <nav class="breadcrumb">
export function prevNext({ prev, next, base })                   // <nav class="prev-next">
export function entryCard({ entry, base, iconFile, categoryPage })   // <a class="card" …>（tier → badge；无 page → 分类页自锚点）
export function categoryGrid({ entries, base, icons, categoryPage })   // <div class="card-grid">…</div>（hidden 条目包 card-hidden）
export function entryHeader({ entry, base, iconFile })           // 详情页条目头（含 id 锚点 + tier 徽章 + meta 标签）
export function statsBar({ stats })                              // <dl class="stats">…</dl>，stats 为空/缺省时返回 ''
export function showWhenToggle({ key })                          // 分类页「显示彩蛋内容」开关骨架
export function recipeBlock({ recipe, base, icons, names })      // 配方渲染
export function configTable({ section, base })                   // <details class="config-section">
export function searchBox()                                      // 搜索框骨架
export function themeToggle()                                    // 主题切换按钮
export function releaseList({ releases, render })                // 更新日志条目列表
```

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/templates.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { entryCard, categoryGrid, entryHeader, recipeBlock, configTable, breadcrumb, prevNext, layout, statsBar, showWhenToggle } from '../lib/templates.mjs';

const base = '/jdte-docs/';
const icons = { alpha: { file: 'assets/icons/alpha.png' } };
const entry = { id: 'alpha', name: '甲', summary: '甲说明', tags: ['机器'], category: 'machines', page: 'machines/alpha.html', kind: 'block' };

test('entryCard 带 basePath、图标尺寸与锚点', () => {
  const html = entryCard({ entry, base, iconFile: icons.alpha.file });
  assert.match(html, /<a class="card" href="\/jdte-docs\/machines\/alpha\.html#alpha">/);
  assert.match(html, /<img class="icon" src="\/jdte-docs\/assets\/icons\/alpha\.png" width="64" height="64" alt="甲">/);
  assert.match(html, /甲说明/);
});

test('tier 为 ultimate 时渲染金色徽章', () => {
  const html = entryCard({ entry: { ...entry, tier: 'ultimate' }, base, iconFile: icons.alpha.file });
  assert.match(html, /<span class="badge badge-tier">顶级<\/span>/);
  const plain = entryCard({ entry, base, iconFile: icons.alpha.file });
  assert.doesNotMatch(plain, /badge-tier/);
});

test('无独立页条目的卡片自锚定分类页', () => {
  const html = entryCard({ entry: { ...entry, id: 'delta', name: '丁', page: undefined }, base, categoryPage: 'items.html', iconFile: '' });
  assert.match(html, /<a class="card" id="delta" href="\/jdte-docs\/items\.html#delta">/);
  assert.doesNotMatch(html, /<img/);
});

test('categoryGrid 包裹 hidden 条目并保留 id 锚点', () => {
  const html = categoryGrid({
    entries: [{ ...entry, id: 'epsilon', name: '戊', page: undefined, hidden: true, showWhen: 'showFumoDolls' }],
    base, icons: {}, categoryPage: 'items.html',
  });
  assert.match(html, /<div class="card-hidden" data-show-when="showFumoDolls" hidden>/);
  assert.match(html, /id="epsilon"/);
});

test('statsBar 输出指标条，缺省时为空串', () => {
  assert.equal(statsBar({}), '');
  assert.equal(statsBar({ stats: [] }), '');
  const html = statsBar({ stats: [{ value: 4, label: '标准升级槽' }, { value: 8, label: '扩展版升级槽' }] });
  assert.match(html, /<dl class="stats">/);
  assert.equal((html.match(/class="stat"/g) || []).length, 2);
  assert.match(html, /<dt>标准升级槽<\/dt><dd>4<\/dd>/);
});

test('categoryGrid 包裹所有条目', () => {
  const html = categoryGrid({ entries: [entry, { ...entry, id: 'beta', name: '乙' }], base, icons: { ...icons, beta: { file: 'assets/icons/beta.png' } } });
  assert.match(html, /<div class="card-grid">/);
  assert.equal((html.match(/class="card"/g) || []).length, 2);
});

test('entryHeader 输出条目锚点', () => {
  const html = entryHeader({ entry, base, iconFile: icons.alpha.file });
  assert.match(html, /<section class="entry" id="alpha">/);
  assert.match(html, /<h2 class="entry-name">甲<\/h2>/);
});

test('recipeBlock 渲染 shaped 网格与材料', () => {
  const recipe = {
    id: 'alpha', type: 'minecraft:crafting_shaped', kind: 'shaped',
    pattern: ['AB', 'CD'],
    key: { A: { item: 'minecraft:iron_ingot' }, B: { tag: 'c:ingots' }, C: { item: 'alpha' }, D: { item: 'minecraft:stick' } },
    result: { id: 'alpha', count: 2 },
  };
  const html = recipeBlock({ recipe, base, icons, names: { entries: { alpha: '甲' } } });
  assert.match(html, /<div class="recipe recipe-shaped">/);
  assert.equal((html.match(/class="cell"/g) || []).length, 4);
  assert.match(html, /iron_ingot/);
  assert.match(html, /#c:ingots/);
  assert.match(html, /<img class="icon" src="\/jdte-docs\/assets\/icons\/alpha\.png"/);
  assert.match(html, /×2/);
});

test('recipeBlock 渲染 shapeless 与 smithing', () => {
  const shapeless = { id: 'b', type: 'minecraft:crafting_shapeless', kind: 'shapeless', ingredients: [{ item: 'minecraft:stick' }], result: { id: 'b', count: 1 } };
  const smithing = { id: 'c', type: 'minecraft:smithing_transform', kind: 'smithing', template: { item: 'minecraft:netherite_upgrade' }, base: { item: 'minecraft:diamond_sword' }, addition: { item: 'minecraft:netherite_ingot' }, result: { id: 'c', count: 1 } };
  assert.match(recipeBlock({ recipe: shapeless, base, icons, names: { entries: {} } }), /<div class="recipe recipe-shapeless">/);
  assert.match(recipeBlock({ recipe: smithing, base, icons, names: { entries: {} } }), /<div class="recipe recipe-smithing">/);
});

test('configTable 折叠并渲染键、默认值、范围、说明', () => {
  const section = {
    id: 'common/alphaSection', file: 'common', name: 'alphaSection', title: '甲配置',
    options: [{ key: 'speed', name: '速度', desc: '运转速度', tooltip: null, commentEn: 'speed comment', type: 'int', default: 4, min: 1, max: 2147483647, nameSource: 'lang', descSource: 'lang' }],
  };
  const html = configTable({ section, base });
  assert.match(html, /<details class="config-section" id="common-alphaSection">/);
  assert.match(html, /<summary>甲配置<span class="count">1 项<\/span><\/summary>/);
  assert.match(html, /<code>speed<\/code>/);
  assert.match(html, /速度/);
  assert.match(html, /运转速度/);
  assert.match(html, /1 ~ 2147483647/);
  assert.doesNotMatch(html, /speed comment/);
});

test('configTable 字符串范围原样输出', () => {
  const section = { id: 'common/big', file: 'common', name: 'big', title: '大数', options: [{ key: 'pending', name: '上限', desc: null, tooltip: null, commentEn: null, type: 'int', default: 0, min: 0, max: '9223372036854775807', nameSource: 'lang', descSource: null }] };
  assert.match(configTable({ section, base }), /0 ~ 9223372036854775807/);
});

test('configTable 不渲染 stale 键', () => {
  const section = { id: 'common/a', file: 'common', name: 'a', title: '甲', options: [], staleLangKeys: ['config.jdte.jdte.a.ghost'] };
  assert.doesNotMatch(configTable({ section, base }), /ghost/);
});

test('breadcrumb 与 prevNext 结构', () => {
  assert.match(breadcrumb([{ label: '首页', href: '/jdte-docs/index.html' }, { label: '机器', href: '/jdte-docs/machines.html' }]), /<nav class="breadcrumb">/);
  const nav = prevNext({ prev: { title: '甲', href: '/jdte-docs/machines/alpha.html' }, next: null, base });
  assert.match(nav, /<nav class="prev-next">/);
  assert.match(nav, /甲/);
});

test('layout 输出完整文档骨架', () => {
  const model = { site: { basePath: base, version: '0.6.5.9' }, nav: [{ id: 'home', label: '首页', href: 'index.html' }] };
  const html = layout({ model, page: { path: 'docs.html', frontmatter: { title: '文档', layout: 'doc' } }, body: '<p>正文</p>', breadcrumbItems: [], prev: null, next: null, activeCategory: null });
  assert.match(html, /<!DOCTYPE html>/);
  assert.match(html, /<html lang="zh-CN" data-base-path="\/jdte-docs\/">/);
  assert.match(html, /<link rel="stylesheet" href="\/jdte-docs\/css\/site\.css">/);
  assert.match(html, /<script type="module" src="\/jdte-docs\/js\/site\.js"><\/script>/);
  assert.match(html, /<p>正文<\/p>/);
  assert.match(html, /0\.6\.5\.9/);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/templates.test.mjs`
预期：FAIL，报错 `Cannot find module '../lib/templates.mjs'`

- [ ] **步骤 3：实现 `tools/lib/templates.mjs`**

- `layout` 骨架顺序：`<!DOCTYPE html>` → `<html lang="zh-CN" data-base-path="…">` → `<head>`（`charset`、`viewport`、`<title>`、`meta description`、stylesheet、`theme-color`）→ `<body>`（`themeToggle`、`searchBox`、`sidebar`、`breadcrumb`、`prevNext`、`<main>`、footer 含版本号）→ `<script type="module">`。
- `configTable`：`min` / `max` 任一为 `null` 时该列显示 `-`；`default` 为数组时用 `、` 连接；`desc` 为 `null` 时说明列留空；`tooltip` 存在时作为 `title` 属性挂在名称上。
- `recipeBlock`：shaped 按 `pattern` 逐行输出 `cell`，空格输出空 `cell`；材料是 `{ tag }` 时显示 `#<tag>`；材料 id 命中 `icons` 时输出 `<img class="icon">`，否则输出 `<span class="item-name">` + `names.entries[id] ?? id.split(':')[1]` + `</span>`；`result.count > 1` 时输出 `×N`。
- 所有 `<img>` 必须带 `width="64" height="64"` 与 `alt`。
- `iconFile` 为空时 `entryCard` / `entryHeader` 省略 `<img>`，只输出名称。
- `entry.tier === 'ultimate'` 时在名称后输出 `<span class="badge badge-tier">顶级</span>`；`entry.meta` 存在时输出 `<ul class="meta">`，每项 `<li><span class="meta-key">键</span><span class="meta-value">值</span></li>`（键用中文标签映射，未知键原样输出）。
- 条目没有 `page` 时，`entryCard` 输出 `id="<entry.id>"` 且 `href` 为 `{base}{categoryPage}#{id}`；有 `page` 时 `href` 为 `{base}{page}#{id}` 且**不**输出 `id`（详情页已有 `entryHeader` 提供锚点）。
- `categoryGrid` 对 `hidden: true` 的条目把卡片包进 `<div class="card-hidden" data-show-when="<showWhen>" hidden>`；`showWhen` 缺省时用 `hidden` 字面量。
- `statsBar({ stats })`：`stats` 不是非空数组时返回空串；否则输出 `<dl class="stats">` + 每项 `<div class="stat"><dt>label</dt><dd>value</dd></div>`。
- `showWhenToggle({ key })` 输出 `<button type="button" class="show-when-toggle" data-toggle-show-when="<key>" aria-pressed="false">显示彩蛋内容</button>`。
- `releaseList` 每条输出 `<article class="release" id="v-<版本>">`，标题为版本号，正文是该文件的 Markdown 渲染结果。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/templates.test.mjs`
预期：PASS（14 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/templates.mjs tools/test/templates.test.mjs
git commit -m "feat: 页面模板与组件"
```

---

### 任务 4：构建入口

**文件：**
- 创建：`tools/build.mjs`
- 测试：`tools/test/build.test.mjs`

**接口（供后续任务使用）：**
```js
export async function build({ root, outDir }) -> {
  pages: string[], entries: number, configSections: number, warnings: string[], files: string[]
}
```

命令行：`node tools/build.mjs`（构建到仓库根）、`node tools/build.mjs --out <dir>`、`node tools/build.mjs --check`（只读校验，输出告警与统计）。

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/build.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../build.mjs';

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'site');

async function buildFixture() {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'jdte-build-'));
  const result = await build({ root: FIX, outDir: out });
  return { out, result };
}

test('构建产出全部页面与索引', async () => {
  const { out, result } = await buildFixture();
  const files = result.files.map((f) => f.replace(/\\/g, '/')).sort();
  assert.deepEqual(files, [
    '404.html', 'config.html', 'extended.html', 'index.html', 'items.html', 'items/beta.html',
    'machines.html', 'machines/alpha.html', 'search-index.json',
  ]);
  const html = await fs.readFile(path.join(out, 'machines', 'alpha.html'), 'utf8');
  assert.match(html, /id="alpha"/);
  assert.match(html, /id="alpha_t3"/);
  assert.match(html, /id="gamma"/);
  assert.match(html, /<details class="config-section" id="common-alphaSection">/);
});

test('hidden 条目默认不出现在页面上但保留锚点', async () => {
  const html = await fs.readFile(path.join(out, 'items.html'), 'utf8');
  assert.match(html, /data-show-when="showFumoDolls"/);
  assert.match(html, /hidden/);
  assert.match(html, /id="epsilon"/);
  assert.match(html, /data-toggle-show-when="showFumoDolls"/);
});

test('tier 徽章与 stats 条按数据渲染', async () => {
  const alpha = await fs.readFile(path.join(out, 'machines/alpha.html'), 'utf8');
  assert.match(alpha, /<span class="badge badge-tier">顶级<\/span>/);
  assert.match(alpha, /<dl class="stats">/);
  const beta = await fs.readFile(path.join(out, 'items/beta.html'), 'utf8');
  assert.doesNotMatch(beta, /<dl class="stats">/);
  assert.doesNotMatch(beta, /badge-tier/);
});

test('404 页注入 base 标签', async () => {
  const { out } = await buildFixture();
  const html = await fs.readFile(path.join(out, '404.html'), 'utf8');
  assert.match(html, /<base href="\/jdte-docs\/">/);
  assert.match(html, /data-404="true"/);
});

test('搜索索引的页面与锚点都存在', async () => {
  const { out } = await buildFixture();
  const index = JSON.parse(await fs.readFile(path.join(out, 'search-index.json'), 'utf8'));
  assert.ok(index.length > 0);
  for (const item of index) {
    const [file, anchor] = item.page.split('#');
    const html = await fs.readFile(path.join(out, file), 'utf8');
    assert.ok(html.length > 0, item.page);
    if (anchor) assert.match(html, new RegExp('id="' + anchor + '"'));
  }
});

test('分类页包含该分类全部条目卡片', async () => {
  const { out } = await buildFixture();
  const html = await fs.readFile(path.join(out, 'machines.html'), 'utf8');
  assert.match(html, /machines\/alpha\.html#alpha/);
  assert.match(html, /machines\/alpha\.html#gamma/);
  assert.doesNotMatch(html, /machines\/alpha\.html#alpha_t3/);
});

test('构建可重复且不写无关文件', async () => {
  const { out } = await buildFixture();
  const before = await fs.readFile(path.join(out, 'machines.html'), 'utf8');
  await build({ root: FIX, outDir: out });
  assert.equal(await fs.readFile(path.join(out, 'machines.html'), 'utf8'), before);
  assert.equal(await fs.readdir(path.join(out, 'css')).catch(() => null), null);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/build.test.mjs`
预期：FAIL，报错 `Cannot find module '../build.mjs'`

- [ ] **步骤 3：实现 `tools/build.mjs`**

流程：
0. **所有 JSON 读取走共享 `readJson`**（`JSON.parse(fs.readFileSync(f, 'utf8').replace(/^\uFEFF/, ''))`，与计划 1 全局约束一致；`content/generated/*.json` 由计划 1 写出、格式固定，但 `content/` 下手写的 JSON 将来可能带 BOM，统一剥离最省事）。
1. `readContent(root)`（读 `<root>/content/**`）；读 `<root>/content/generated/{names,icons,recipes,config-index}.json` 与 `<root>/content/generated/config/<file>/<section>.yaml`；读 `<root>/assets/icons/manifest.json`（缺失时 `icons` 视为空并告警）。
2. `buildModel(...)`。
3. 逐页渲染：先算 `breadcrumbItems = model.breadcrumb(page.path)`、`{ prev, next } = model.prevNext(page.path)`、`activeCategory = model.sidebarActive(page.path)`，再 `layout({ model, page, body, breadcrumbItems, prev, next, activeCategory })` + 按 `layout` 分派——`home` / `doc` / `config` / `changelog` 直接渲染 Markdown 正文（`config` 页额外在正文后追加全部配置节的 `configTable`；`changelog` 页用 `releaseList` 渲染 `content/releases`）；`category` 页在正文后追加 `categoryGrid`；`detail` 页在正文前为每个 `entries` 输出 `entryHeader` 与 `recipeBlock`，正文后追加页面与条目的 `config` 配置表。
   - 条目图标文件取 `manifest[entry.id].file`；manifest 里没有该 id 时记一条告警并跳过 `<img>`。
   - `category` 页：若该分类下存在 `showWhen` 条目，先在正文后输出 `showWhenToggle({ key: <唯一的 showWhen 值> })`，再输出 `categoryGrid({ entries, base, icons, categoryPage: page.path })`（**`categoryPage` 必须传**，否则无独立页条目的锚点会退化成相对链接）。
   - `detail` 页：`entryHeader` 之前先输出 `statsBar({ stats: page.frontmatter.stats })`；`stats` 缺省时 `statsBar` 返回空串，不产生空标签。
4. 写 `search-index.json`（`JSON.stringify(index, null, 2)` + 末尾换行）。
5. 写 `404.html`（`layout` 带 `is404: true`，`data-404="true"`，`head` 内注入 `<base href="{basePath}">`）。
6. 返回统计与告警；`--check` 模式不写盘。
7. 写文件前确保目标目录存在（`fs.mkdir(dirname, { recursive: true })`）。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/build.test.mjs`
预期：PASS（7 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add tools/build.mjs tools/test/build.test.mjs
git commit -m "feat: 站点构建入口"
```

---

### 任务 5：样式表

**文件：**
- 创建：`css/site.css`
- 测试：`tools/test/css.test.mjs`

视觉方向：官方文档质感；主色浅蓝 `#2f9fe0` / `#5cb8f0`；金色 `#e0a020` / `#fbe553` **仅**用于「顶级」徽章；明暗双主题；左侧固定侧栏 + 右侧正文；响应式（≤1024px 侧栏收为抽屉）。

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/css.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const cssPath = path.join(ROOT, 'css', 'site.css');
const css = await fs.readFile(cssPath, 'utf8').catch(() => '');

test('调色板变量集中在 :root', () => {
  assert.match(css, /:root\s*\{[\s\S]*?--color-primary:\s*#2f9fe0/i);
  assert.match(css, /--color-primary-light:\s*#5cb8f0/i);
  assert.match(css, /--color-gold:\s*#e0a020/i);
  assert.match(css, /--color-gold-light:\s*#fbe553/i);
});

test('存在深色主题', () => {
  assert.match(css, /\[data-theme="dark"\]/);
});

test('像素图标不插值', () => {
  assert.match(css, /\.icon[^{]*\{[^}]*image-rendering:\s*pixelated/);
});

test('金色只用于顶级徽章', () => {
  const gold = [...css.matchAll(/--color-gold[a-z-]*\s*:\s*#([0-9a-f]{6})/gi)].map((m) => m[1].toLowerCase());
  assert.ok(gold.includes('e0a020') && gold.includes('fbe553'));
    const blocks = css.split('}').filter((b) => /var\(--color-gold/.test(b));
  assert.ok(blocks.length > 0);
  for (const block of blocks) {
    assert.match(block, /badge|top|tier/i, '金色只能出现在顶级徽章相关规则里：' + block);
  }
});

test('关键组件选择器齐全', () => {
  for (const sel of ['.sidebar', '.breadcrumb', '.prev-next', '.card', '.card-grid', '.card-hidden', '.badge-tier', '.stats', '.stat', '.meta', '.show-when-toggle', '.callout-tip', '.callout-warning', '.callout-danger', '.config-section', '.recipe', '.cell', '#search-results', '.entry', '.release']) {
    assert.ok(css.includes(sel), sel);
  }
});

test('响应式断点存在', () => {
  assert.match(css, /@media\s*\(max-width:\s*1024px\)/);
});

test('不引用外部资源', () => {
  assert.doesNotMatch(css, /fonts\.googleapis\.com/);
  assert.doesNotMatch(css, /@import\s+url\(/);
  assert.doesNotMatch(css, /https?:\/\//);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/css.test.mjs`
预期：FAIL，`调色板变量集中在 :root` 断言失败（`css/site.css` 不存在）

- [ ] **步骤 3：编写 `css/site.css`**

结构顺序：变量（`:root` / `[data-theme="dark"]`）→ 基础排版（`body`、`a`、`code`、`pre`、`table`、`h1`–`h4`）→ 布局（`.layout`、`.sidebar`、`.main`、`.header`）→ 组件（面包屑、上下页、卡片网格、条目头、配方网格、配置表 `<details>`、callout、徽章、搜索结果、主题按钮、发布列表）→ 响应式（1024px、640px）。
要点：正文最大宽度 `--content-max: 860px`；侧栏宽 `--sidebar-w: 260px`；`.badge-tier` 用 `background: var(--color-gold-light)` / `color: var(--color-gold)`（**全站只有这一个规则可以用金色变量**）；`.stats` 为横向 flex、`.stat` 为居中小卡片；`.card-hidden[hidden]` 保持 `display: none`（**不得**写 `.card-hidden { display: block }` 覆盖 `hidden` 属性）；`.show-when-toggle` 为次要按钮样式；`.meta` 为行内小标签列表；代码块与表格横向可滚动；`prefers-color-scheme` 仅作默认值，实际主题由 `js/site.js` 写 `data-theme`；所有颜色走 CSS 变量，不写散装十六进制（调色板变量除外）。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/css.test.mjs`
预期：PASS（7 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add css/site.css tools/test/css.test.mjs
git commit -m "feat: 站点样式表"
```

---

### 任务 6：前端脚本

**文件：**
- 创建：`js/site.js`
- 测试：`tools/test/site-js.test.mjs`

`js/site.js` 是 ES 模块：导出纯函数（可在 Node 里测试），DOM 装配代码包在 `if (typeof document !== 'undefined') { ... }` 里，**模块顶层不得访问 `document` / `window` / `localStorage`**。

**接口（供后续任务使用）：**
```js
export function indexUrl(basePath, query = '')          // basePath + 'index.html' + (query ? '?q=' + encodeURIComponent(query) : '')
export function normalizeQuery(raw)                     // trim → 折叠空白 → 小写
export function scoreEntry(item, query)                 // 0 表示不匹配；标题前缀 3、标题包含 2、摘要包含 1
export function searchIndex(index, query, limit = 20)   // 过滤 + 排序 + 截断
export function highlight(text, query)                  // 先 HTML 转义，再给命中片段包 <mark>
export function showWhenKey(storage)                    // storage 里读 'jdte-show-fumo-dolls'，返回 boolean（缺省 false）
export function shouldReveal(key, storage)               // showWhenKey(storage) || key !== 'showFumoDolls' 的占位：给定 key 与 storage 决定是否显示
export function revealSelector(key)                      // `[data-show-when="${key}"]`
```

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/site-js.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { indexUrl, normalizeQuery, scoreEntry, searchIndex, highlight, showWhenKey, shouldReveal, revealSelector } from '../../js/site.js';

test('indexUrl 拼接 basePath 与查询', () => {
  assert.equal(indexUrl('/jdte-docs/'), '/jdte-docs/index.html');
  assert.equal(indexUrl('/jdte-docs/', '生物 粉碎'), '/jdte-docs/index.html?q=%E7%94%9F%E7%89%A9%20%E7%B2%89%E7%A2%8E');
});

test('normalizeQuery 规整空白与大小写', () => {
  assert.equal(normalizeQuery('  Bio   Crusher '), 'bio crusher');
});

test('scoreEntry 按命中位置给分', () => {
  const item = { title: '生物粉碎机', snippet: '把生物打成流体' };
  assert.equal(scoreEntry(item, '生物'), 3);
  assert.equal(scoreEntry(item, '粉碎机'), 2);
  assert.equal(scoreEntry(item, '流体'), 1);
  assert.equal(scoreEntry(item, '太阳能'), 0);
});

test('searchIndex 过滤排序并截断', () => {
  const index = [
    { title: '太阳能板', snippet: '发电' },
    { title: '生物粉碎机', snippet: '把生物打成流体' },
    { title: '流体管道', snippet: '运输' },
  ];
  const hits = searchIndex(index, '流体');
  assert.deepEqual(hits.map((h) => h.title), ['流体管道', '生物粉碎机']);
  assert.equal(searchIndex(index, '流体', 1).length, 1);
  assert.deepEqual(searchIndex(index, '不存在'), []);
});

test('highlight 转义并标记命中', () => {
  assert.equal(highlight('<b>流体</b>', '流体'), '&lt;b&gt;<mark>流体</mark>&lt;/b&gt;');
  assert.equal(highlight('无命中', '流体'), '无命中');
});

test('showWhenKey 缺省为关闭，开启后为 true', () => {
  assert.equal(showWhenKey({ getItem: () => null }), false);
  assert.equal(showWhenKey({ getItem: () => '0' }), false);
  assert.equal(showWhenKey({ getItem: () => '1' }), true);
});

test('revealSelector 与 shouldReveal 给出可复用的选择器与判定', () => {
  assert.equal(revealSelector('showFumoDolls'), '[data-show-when="showFumoDolls"]');
  assert.equal(shouldReveal('showFumoDolls', { getItem: () => null }), false);
  assert.equal(shouldReveal('showFumoDolls', { getItem: () => '1' }), true);
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/site-js.test.mjs`
预期：FAIL，报错 `Cannot find module '../../js/site.js'`

- [ ] **步骤 3：实现 `js/site.js`**

纯函数按接口实现；DOM 装配部分：
- 主题：读 `localStorage['jdte-theme']`，缺省用 `matchMedia('(prefers-color-scheme: dark)')`，写 `document.documentElement.dataset.theme`；`themeToggle` 点击切换并持久化。
- 侧栏：`data-sidebar-toggle` 按钮切换 `body` 上的 `sidebar-open`。
- 搜索：首次聚焦时 `fetch(basePath + 'search-index.json')`，输入去抖 150ms，渲染 `#search-results`（用 `highlight`），`/` 键聚焦、`Escape` 清空。
- 配置表：`data-expand-all` 按钮切换全部 `<details class="config-section">` 的 `open`。
- 锚点高亮：`location.hash` 变化时给对应 `.entry` 加 `is-active`。
- 404：`document.documentElement.dataset.notFound === 'true'` 时 `location.replace(indexUrl(basePath, q))`，`q` 取 `?q=` 参数。
- 彩蛋开关：启动时读 `shouldReveal(key, localStorage)`，为真则对 `revealSelector(key)` 命中的元素移除 `hidden` 属性并把对应 `[data-toggle-show-when]` 的 `aria-pressed` 置 `true`；点击开关时翻转 `localStorage['jdte-show-fumo-dolls']`（`showFumoDolls` → 键名 `jdte-show-fumo-dolls`，规则为 `jdte-` + 驼峰转连字符）并同步 DOM。**`js/site.js` 不得为彩蛋内容单独写样式**，只切换属性。

- [ ] **步骤 4：运行测试验证通过**

运行：`node --test tools/test/site-js.test.mjs`
预期：PASS（7 个测试全绿）

- [ ] **步骤 5：Commit**

```bash
git add js/site.js tools/test/site-js.test.mjs
git commit -m "feat: 前端交互脚本"
```

---

### 任务 7：校验器与本地服务

**文件：**
- 创建：`tools/validate.mjs`、`tools/serve.mjs`
- 测试：`tools/test/validate.test.mjs`、`tools/test/serve.test.mjs`

`validate.mjs` 接口：`export async function validate({ root }) -> { errors, warnings, stats }`；命令行 `node tools/validate.mjs`（有 error 时退出码 1）。
`serve.mjs` 接口：`export function createServer({ root, basePath }) -> http.Server`；命令行 `node tools/serve.mjs [--port 4173]`，启动时自检并打印 URL。

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/validate.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from '../build.mjs';
import { validate } from '../validate.mjs';

const FIX = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'site');

async function built() {
  const out = await fs.mkdtemp(path.join(os.tmpdir(), 'jdte-validate-'));
  await build({ root: FIX, outDir: out });
  await fs.cp(path.join(FIX, 'content'), path.join(out, 'content'), { recursive: true });
  await fs.cp(path.join(FIX, 'assets'), path.join(out, 'assets'), { recursive: true });
  await fs.mkdir(path.join(out, 'css'), { recursive: true });
  await fs.writeFile(path.join(out, 'css', 'site.css'), ':root{--color-primary:#2f9fe0}');
  await fs.mkdir(path.join(out, 'js'), { recursive: true });
  await fs.writeFile(path.join(out, 'js', 'site.js'), 'export {};');
  return out;
}

test('干净产物零错误', async () => {
  const root = await built();
  const r = await validate({ root });
  assert.deepEqual(r.errors, []);
});

test('fixture 全链路零错误零告警', async () => {
  const root = await built();
  const r = await validate({ root });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
});

test('未带 basePath 的本地 src 判错', async () => {
  const root = await built();
  const file = path.join(root, 'index.html');
  const html = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, html.replace('</body>', '<img src="assets/icons/alpha.png"></body>'));
  const r = await validate({ root });
  assert.ok(r.errors.some((e) => /basePath/.test(e) && /index\.html/.test(e)));
});

test('指向不存在页面的链接判错', async () => {
  const root = await built();
  const file = path.join(root, 'index.html');
  const html = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, html.replace('</body>', '<a href="/jdte-docs/nope.html">x</a></body>'));
  const r = await validate({ root });
  assert.ok(r.errors.some((e) => /nope\.html/.test(e)));
});

test('stale 配置键出现在页面里判错', async () => {
  const root = await built();
  const file = path.join(root, 'machines', 'alpha.html');
  const html = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, html.replace('</main>', '<p>ghost</p></main>'));
  const r = await validate({ root });
  assert.ok(r.errors.some((e) => /ghost/.test(e)));
});

test('hidden 条目的 showWhen 开关缺失判错', async () => {
  const root = await built();
  const file = path.join(root, 'items.html');
  const html = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, html.replace(/<button[^>]*data-toggle-show-when="showFumoDolls"[^>]*>[^<]*<\/button>/, ''));
  const r = await validate({ root });
  assert.ok(r.errors.some((e) => /showFumoDolls/.test(e)));
});

test('搜索索引锚点在目标页面里缺失判错', async () => {
  const root = await built();
  const file = path.join(root, 'items.html');
  const html = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, html.replace(/id="epsilon"/, 'id="epsilon-x"'));
  const r = await validate({ root });
  assert.ok(r.errors.some((e) => /epsilon/.test(e) && /items\.html/.test(e)));
});

test('缺少 width/height 的图标判错', async () => {
  const root = await built();
  const file = path.join(root, 'machines', 'alpha.html');
  const html = await fs.readFile(file, 'utf8');
  await fs.writeFile(file, html.replace(/width="64" height="64"/, ''));
  const r = await validate({ root });
  assert.ok(r.errors.some((e) => /width/.test(e)));
});
```

```js
// tools/test/serve.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createServer } from '../serve.mjs';

async function listen(root) {
  const server = createServer({ root, basePath: '/jdte-docs/' });
  await new Promise((res) => server.listen(0, '127.0.0.1', res));
  return { server, port: server.address().port };
}

function get(port, urlPath) {
  return new Promise((resolve, reject) => {
    http.get({ host: '127.0.0.1', port, path: urlPath }, (res) => {
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, body: Buffer.concat(chunks).toString('utf8') }));
    }).on('error', reject);
  });
}

async function fixtureRoot() {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'jdte-serve-'));
  await fs.mkdir(path.join(root, 'css'), { recursive: true });
  await fs.writeFile(path.join(root, 'css', 'site.css'), ':root{}');
  await fs.writeFile(path.join(root, 'index.html'), '<h1>home</h1>');
  await fs.writeFile(path.join(root, '404.html'), '<h1 data-404="true">not found</h1>');
  return root;
}

test('带前缀的资源返回 200', async () => {
  const root = await fixtureRoot();
  const { server, port } = await listen(root);
  try {
    const r = await get(port, '/jdte-docs/css/site.css');
    assert.equal(r.status, 200);
    assert.match(r.body, /:root/);
  } finally { server.close(); }
});

test('不带前缀的请求返回 404', async () => {
  const root = await fixtureRoot();
  const { server, port } = await listen(root);
  try {
    assert.equal((await get(port, '/css/site.css')).status, 404);
  } finally { server.close(); }
});

test('深路径未命中返回 404 状态码与 404.html 正文', async () => {
  const root = await fixtureRoot();
  const { server, port } = await listen(root);
  try {
    const r = await get(port, '/jdte-docs/a/b/c.html');
    assert.equal(r.status, 404);
    assert.match(r.body, /data-404="true"/);
  } finally { server.close(); }
});

test('根路径重定向到 basePath', async () => {
  const root = await fixtureRoot();
  const { server, port } = await listen(root);
  try {
    const r = await get(port, '/');
    assert.ok([301, 302].includes(r.status));
  } finally { server.close(); }
});
```

- [ ] **步骤 2：运行测试验证失败**

运行：`node --test tools/test/validate.test.mjs tools/test/serve.test.mjs`
预期：FAIL，报错 `Cannot find module '../validate.mjs'` 与 `Cannot find module '../serve.mjs'`

- [ ] **步骤 3：实现 `tools/validate.mjs`**

检查项（每条产出带文件名的 error 字符串）：
1. 遍历所有 `.html`：提取 `href` / `src`；本地路径必须以 `basePath` 开头（`#`、`mailto:`、`http(s)://`、`data:` 例外），否则报「未带 basePath」。
2. 本地链接目标文件必须存在（去掉 `#锚点` 与 `?query` 后 `fs.access`）；锚点必须出现在目标文件里。
3. 每个 `<img>` 必须同时有 `width` 与 `height`。
4. `content/generated/config-index.json` 的 `staleLangKeys` 每个键的**末段**不得出现在任何 HTML 中。
5. `content/generated/names.json` 的每个条目必须在 `content/entries.yaml` 中出现，且 `assets/icons/<id>.png` 存在。
6. `content/entries.yaml` 的 `icon` 字段必须是 `auto`（显式写别的值报错）。
7. `search-index.json` 的每个 `page` 目标文件存在、锚点存在。
8. 配置节 `nameSource: 'missing'` 计入 errors。
9. 不得出现 `fonts.googleapis.com`；`<link rel=stylesheet>`、`<script src>`、`<img src>` 不得指向 `http(s)://`（`<a href>` 外链允许）。
10. 每个含 `[data-show-when="<key>"]` 的页面必须同时含 `[data-toggle-show-when="<key>"]`（否则彩蛋内容永远无法显示）。
11. `search-index.json` 里每个 `page` 的 `#锚点` 必须在目标 HTML 中以 `id="<锚点>"` 形式出现（规则 2/7 的锚点检查统一按 `id="…"` 匹配，不要用宽松的子串匹配）。
`stats` 返回页面数、条目数、链接数、配置节数。

- [ ] **步骤 4：实现 `tools/serve.mjs`**

- `createServer({ root, basePath })`：请求路径必须以 `basePath` 开头，否则 404；去掉前缀后按 `path.join(root, decodeURIComponent(rest))` 读文件，`rest` 为空或 `/` 时读 `index.html`；路径含 `..` 一律 404；未命中时返回状态码 404 且正文为根 `404.html`。
- `/` 重定向（301）到 `basePath`。
- 命令行启动后自检：`GET {basePath}css/site.css` 必须 200；`GET {basePath}a/b/c.html` 必须 404 且正文含 `data-404`；自检失败时退出码 1 并打印原因。
- MIME 表：`.html`、`.css`、`.js`、`.json`、`.png`、`.svg`、`.ico`、`.txt`。

- [ ] **步骤 5：运行测试验证通过**

运行：`node --test tools/test/validate.test.mjs tools/test/serve.test.mjs`
预期：PASS（validate 8 个 + serve 4 个测试全绿）

- [ ] **步骤 6：Commit**

```bash
git add tools/validate.mjs tools/serve.mjs tools/test/validate.test.mjs tools/test/serve.test.mjs
git commit -m "feat: 站点校验器与本地服务"
```

---

### 任务 8：端到端回归与提交

**文件：**
- 可能修改：`tools/lib/*.mjs`、`tools/build.mjs`（仅在回归暴露问题时）

- [ ] **步骤 1：跑全部 Node 测试**

运行：`node --test tools/test/*.test.mjs`
预期：PASS（本计划新增的 9 个测试文件全绿；`node --test` 只收集 `.mjs` / `.js` / `.cjs`，计划 2 的 Python 测试由 `python -m unittest discover -s tools/test -p "test_*.py"` 单独跑）

- [ ] **步骤 2：确认工作区干净**

运行：`git status --porcelain`
预期：只剩本计划已提交之外的改动；若出现 `.tmp-*` 临时目录先删除再继续。

- [ ] **步骤 3：Commit**

```bash
git add -A tools css js
git commit -m "test: 生成器端到端回归"
```
