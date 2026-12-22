# JDT Extras 多语言文档

默认语言为英语。原页面路径提供英文版，简体中文位于 `zh-CN/`；其余语言各位于以语言代码命名的目录：`ja/`（日本語）、`zh-TW/`（繁體中文）、`ko/`（한국어）、`pt-BR/`（Português do Brasil）、`ru/`（Русский）、`de/`（Deutsch）、`es/`（Español）、`fr/`（Français）。顶部语言选择器保留当前页面、查询参数和 URL 片段。所有版本共用条目 ID、配置、配方、章节顺序、锚点、图片和代码示例，各自拥有本地化的界面文字和独立搜索索引。切换后，站内导航和搜索继续使用所选语言。

## 添加语言

1. 在 `content/locales/index.json` 的 `languages` 中注册语言代码和显示名，例如 `"ja": "日本語"`。保留 `source` 指定的中文内容源。将 `content/locales/en/` 复制到新语言目录。
2. 翻译 `pages.json` 中的标题、摘要、引言和小节。小节对象的键是共享锚点，每个值包含小节标题和 Markdown 正文。保留 `{{example0}}` 等代码示例以及机器参数占位符。章节增删在 `content/pages/` 中进行，随后同步各语言包。
3. 在 `names.json`、`materials.json`、`config.json`、`releases.json`、`ui.json` 中分别维护条目名、外部材料、配置、更新说明与界面用语。`summaries.json` 用于覆盖同一家族下个别条目的摘要。`terms.json` 记录标准名称和禁用译法。英文名称和正文参考 JDTE 1.0.0.0 的 `en_us.json` 与 `journal/_en_us/`。
4. 运行 `npm run check` 构建并测试，或使用 `npm run check:i18n` 校验现有产物。检查覆盖缺失键、章节和锚点、参数及示例占位符、术语表、各语言页面和索引中的遗漏回退。原有中文 URL 锚点、章节锚点及语言选择器里的中文名称有意保留。
5. 新语言的翻译工作单元、合并与审计工具位于 `tools/i18n/`：`prepare.mjs` 生成中文源包与分块，`checks.mjs` 校验占位符、数值与 Markdown 结构，`assemble.mjs` 合并并生成术语对照，`status.mjs` 记录进度，`audit.mjs` 检查渲染后的强调/术语回退，`report.mjs` 输出覆盖率与人工复核清单。`tools/i18n-browser-check.mjs` 逐语言验证切换语言保留页面/查询参数/锚点、独立搜索索引以及 1440/900/390/320 像素下的布局溢出。

发布时需要包含 `zh-CN/` 及其他已注册语言目录、各自的搜索索引和根目录共享资源。旧的单语言 Workers 部署副本不包含这些变更。

本站面向 Minecraft 1.21.1 的 JDT Extras 玩家。当前文档对应 [JDTE 1.0.0.0](https://github.com/rulanup/JDTE/releases/tag/v1.0.0.0)，基于本地源码、配方、配置、物品注册表和凝胶工程手记整理。首页优先通过 CurseForge 分发，GitHub Releases 提供备用下载。详见[版本映射与维护说明](docs/i18n/CURSEFORGE.md)。旧版设计记录保留在 `docs/superpowers/`。

## 本地运行

使用 Node.js 24 和随附的 npm。已有快照和 PNG 时无需 JDTE 源码、Gradle 或 Python。

```powershell
npm ci
npm run check
npm run preview
```

打开 [本地预览](http://127.0.0.1:4173/jdte-docs/)。服务只监听回环地址，可用 `PORT` 修改端口。链接按 GitHub Pages 子路径生成，直接双击 HTML 会缺少样式、图片和搜索索引。需要部署到其他路径时，先改 `content/site.yaml` 的 `basePath`，再构建。

## 编辑与校验

- 编辑 `content/pages/<分类>/<页面>.md` 修改正文。遗城与 KubeJS 专题分别在 `content/pages/ruins.md`、`content/pages/kubejs.md`。入门页使用 JDTE 的 `docs/images/jdte-showcase.png` 压缩生成的 `assets/showcase.webp`。标题、条目、简介、配置节和参数在页首。用 `::: tip`、`::: warning` 或 `::: danger` 开始提示框，另起一行写 `:::` 结束。站内链接用 `/machines/greenhouse.html` 这样的站内路径，生成器会添加前缀。
- `content/entries.yaml` 决定条目顺序、分类、详情页和卡片简介。一个条目只能属于一个分类。共享详情页的扩展机型仍归入扩展分类，并通过注册 ID 锚点直达。每个详情页在上一页和下一页导航中只出现一次。
- `content/materials.yaml` 记录外部配方材料的显示名。`content/config-overrides.yaml` 补足语言文件缺失的中文名称。`content/releases.yaml` 记录发行摘要和关联条目，按时间倒序排列。
- 普通配置、本地配置和世界配置可使用相同的 TOML 路径。页面引用时必须保留 `common/`、`local/`、`server/` 前缀。
- `npm run build` 在内存中生成和检查页面，随后更新 HTML 和搜索索引。`npm run validate` 对比磁盘文件并检查本地链接、锚点、图标、条目和配置。`npm run check` 依次构建、测试、验证，HTTP 测试会临时启动本地服务。
- 界面样式和交互在 `css/site.css` 与 `js/site.js`。页面模板、导航和配方组件在 `tools/lib/`。旧版 `machines/generate.sh` 与旧 CSS、JS 已停用，请勿运行旧模板脚本。
- 已有 Playwright 与 Chromium 时可运行 `npm run test:browser`。若 Playwright 位于项目外，用环境变量 `PLAYWRIGHT_PATH` 指向其包目录。使用系统 Chrome 时可将 `PLAYWRIGHT_CHANNEL` 设为 `chrome`。脚本会在临时端口检查交互、旧链接和 320、390、900、1440 像素布局。

## 随模组版本更新

1. 核对 JDTE 源码提交、发布标签和 `gradle.properties`。开发版将 `preview` 设为 `true`，`publishedRevision` 记录上一个公开版本的提交，最新日志的日期填 `null`。正式发布后更新日期和源码提交，将 `preview` 改为 `false`。将 `JDTE_SRC` 指向该版本的源码根目录。未设置时读取 `content/site.yaml` 中的 `source.root`。源码版本与站点不一致时，提取器拒绝写入。
2. 在 `content/site.yaml` 更新 `version` 和 `revision`，核对 JDT 资产目录与 Minecraft 资源 JAR 路径。先运行 `npm run extract -- --check`，确认名称、配置和模型均可解析，再运行 `npm run extract` 更新 `content/generated/`。提取器从 `JDTEItems`、`JDTEFluids` 和 `GooFluid` 读取物品与桶的注册名，并与 `assets/jdte/journal/items.json` 核对。核对物品后，按流体注册信息和中文流体名称单独加入流体。每种流体使用源 ID（`_source`）作为目录条目，流动态和方块 ID 作为搜索别名。流体和对应的桶相互链接。流体图标用静止贴图和游戏配色绘制成水滴，方便与方块和桶区分。快照与站点一起保留。命令不会更改 JDTE 源码。
3. 对照新快照更新条目、分类、版本说明和正文。运行 `node tools/guide.mjs machines/greenhouse` 可以查看对应凝胶工程手记的转换结果，命令只输出到终端，不覆盖校订过的正文。机器数值以当前实现为准。生物提取机使用 `{{AdvancedBioExtractor.OUTPUT_SLOTS}}` 等占位符引用 `facts.json`。
4. 贴图或模型变化时重新制作图标。执行 `python tools/build-icons.py`，再执行 `python tools/cover.py`。脚本需要 Pillow、NumPy 和 PyYAML，使用已有的 JDT、Minecraft 资源以及 Gradle 缓存中的 AE2 19.2.17、神秘农业 8344249 和 Just Dyna Things 7851999。可用 `GRADLE_USER_HOME` 指定缓存根目录。仅重绘个别条目可在图标命令后加注册名，例如 `python tools/build-icons.py player_clone_module`。
5. 运行 `npm run check`，检查预览和 Git 差异。只需重新提取数据再生成网页时，也可运行 `npm run build -- --refresh`。该选项不改写正文、图标或版本摘要。

工作台有序、无序、标准锻造以及三种大型便携容器的自定义工作台配方会生成图示。机器加工和动态升级规则在正文中说明，整合包修改后的实际结果以游戏为准。版本说明缺少发布日期时，更新日志会标明采用说明文件的提交日期。

## 静态站点文件

发布时需要根目录 HTML、八个分类目录的 HTML、`assets/`、`css/site.css` 和 `js/site.js`。原有机器页中路径改变的 24 个地址保留跳转。未匹配的深层地址通过根目录 `404.html` 提供搜索与导航。本地构建和预览不会提交代码、推送远端或发布站点。