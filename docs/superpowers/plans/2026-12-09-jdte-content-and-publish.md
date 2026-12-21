# JDT Extras 文档站内容撰写与发布 实现计划

> **面向 AI 代理的工作者：** 必需子技能：使用 subagent-driven-development（推荐）或 executing-plans 逐任务实现此计划。步骤使用复选框（`- [ ]`）语法来跟踪进度。

**目标：** 为计划 1–3 产出的生成器写入全部真实内容——132 个条目、83 个详情页、11 个站点页、29 篇更新日志、32 个配置节的页面归属——把 44 篇 GuideME 中文指南按 73 条切片导入站点 Markdown，补齐规格 §4 要求的分类页筛选与升级可排序总览表，把校验规则扩展到覆盖规格 §6.2 的全部条目，并在本地与线上验收后发布到 `main`。

**架构：** `tools/lib/guide-import.mjs`（指南解析、切片、指令转换、标记区域写回）+ `tools/import-guides.mjs`（切片表 + `--write` / `--check`）把指南正文写进 `content/pages/**.md` 的 `<!-- guide:start -->`…`<!-- guide:end -->` 区域；`content/site.yaml` / `content/entries.yaml` / `content/pages/**.md` / `content/releases/*.md` 是生成器唯一的输入；`tools/validate.mjs` 追加规则 12–17；`tools/build.mjs`、`tools/lib/templates.mjs`、`js/site.js`、`css/site.css` 追加分类页筛选、页面级配置表与表格排序。

**技术栈：** Node v24、`node:test` + `node:assert/strict`、`yaml@2.9.1`、`marked@18.4.1`（均由计划 1 安装）；本地验收用 `curl.exe`；线上验收用 Lightpanda MCP。

**规格：** `docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md` §2（内容基线）、§3（信息架构与跨分类共享页）、§4（分类页筛选与升级总览表）、§5.1–§5.3（内容契约）、§6.2（校验）、§10（验收）、§11（发布）。执行者必须同时读这份规格与计划 1–3。

## 全局约束

- 内容只写可验证事实。来源限于 `D:\mc-mod\JDTE`（`assets/jdte/lang/zh_cn.json`、44 篇中文指南、`data/jdte/recipe`、`setup/config/*.java`、`docs/releases`）与 `content/generated/` 快照；无法验证时写「官方暂未提供说明」，并在任务报告里列出缺口。
- 计数固定：条目 132（77 block + 55 item）、详情页 83、站点页 10 加 `404.html`、更新日志 29 篇、配置节 32、配置项 267、分类 6 个。
- 指南导入只处理 `src/main/resources/assets/jdte/guides/jdte/guide/*.md` 的 44 篇中文文件；**绝不**导入 `_en_us/` 下的 44 篇英文副本。
- 页面正文不写配方与配置项，二者由生成器按 frontmatter 的 `entries` / `config` 注入；导入器只改写标记区域内的字节，区域外逐字节保持不变。
- 手写正文不得出现 `TODO`、`待补`、`XXX`、`%s` 占位符。
- 所有本地产出路径带 `basePath` 前缀（仅 `#锚点`、`mailto:`、`http(s)://` 例外）。手写 Markdown 链接可写相对路径（`marked-ext` 会补前缀）；手写裸 HTML 的 `<img src>` 必须自带 `basePath`，并同时给 `width`、`height`、`alt`。
- 不引用任何外部资源（字体、CDN、脚本）；筛选按钮与可排序总览表只用站内 `js/site.js` 与 `css/site.css`。
- 站点版本号只来自 `content/site.yaml` 的 `version`（`0.6.5.9`）；**不得**采用指南 `index.md` 里写的 `0.6.0`。
- `staleLangKeys` 与 `commentEn` 不得出现在任何页面；`nameSource: 'missing'` 的配置项必须为 0。
- 隐藏玩偶（`hidden: true` + `showWhen: showFumoDolls`）默认不可见，但必须留在搜索索引与分类聚合里。
- 计划 4 不重复计划 1 已声明的 `site.yaml` 键：`lang.excludeEntryKeys`、`icons.overrides`、`icons.sources`、`config.langSectionMap` 由计划 1 任务 4/5/7 写入，本计划只追加 `version`、`nav`、`categories`。

## 审查重点（Review Focus）

1. **指南指令残留**——`RecipeFor` / `ItemImage` / `BlockImage` / `ItemIcon` / `ItemGrid` / `SubPages` 被原样留在正文，页面渲染出乱码标签。测试：任务 2 断言转换后区域不含这六个指令名；任务 3 断言 73 个切片区域全部无残留。
2. **切片键匹配到 0 个或多个小节**——`mineral-extractor.md` 同时存在 `## 矿物清单`（第 18 行）与 `### 矿物清单`（第 85 行），按文本匹配会取错或取全。测试：任务 2 断言 0 匹配与 2 匹配都抛错，报错含指南文件名与键。
3. **无正文小节吞掉内容**——`## 合成` 只有 `<RecipeFor>` 指令，直接丢弃会把带正文的 `### 扩展生物粉碎机` 一起丢掉。测试：任务 2 断言「父节无正文但子节有正文时标题上提、子节保留」，以及「父节与全部子节都无正文时整段丢弃」。
4. **机器配方 id 重名**——12 个配方 basename 在子目录间重复（如 `bio_factory/cow` 与 `bio_extractor/cow`），按 basename 记录会互相覆盖。测试：任务 11 断言 `machine` 的 `id` 唯一且等于相对 `data/jdte/recipe/` 的路径。
5. **配置节无人认领 / 三份 `timeAccelerator` 被合并**——用户在 `config.html` 找不到某节，或看到 COMMON 与 LOCAL/SERVER 混在一起的表。测试：任务 12 规则 12 与规则 14。
6. **手写页编造数值**——把 tooltip 里的 `%s` 原样抄进正文，或凭空写槽位数。测试：任务 7 断言手写页不含 `%s` / `TODO` 且正文 ≥ 80 个非空白字符；任务 8 断言站点页 `stats` 数值与 `content/generated` 快照一致；任务 12 断言每页 `stats` 项格式合法。
7. **旧站文件残留**——删除不彻底会在 `machines/` 留下未由本次构建产出的孤儿页，旧外链指向过期内容。测试：任务 12 规则 17。

---

## 文件结构

| 文件 | 动作 | 职责 |
| --- | --- | --- |
| `docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md` | 修改 | 任务 1 的两处勘误（§2.3 指南篇数、§3.1 `time.html` 条目数） |
| `docs/superpowers/plans/2026-12-09-jdte-extractors-and-snapshot.md` | 修改 | 任务 11 追加「修订」小节，记录机器配方 `id` 改为相对路径 |
| `content/site.yaml` | 修改 | 追加 `version`、`nav`、`categories`（其余键归计划 1） |
| `content/entries.yaml` | 创建 | 132 个条目的事实清单（`id`/`kind`/`category`/`page`/`summary`/`tags`/`icon`/可选 `hidden`/`showWhen`/`tier`） |
| `content/pages/*.md` | 创建 | 11 个站点页（`index`、`docs`、`upgrades`、`time`、`machines`、`extended`、`logistics`、`items`、`config`、`changelog`、`404`） |
| `content/pages/<分类>/*.md` | 创建 | 83 个详情页（73 个带标记区域的切片页 + 10 个手写页） |
| `content/releases/*.md` | 创建 | 29 篇更新日志，从 `JDTE/docs/releases/` 逐字节复制 |
| `content/config-overrides.yaml` | 修改 | 补齐全部 `nameSource: 'missing'` 选项的中文名（文件由计划 1 任务 7 创建；实际分布以 `config-index.json` 为准） |
| `tools/lib/guide-import.mjs` | 创建 | 指南解析、切片、指令转换、标记区域写回、区域正文字数统计 |
| `tools/import-guides.mjs` | 创建 | 73 条切片表、`planImport`、`runImport({ mode })`、命令行 `--write` / `--check` |
| `tools/lib/recipes.mjs` | 修改 | 机器配方 `id` / `file` 改为相对 `data/jdte/recipe/` 的路径 |
| `tools/lib/templates.mjs` | 修改 | `entryCard` 输出 `data-has-page` |
| `tools/build.mjs` | 修改 | `category` 页在卡片网格后追加页面级 `config` 的配置表 |
| `tools/validate.mjs` | 修改 | 追加规则 12–17 与 `descSource: 'none'` 警告 |
| `js/site.js` | 修改 | 追加卡片筛选与表格排序（纯函数 + DOM 装配） |
| `css/site.css` | 修改 | 追加 `.card-filter`、`.card-grid [data-filtered-out]`、`table.sortable` 样式 |
| `tools/test/guide-import.test.mjs`、`tools/test/import-guides.test.mjs`、`tools/test/content-integrity.test.mjs` | 创建 | 导入器、切片覆盖与内容不变量的测试 |
| `tools/test/fixtures/guides/*.md` | 创建 | `guide-import` 的最小指南 fixture（指令、网格、代码片段、重名小节） |
| `tools/test/recipes.test.mjs`、`tools/test/templates.test.mjs`、`tools/test/site-js.test.mjs`、`tools/test/validate.test.mjs` | 修改 | 为上述改动追加用例，不改动计划 1/3 已有断言 |
| `index.html`、`docs.html`、`machines/`、`css/{docs.css,machine.css,style.css,vitepress.css}`、`js/{docs.js,machine.js,main.js,vitepress.js}` | 删除 | 旧站产物，任务 13 在构建前删除 |

---

## 数据基线（实现时照抄，不要重新推导）

### 条目 id 全集（来自 `zh_cn.json`，已排除 `item.jdte.guide.tooltip`、`item.jdte.patchouli_guide.name`、`item.jdte.patchouli_guide.landing`）

- **block（77）**：`basic_time_accelerator`、`advanced_time_accelerator`、`extended_time_accelerator`、`advanced_entity_accelerator`、`extended_entity_accelerator`、`time_freezer`、`extended_time_freezer`、`extended_clicker`、`extended_generator`、`extended_experience_holder`、`extended_fluid_generator`、`extended_energy_transmitter`、`extended_block_breaker`、`extended_block_placer`、`extended_block_swapper`、`extended_dropper`、`extended_sensor`、`extended_fluid_collector`、`extended_fluid_placer`、`advanced_item_collector`、`entity_suppressor`、`range_blocker`、`charged_lightning_rod`、`basic_glue_activator`、`advanced_glue_activator`、`extended_glue_activator`、`advanced_gel_generator`、`extended_gel_generator`、`basic_item_sender`、`advanced_item_sender`、`extended_item_sender`、`basic_fluid_sender`、`advanced_fluid_sender`、`extended_fluid_sender`、`basic_item_receiver`、`advanced_item_receiver`、`extended_item_receiver`、`basic_fluid_receiver`、`advanced_fluid_receiver`、`extended_fluid_receiver`、`basic_fluid_stabilizer`、`advanced_fluid_stabilizer`、`extended_fluid_stabilizer`、`advanced_life_extractor`、`extended_life_extractor`、`life_fluid_block`、`advanced_infusion_machine`、`extended_infusion_machine`、`advanced_potion_brewer`、`advanced_bio_crusher`、`extended_bio_crusher`、`loot_fabricator`、`advanced_energy_transmitter`、`advanced_fluid_mixer`、`extended_fluid_mixer`、`advanced_bio_extractor`、`extended_bio_extractor`、`crystal_incubator`、`greenhouse`、`large_greenhouse`、`large_greenhouse_part`、`life_synthesis_vat`、`life_synthesis_part`、`bio_factory`、`factory_packer`、`life_breeder`、`mineral_extractor`、`large_mineral_extractor`、`large_mineral_extractor_part`、`xingye_fumo`、`cainiaoyo_fumo`、`maiqilin_fumo`、`concentrated_solar_panel`、`singularity_solar_panel`、`stellar_fusion_solar_panel`、`dimensional_collapse_solar_panel`、`creative_solar_panel`
- **item（55）**：`capacity_upgrade`、`overclock_upgrade`、`underclock_upgrade`、`fluid_upgrade`、`fluid_storage_upgrade`、`generator_upgrade`、`range_upgrade`、`filter_upgrade`、`creative_upgrade`、`fortune_upgrade`、`precision_upgrade`、`ae_acceleration_upgrade`、`ae_crafting_read_upgrade`、`ae_output_upgrade`、`advanced_ae_output_upgrade`、`ae_extraction_upgrade`、`entity_acceleration_upgrade`、`essence_conversion_upgrade`、`seed_conversion_upgrade`、`ultimate_capacity_upgrade`、`ultimate_overclock_upgrade`、`extended_upgrade`、`eclipsealloy_wrench`、`advanced_machine_settings_copier`、`time_fluid_catalyst`、`mineral_survey`、`thunderstorm_upgrade`、`guide`、`life_fluid_bucket`、`life_apple`、`wither_essence`、`wither_spawn_egg`、`ender_dragon_spawn_egg`、`ender_dragon_essence`、`elder_guardian_essence`、`looting_upgrade`、`sharpness_upgrade`、`ultimate_time_wand`、`factory_package`、`ultimate_portal_gun`、`big_fluid_tank`、`large_pocket_generator`、`large_potion_canister`、`large_fuel_canister`、`upgrade_storage`、`advanced_upgrade_storage`、`time_multitool`、`energy_brewing_upgrade`、`energy_overload_upgrade`、`mixing_upgrade`、`ultimate_mixing_parallel_upgrade`、`repair_talisman`、`crafting_pattern`、`advanced_essence_conversion_upgrade`、`ultimate_essence_conversion_upgrade`

### 条目的特殊属性

- **`tier: ultimate`（6 个）**：`ultimate_capacity_upgrade`、`ultimate_overclock_upgrade`、`ultimate_time_wand`、`ultimate_portal_gun`、`ultimate_mixing_parallel_upgrade`、`ultimate_essence_conversion_upgrade`。
- **`hidden: true` + `showWhen: showFumoDolls`（3 个）**：`xingye_fumo`、`cainiaoyo_fumo`、`maiqilin_fumo`（分类 `items`，无 `page`）。
- **无详情页（4 个）**：3 个玩偶 + `life_fluid_block`（分类 `machines`）。
- **跨分类条目（16 个，`category: extended`，`page` 为基础机器页）**：`extended_time_accelerator`→`time/time-accelerator.html`、`extended_entity_accelerator`→`time/entity-accelerator.html`、`extended_time_freezer`→`time/time-freezer.html`、`extended_glue_activator`→`machines/glue-activator.html`、`extended_gel_generator`→`machines/gel-generator.html`、`extended_bio_crusher`→`machines/bio-crusher.html`、`extended_bio_extractor`→`machines/bio-extractor.html`、`extended_fluid_stabilizer`→`machines/fluid-stabilizer.html`、`extended_fluid_mixer`→`machines/fluid-mixer.html`、`extended_infusion_machine`→`machines/infusion-machine.html`、`extended_life_extractor`→`machines/life-extractor.html`、`extended_item_sender`→`logistics/item-sender.html`、`extended_item_receiver`→`logistics/item-receiver.html`、`extended_fluid_sender`→`logistics/fluid-sender.html`、`extended_fluid_receiver`→`logistics/fluid-receiver.html`、`extended_energy_transmitter`→`logistics/energy-transmitter.html`。
- **分类计数（合计 132）**：`upgrades` 32（30 张升级卡 + 2 种升级存储器）、`time` 9、`machines` 25、`extended` 28（16 跨类 + 11 扩展机器 + `extended_upgrade`）、`logistics` 13、`items` 25。
- **`entries.yaml` 数组顺序**：按下方「详情页表」的页面顺序 × 页内 `entries` 顺序；分类顺序为 `upgrades` → `time` → `machines` → `extended` → `logistics` → `items`；4 个无详情页条目排在其分类末尾；16 个跨类条目排在 `extended` 分类内、位于 11 个扩展机器之前，顺序与基础机器页一致。
- **`config` 只写在页面 frontmatter**（条目不写 `config`），避免同一节在页内渲染两次。
- **不写 `meta`**：指南没有统一口径的槽位数，编造会误导；指南明确给出数值的用页面级 `stats`。

### 详情页表（83 页）

「来源」列的记法：`G=<指南文件名>` 后跟 `include` / `exclude`；`all` 表示整篇（含 H1 导语）；`2:文本` / `3:文本` 表示「标题层级:标题原文」；`手写` 见下方「手写页事实表」。切片键**用指南标题原文**，页面 `title` **用 `names.json` 里的中文名**——两者可能不一致（例：指南标题 `## 流体存储升级`，lang 名 `存储流体升级`）。

| 页面 | 标题 | entries | config | 来源 |
| --- | --- | --- | --- | --- |
| `upgrades/capacity-upgrade.html` | 容量升级 | capacity_upgrade | — | G=upgrades.md include `2:容量升级` |
| `upgrades/ultimate-capacity-upgrade.html` | 顶级容量升级 | ultimate_capacity_upgrade | — | G=upgrades.md include `2:顶级容量升级` |
| `upgrades/overclock-upgrade.html` | 超频升级 | overclock_upgrade | — | G=upgrades.md include `2:超频升级` |
| `upgrades/ultimate-overclock-upgrade.html` | 顶级超频升级 | ultimate_overclock_upgrade | — | G=upgrades.md include `2:顶级超频升级` |
| `upgrades/underclock-upgrade.html` | 降频升级 | underclock_upgrade | — | G=upgrades.md include `2:降频升级` |
| `upgrades/fluid-upgrade.html` | 流体升级 | fluid_upgrade | — | G=upgrades.md include `2:流体升级` |
| `upgrades/fluid-storage-upgrade.html` | 存储流体升级 | fluid_storage_upgrade | — | G=upgrades.md include `2:流体存储升级` |
| `upgrades/generator-upgrade.html` | 发电机升级 | generator_upgrade | common/generatorUpgrade | G=upgrades.md include `2:发电机升级` |
| `upgrades/range-upgrade.html` | 范围升级 | range_upgrade | — | G=upgrades.md include `2:范围升级` |
| `upgrades/filter-upgrade.html` | 过滤升级 | filter_upgrade | — | G=upgrades.md include `2:过滤升级` |
| `upgrades/creative-upgrade.html` | 创造升级 | creative_upgrade | — | G=upgrades.md include `2:创造升级` |
| `upgrades/fortune-upgrade.html` | 时运升级 | fortune_upgrade | — | G=upgrades.md include `2:时运升级` |
| `upgrades/precision-upgrade.html` | 精准升级 | precision_upgrade | — | G=upgrades.md include `2:精准升级` |
| `upgrades/ae-acceleration-upgrade.html` | AE 加速升级 | ae_acceleration_upgrade | — | G=upgrades.md include `2:AE 加速升级` |
| `upgrades/ae-crafting-read-upgrade.html` | AE 合成读取升级 | ae_crafting_read_upgrade | — | G=upgrades.md include `2:AE 合成读取升级` |
| `upgrades/ae-output-upgrade.html` | AE 输出升级 | ae_output_upgrade | common/aeOutput | G=upgrades.md include `2:AE 输出升级` |
| `upgrades/advanced-ae-output-upgrade.html` | 高级 AE 输出升级 | advanced_ae_output_upgrade | common/aeOutput | G=upgrades.md include `2:高级 AE 输出升级` |
| `upgrades/ae-extraction-upgrade.html` | AE 提取升级 | ae_extraction_upgrade | — | G=upgrades.md include `2:AE 提取升级` |
| `upgrades/entity-acceleration-upgrade.html` | 实体加速升级 | entity_acceleration_upgrade | — | G=upgrades.md include `2:实体加速升级` |
| `upgrades/essence-conversion-upgrade.html` | 精华转化升级 | essence_conversion_upgrade | — | G=upgrades.md include `2:精华转化升级` |
| `upgrades/seed-conversion-upgrade.html` | 种子转化升级 | seed_conversion_upgrade | — | G=upgrades.md include `2:种子转化升级` |
| `upgrades/looting-upgrade.html` | 抢夺升级 | looting_upgrade | common/upgradeItems | G=upgrades.md include `2:抢夺升级` |
| `upgrades/sharpness-upgrade.html` | 锋利升级 | sharpness_upgrade | common/upgradeItems | G=upgrades.md include `2:锋利升级` |
| `upgrades/energy-brewing-upgrade.html` | 能量酿造升级 | energy_brewing_upgrade | — | G=upgrades.md include `2:能量酿造升级` |
| `upgrades/energy-overload-upgrade.html` | 能量过载升级 | energy_overload_upgrade | — | G=upgrades.md include `2:能量过载升级` |
| `upgrades/upgrade-storage.html` | 升级存储器 | upgrade_storage, advanced_upgrade_storage | common/upgrades | G=upgrades.md include `2:升级存储器`、`2:高级升级存储器` |
| `upgrades/thunderstorm-upgrade.html` | 雷暴升级 | thunderstorm_upgrade | — | 手写 |
| `upgrades/mixing-upgrade.html` | 混合并行升级 | mixing_upgrade | — | 手写 |
| `upgrades/ultimate-mixing-parallel-upgrade.html` | 顶级混合并行升级 | ultimate_mixing_parallel_upgrade | — | 手写 |
| `upgrades/advanced-essence-conversion-upgrade.html` | 高级精华转化升级 | advanced_essence_conversion_upgrade | — | 手写 |
| `upgrades/ultimate-essence-conversion-upgrade.html` | 顶级精华转化升级 | ultimate_essence_conversion_upgrade | — | 手写 |
| `time/time-accelerator.html` | 时间加速器 | basic_time_accelerator, advanced_time_accelerator, extended_time_accelerator | common/timeAccelerator, local/timeAccelerator, server/timeAccelerator | G=time-accelerator.md all，exclude `2:时间流体催化剂` |
| `time/entity-accelerator.html` | 实体加速器 | advanced_entity_accelerator, extended_entity_accelerator | common/entityAccelerator | G=entity-accelerator.md all |
| `time/time-freezer.html` | 时间定格器 | time_freezer, extended_time_freezer | common/timeFreezer | G=time-freezer.md all |
| `time/solar-panels.html` | 分级太阳能板 | concentrated_solar_panel, singularity_solar_panel, stellar_fusion_solar_panel, dimensional_collapse_solar_panel, creative_solar_panel | common/solarPanel | G=solar-panels.md all |
| `machines/bio-crusher.html` | 生物粉碎机 | advanced_bio_crusher, extended_bio_crusher | common/bioCrusher | G=bio-crusher.md all |
| `machines/bio-extractor.html` | 生物提取机 | advanced_bio_extractor, extended_bio_extractor | — | 手写 |
| `machines/gel-generator.html` | 凝胶发生器 | advanced_gel_generator, extended_gel_generator | common/gelGenerator | G=gel-generator.md all |
| `machines/glue-activator.html` | 粘胶激活器 | basic_glue_activator, advanced_glue_activator, extended_glue_activator | — | G=glue-activator.md all |
| `machines/fluid-stabilizer.html` | 流体稳定器 | basic_fluid_stabilizer, advanced_fluid_stabilizer, extended_fluid_stabilizer | — | G=fluid-stabilizer.md all |
| `machines/fluid-mixer.html` | 流体混合器 | advanced_fluid_mixer, extended_fluid_mixer | — | G=fluid-mixer.md all |
| `machines/infusion-machine.html` | 灌注机 | advanced_infusion_machine, extended_infusion_machine | common/infusion | G=infusion-machine.md all，exclude `3:生命苹果成长`、`3:通用刷怪蛋灌注` |
| `machines/potion-brewer.html` | 高级炼药机 | advanced_potion_brewer | common/advancedPotionBrewer | G=advanced-potion-brewer.md all |
| `machines/loot-fabricator.html` | 战利品制造机 | loot_fabricator | common/lootFabricator | G=loot-fabricator.md all |
| `machines/life-extractor.html` | 生命提取器 | advanced_life_extractor, extended_life_extractor | common/lifeExtractor | G=life-extractor.md all |
| `machines/life-breeder.html` | 生命繁育器 | life_breeder | common/lifeBreeder | G=life-breeder.md all |
| `machines/life-synthesis-vat.html` | 生命合成舱 | life_synthesis_vat, life_synthesis_part | common/lifeSynthesisVat | G=life-synthesis-vat.md all + 手写 `## 结构部件` |
| `machines/greenhouse.html` | 温室大棚 | greenhouse | common/greenhouse | G=greenhouse.md all |
| `machines/large-greenhouse.html` | 大型温室大棚 | large_greenhouse, large_greenhouse_part | common/greenhouse | G=large-greenhouse.md all + 手写 `## 结构部件` |
| `machines/mineral-extractor.html` | 矿物提取机 | mineral_extractor | common/mineralExtractor | G=mineral-extractor.md all，exclude `2:矿物清单`、`2:大型矿物提取机` |
| `machines/large-mineral-extractor.html` | 大型矿物提取机 | large_mineral_extractor, large_mineral_extractor_part | common/mineralExtractor | G=mineral-extractor.md include `2:大型矿物提取机` + 手写 `## 结构部件` |
| `machines/bio-factory.html` | 生物工厂 | bio_factory | common/bioFactory | G=bio-factory.md all |
| `machines/crystal-incubator.html` | 水晶培育机 | crystal_incubator | common/crystalIncubator | G=crystal-incubator.md all |
| `machines/charged-lightning-rod.html` | 带电引雷针 | charged_lightning_rod | — | 手写 |
| `extended/extended-machines.html` | 扩展机器 | extended_clicker, extended_generator, extended_experience_holder, extended_fluid_generator, extended_block_breaker, extended_block_placer, extended_block_swapper, extended_dropper, extended_sensor, extended_fluid_collector, extended_fluid_placer | — | G=extended-machines.md all，exclude `2:扩展时间加速器`、`2:扩展无线传电器` |
| `extended/extended-upgrade.html` | 扩展升级 | extended_upgrade | — | G=extended-upgrade.md all |
| `logistics/item-sender.html` | 物品放置器 | basic_item_sender, advanced_item_sender, extended_item_sender | common/senderReceiver | G=item-sender.md all |
| `logistics/item-receiver.html` | 物品接收器 | basic_item_receiver, advanced_item_receiver, extended_item_receiver | common/senderReceiver | G=item-receiver.md all |
| `logistics/fluid-sender.html` | 流体发送器 | basic_fluid_sender, advanced_fluid_sender, extended_fluid_sender | common/senderReceiver | G=fluid-sender.md all |
| `logistics/fluid-receiver.html` | 流体接收器 | basic_fluid_receiver, advanced_fluid_receiver, extended_fluid_receiver | common/senderReceiver | G=fluid-receiver.md all |
| `logistics/item-collector.html` | 高级物品拾取器 | advanced_item_collector | common/advancedItemCollector | G=advanced-item-collector.md all |
| `logistics/energy-transmitter.html` | 高级能量传输器 | advanced_energy_transmitter, extended_energy_transmitter | common/advancedEnergyTransmitter | G=advanced-energy-transmitter.md all |
| `logistics/factory-packer.html` | 工厂打包机 | factory_packer | common/factoryPacker | G=factory-packer.md all |
| `logistics/entity-suppressor.html` | 实体抑制器 | entity_suppressor | common/entitySuppressor | G=entity-suppressor.md all |
| `logistics/range-blocker.html` | 范围屏蔽器 | range_blocker | common/rangeBlocker | G=range-blocker.md all |
| `items/eclipsealloy-wrench.html` | 蚀空合金扳手 | eclipsealloy_wrench, advanced_machine_settings_copier | — | G=eclipsealloy-wrench.md all |
| `items/ultimate-time-wand.html` | 顶级时间手杖 | ultimate_time_wand | — | G=ultimate-time-wand.md all |
| `items/time-multitool.html` | 多功能时间工具 | time_multitool | local/timeMultitool | G=time-multitool.md all |
| `items/ultimate-portal-gun.html` | 顶级传送枪 | ultimate_portal_gun | common/ultimatePortalGun | G=ultimate-portal-gun.md all |
| `items/big-fluid-tank.html` | 大型流体储罐 | big_fluid_tank | — | G=big-fluid-tank.md all |
| `items/large-fuel-canister.html` | 大型燃料罐 | large_fuel_canister | — | G=large-fuel-canister.md all |
| `items/large-pocket-generator.html` | 大型便携发电机 | large_pocket_generator | — | G=large-pocket-generator.md all |
| `items/large-potion-canister.html` | 大型药水罐 | large_potion_canister | — | G=large-potion-canister.md all |
| `items/mineral-survey.html` | 矿物清单 | mineral_survey | — | G=mineral-extractor.md include `2:矿物清单` |
| `items/crafting-pattern.html` | 合成样板 | crafting_pattern | — | G=crafting-patterns.md all |
| `items/time-fluid-catalyst.html` | 时间流体催化剂 | time_fluid_catalyst | — | G=time-accelerator.md include `2:时间流体催化剂` |
| `items/life-apple.html` | 生命苹果 | life_apple | — | G=infusion-machine.md include `3:生命苹果成长` |
| `items/life-fluid-bucket.html` | 生命流体桶 | life_fluid_bucket | — | 手写 |
| `items/boss-essences.html` | BOSS 精华 | wither_essence, ender_dragon_essence, elder_guardian_essence | — | G=boss-essences.md all |
| `items/spawn-eggs.html` | 刷怪蛋 | wither_spawn_egg, ender_dragon_spawn_egg | — | G=infusion-machine.md include `3:通用刷怪蛋灌注` |
| `items/repair-talisman.html` | 修复护符 | repair_talisman | common/repairTalisman | G=repair-talisman.md all |
| `items/factory-package.html` | 工厂包裹 | factory_package | — | 手写 |
| `items/guide.html` | JDT Extras 指南 | guide | — | 手写 |

**切片统计**：73 条切片覆盖 43 个指南文件（`index.md` 是唯一不使用的指南，含一个 `<SubPages />`，列入 `UNUSED_GUIDES`）。`upgrades.md` 贡献 26 条、`infusion-machine.md` 3 条、`mineral-extractor.md` 3 条、`time-accelerator.md` 2 条，其余 39 个文件各 1 条。

**显式排除的 4 个小节及理由**：`time-accelerator.md` 的 `## 时间流体催化剂`（内容归 `items/time-fluid-catalyst.html`）、`infusion-machine.md` 的 `### 生命苹果成长` 与 `### 通用刷怪蛋灌注`（分别归 `items/life-apple.html`、`items/spawn-eggs.html`）、`mineral-extractor.md` 的 `## 矿物清单` 与 `## 大型矿物提取机`（分别归 `items/mineral-survey.html`、`machines/large-mineral-extractor.html`）、`extended-machines.md` 的 `## 扩展时间加速器` 与 `## 扩展无线传电器`（同一内容已由 `time/time-accelerator.html` 与 `logistics/energy-transmitter.html` 承载，避免重复）。`infusion-machine.md` 的 `### 生命流体蜜蜂` **留在灌注机页**（它讲的是灌注生命流体蜜蜂刷怪蛋，属于灌注机功能）。

### 手写页事实表（10 页）

| 页面 | 必须写进正文的事实 | 可验证来源 |
| --- | --- | --- |
| `upgrades/thunderstorm-upgrade.html` | 带电引雷针专用；允许在非雷暴天气与其他维度引雷；引雷针默认仅雷暴天气可用，装上雷暴升级可解除天气限制，限 1 张 | lang `jdte.tooltip.thunderstorm_upgrade`、`tooltip.jdte.charged_lightning_rod.storm`；`recipes.json` 的 `byEntry.thunderstorm_upgrade` |
| `upgrades/mixing-upgrade.html` | 仅流体混合器可用；最多并行制作 8 批；占用混合器的专属升级槽，最多 1 张，与顶级混合并行升级互斥 | lang `tooltip.jdte.mixing_upgrade`；`fluid-mixer.md` `## 混合升级与并行` |
| `upgrades/ultimate-mixing-parallel-upgrade.html` | 仅流体混合器可用；并行上限 2147483647 批；同一专属槽，与混合并行升级互斥 | lang `tooltip.jdte.ultimate_mixing_parallel_upgrade`；`fluid-mixer.md` `## 混合升级与并行` |
| `upgrades/advanced-essence-conversion-upgrade.html` | 名称；绑定合成样板后可指定配方；高级版可绑 3 个样板 | lang `item.jdte.advanced_essence_conversion_upgrade`；`upgrades.md` `## 精华转化升级`（第 216 行）；`crafting-patterns.md`；`recipes.json` |
| `upgrades/ultimate-essence-conversion-upgrade.html` | 名称；绑定合成样板后可指定配方；顶级版可绑 2147483647 个样板 | 同上（lang `item.jdte.ultimate_essence_conversion_upgrade`） |
| `machines/bio-extractor.html` | 高级与扩展两种变体；扩展版由高级版加扩展升级转换；9 个机器配方覆盖的生物（牛、鸡、羊、山羊、哞菇、鱿鱼、发光鱿鱼、嗅探兽、蜜蜂） | lang `block.jdte.advanced_bio_extractor` / `extended_bio_extractor`；`data/jdte/recipe/bio_extractor/*.json` 的 9 个 `jdte:bio_extractor` 配方；`bio-crusher.md` `### 扩展生物粉碎机` 的转换说明 |
| `machines/charged-lightning-rod.html` | 每次引雷消耗 FE（写「每次引雷消耗能量」，不写具体数值）；生成完整闪电实体并打上 AE2LT 自然闪电识别标记；默认仅雷暴天气可用；普通超频每 tick 最多 5 道闪电、顶级超频每 tick 最多 50 道闪电；雷暴升级限 1 张 | lang `tooltip.jdte.charged_lightning_rod.*`（`energy` 含 `%s`，**禁止**原样抄进正文）、`jdte.tooltip.charged_lightning_rod.overclock` / `.ultimate`；`recipes.json` |
| `items/life-fluid-bucket.html` | 生命流体的桶装形态；`life_fluid_block` 是它的方块形态；生命流体由生命提取器产出；灌注生命流体蜜蜂刷怪蛋需要 64,000 mB 生命流体 | lang `item.jdte.life_fluid_bucket`、`block.jdte.life_fluid_block`；`life-extractor.md`；`infusion-machine.md` `### 生命流体蜜蜂`；`recipes.json` |
| `items/factory-package.html` | 空包裹；存储尺寸、存储方块数、存储根实体数、摆放位置、旋转角度都写在 tooltip 里；由工厂打包机打包产出 | lang `tooltip.jdte.factory_package.*`；`factory-packer.md` `## 打包` / `## 放置`；`recipes.json` |
| `items/guide.html` | 游戏内指南书的名称与用途；本站在线文档覆盖 44 篇中文指南；**版本以站点 `version` 为准**（指南 `index.md` 写的是 0.6.0，不采信） | lang `item.jdte.guide`、`item.jdte.guide.tooltip`；`guides/jdte/guide/` 目录；`recipes.json` |

每页正文 ≥ 80 个非空白字符（不含标题行），只写表内列出的事实；表内没列的细节不要凭印象补。

### 站点页表（11 页）

| 页面 | layout | 正文要点 |
| --- | --- | --- |
| `index.html` | home | 模组一句话定位；`version` 0.6.5.9；运行环境（MC `1.21.1`、NeoForge `21.1.216+`、Just Dire Things `1.5.7+`、Java 21）；可选联动（AE2 `19.2.17+`、Applied Flux `1.0+`、Productive Bees `1.21.1-13.13.5+`、Curios `9.0.0+`）；6 个分类入口；`stats`（版本、条目数、配方数、配置项数，数值必须与 `content/generated/` 一致） |
| `docs.html` | doc | 入门说明：安装步骤、依赖表（必需四项 + 可选四项）、配置入口、更新日志入口、6 个分类入口；**不写**版本号列表（由 `changelog.html` 负责） |
| `upgrades.html` | category | 分类说明（升级卡与升级存储器的区别、如何安装）；筛选按钮组；可排序总览表（任务 10）；`config: [common/upgrades]` 由 `upgrades/upgrade-storage.html` 认领，分类页不重复声明 |
| `time.html` | category | 分类说明；筛选按钮组；9 个条目由生成器注入 |
| `machines.html` | category | 分类说明；筛选按钮组；`life_fluid_block` 无独立页，卡片锚点落在本页 |
| `extended.html` | category | 分类说明（扩展升级如何把 T2 机器转换成扩展版）；筛选按钮组 |
| `logistics.html` | category | 分类说明；筛选按钮组 |
| `items.html` | category | 分类说明；筛选按钮组；`config: [common/content]`（内容可用性：`disabledBlocks`、`disabledRecipes`、`timeAcceleratorEnabled`、`timeFreezerEnabled`、`showFumoDolls`）；正文末尾一句提示本页底部的配置表含彩蛋玩偶开关 |
| `config.html` | config | 三个配置文件路径与作用域：`config/jdte/jdte.toml`（COMMON）、`config/jdte/time-accelerator-local.toml`（CLIENT）、`world/serverconfig/jdte/time-accelerator-server.toml`（SERVER）；`stats`（3 个文件 / 32 节 / 267 项，数值取自 `config-index.json`） |
| `changelog.html` | changelog | 一句导语；29 篇版本正文由 `releaseList` 注入 |
| `404.html` | doc（`is404` 判定方式见任务 8 步骤 3） | 「页面不存在」；搜索框（复用站内搜索）；6 个分类入口 |

### 配置节归属表（32 节，每节至少被一个页面认领）

| 配置节 | 认领页面 |
| --- | --- |
| common/upgrades | `upgrades/upgrade-storage.html` |
| common/timeAccelerator、local/timeAccelerator、server/timeAccelerator | `time/time-accelerator.html` |
| common/entityAccelerator | `time/entity-accelerator.html` |
| common/timeFreezer | `time/time-freezer.html` |
| common/solarPanel | `time/solar-panels.html` |
| common/ultimatePortalGun | `items/ultimate-portal-gun.html` |
| common/bioCrusher | `machines/bio-crusher.html` |
| common/lifeExtractor | `machines/life-extractor.html` |
| common/lootFabricator | `machines/loot-fabricator.html` |
| common/mineralExtractor | `machines/mineral-extractor.html`、`machines/large-mineral-extractor.html` |
| common/senderReceiver | `logistics/item-sender.html`、`logistics/item-receiver.html`、`logistics/fluid-sender.html`、`logistics/fluid-receiver.html` |
| common/advancedItemCollector | `logistics/item-collector.html` |
| common/entitySuppressor | `logistics/entity-suppressor.html` |
| common/rangeBlocker | `logistics/range-blocker.html` |
| common/repairTalisman | `items/repair-talisman.html` |
| common/aeOutput | `upgrades/ae-output-upgrade.html`、`upgrades/advanced-ae-output-upgrade.html` |
| common/factoryPacker | `logistics/factory-packer.html` |
| common/advancedPotionBrewer | `machines/potion-brewer.html` |
| common/crystalIncubator | `machines/crystal-incubator.html` |
| common/greenhouse | `machines/greenhouse.html`、`machines/large-greenhouse.html` |
| common/lifeSynthesisVat | `machines/life-synthesis-vat.html` |
| common/bioFactory | `machines/bio-factory.html` |
| common/lifeBreeder | `machines/life-breeder.html` |
| common/gelGenerator | `machines/gel-generator.html` |
| common/generatorUpgrade | `upgrades/generator-upgrade.html` |
| common/upgradeItems | `upgrades/sharpness-upgrade.html`、`upgrades/looting-upgrade.html` |
| common/advancedEnergyTransmitter | `logistics/energy-transmitter.html` |
| common/infusion | `machines/infusion-machine.html` |
| local/timeMultitool | `items/time-multitool.html` |
| common/content | `items.html`（分类页，任务 9 让分类页渲染页面级配置表） |

### 指南指令清单（44 篇中文指南里出现过的全部指令）

| 指令 | 出现次数 | 属性 | 处理 |
| --- | --- | --- | --- |
| `<RecipeFor id="X" />` | 110 | `id` | 整行删除（行内出现则就地删除），`id` 记入 `droppedRecipes` |
| `<ItemImage id="X" scale="N" />` | 50 | `id`、`scale` | 换成 `<img class="icon">` |
| `<BlockImage id="X" scale="N" />` | 46 | `id`、`scale` | 换成 `<img class="icon">` |
| `<ItemIcon id="X" />` | 14 | `id` | 换成 `<img class="icon">`（无 `scale`，按 1 算） |
| `<ItemGrid>` … `</ItemGrid>` | 2 对 | — | 区间内的图标合并成一段（`extended-machines.md` 第 27–37 行 9 个图标、`solar-panels.md` 第 16–22 行 5 个图标） |
| `<SubPages />` | 1 | — | 删除（只在不使用的 `index.md` 里） |
| `<namespace>` | 1 | — | **不是指令**：`mineral-extractor.md` 第 81 行反引号代码片段里的 `data/<namespace>/jdte/mineral_sources/*.json`，必须原样保留 |

其他任何 `<[A-Z][A-Za-z0-9]* …>` 标签一律抛错（带文件名与行号）。指南文件是 CRLF，解析前先 `.replace(/\r/g, '')`。

### 指南里的 Markdown 链接（只有 2 处）

| 指南位置 | 原文 | 目标 |
| --- | --- | --- |
| `extended-machines.md` 第 25 行 | `…也可以使用 <ItemImage id="jdte:extended_upgrade" scale="1" /> [扩展升级](extended-upgrade.md) 直接将 T2 机器转换。` | `extended/extended-upgrade.html` |
| `upgrades.md` 第 216 行 | `…详见[合成样板与高级精华转化](crafting-patterns.md)。` | `items/crafting-pattern.html` |

`GUIDE_LINK_MAP` 只含这两项；出现表外的 `.md` 链接一律抛错。输出**不写** `basePath`（`marked-ext` 会补前缀）。第 25 行的指令在行中间，指令正则必须位置无关，不能只匹配行首。

**前置条件：** 计划 1–3 已执行完毕——`content/generated/`（`names.json`、`icons.json`、`recipes.json`、`meta.json`、`config-index.json`）、`assets/icons/`（含 `manifest.json`）、`tools/lib/{paths,content,nav,templates,marked-ext}.mjs`、`tools/build.mjs`、`tools/validate.mjs`、`tools/serve.mjs`、`css/site.css`、`js/site.js` 均已存在，且 `node --test tools/test/*.test.mjs` 全绿。缺任何一项就先执行对应计划，不要在本计划里补写。

---

### 任务 1：规格勘误

**文件：**
- 修改：`docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md`（§2.3 约第 43–57 行；§3.1 第 149 行）

- [ ] **步骤 1：确认两处待改文本存在**

```bash
git grep -n "45 篇中文指南" -- docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md
git grep -n "共 12 项" -- docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md
```

预期：两条命令各命中 1 行。

- [ ] **步骤 2：改正 §2.3 的指南篇数**

把「45 篇中文指南」改成「44 篇中文指南（另有 44 篇 `_en_us` 英文副本，不计入）」。覆盖条目数 `121/132` 不动——篇数口径变化不影响覆盖条目数。

- [ ] **步骤 3：改正 §3.1 的 `time.html` 条目数**

把「加速器 3 / 定格器 2 / 实体加速器 2 / 太阳能板 5（共 12 项）」改成「加速器 3 / 定格器 2 / 实体加速器 2 / 太阳能板 5（共 9 项；另有 3 个扩展变体归入 `extended` 分类）」。

- [ ] **步骤 4：验证改后状态**

```bash
git grep -n "45 篇中文指南" -- docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md   # 预期无输出（退出码 1）
git grep -n "44 篇中文指南" -- docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md    # 预期命中 1 行
git grep -n "共 12 项" -- docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md         # 预期无输出
git grep -n "共 9 项" -- docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md          # 预期命中 1 行
```

- [ ] **步骤 5：Commit**

```bash
git add docs/superpowers/specs/2026-12-09-jdte-docs-redesign-design.md
git commit -m "docs: 更正规格中的指南篇数与时间分类条目数

指南目录实际是 44 篇中文文件 + 44 篇 _en_us 英文副本，原文把英文副本计入了。
time 分类按 entries.yaml 的 category 口径是 9 项，原文的 12 项把 3 个扩展变体也算进来了。"
```

---

### 任务 2：指南导入库

**文件：**
- 创建：`tools/lib/guide-import.mjs`
- 创建：`tools/test/guide-import.test.mjs`
- 创建：`tools/test/fixtures/guides/mini.md`、`grid.md`、`dupe.md`、`inline.md`

**导出契约：**

```js
export const GUIDE_START = '<!-- guide:start -->';
export const GUIDE_END = '<!-- guide:end -->';
export const MIN_REGION_CHARS = 12;
export const GUIDE_LINK_MAP = {
  'extended-upgrade.md': 'extended/extended-upgrade.html',
  'crafting-patterns.md': 'items/crafting-pattern.html',
};
export function parseGuide(text, fileName = '<guide>')   // -> { fileName, meta, body, headings }
export function sliceSections(guide, include, exclude = [])   // -> string
export function transformBody(region, ctx)   // -> { text, droppedRecipes, droppedIcons }
export function applyRegion(pageText, imported)   // -> string
export function regionProseLength(text)   // -> number
```

- `parseGuide`：先 `.replace(/\r/g, '')`，用 `yaml` 解析 `---` 包裹的 frontmatter 得到 `meta`；`body` = 去掉 frontmatter 与 H1 标题行之后的全部内容（H1 之后紧跟的导语保留）；`headings` = `[{ level, text, line }]`，`line` 是**原始文件**行号（1 起），`text` 是标题原文（去掉 `#` 与首尾空白）。
- `sliceSections(guide, include, exclude)`：`include: 'all'` 返回 `body` 去掉 `exclude` 各节后的全文（导语保留）；`include: [键]` 按数组顺序拼接各节，一节 = 标题行 + 直到下一个层级 ≤ 自身层级的标题之前的内容。键格式 `'<层级>:<标题原文>'`。`exclude` 与 `include` 的每个键都必须**恰好匹配 1 次**，0 次或 ≥ 2 次抛错，错误信息含 `guide.fileName` 与键。
- `transformBody(region, ctx)`：`ctx = { basePath, names, iconExists, fileName }`；`names` 与 `iconExists` 都以**去掉 `jdte:` 前缀后的条目 id** 为键；`droppedRecipes` 记录**原始** id（含命名空间）。
- `applyRegion`：页面必须恰好含一对标记且顺序正确；`imported` 为空或全空白时抛错；输出形态固定为 `GUIDE_START\n` + `imported` + `\n` + `GUIDE_END` + `\n`，两个标记行本身保留，区域外字节逐字节不变。
- `regionProseLength`：剔除标题行（`^#{1,6} `）、生成的 `<img` 行、表格分隔行（整行只由空格、`|`、`-`、`:` 组成且含 `-`）与空行后，统计剩余文本的非空白字符数。

**fixture 内容（逐字写入）：**

`tools/test/fixtures/guides/mini.md`

```markdown
---
navigation:
  title: 测试
  position: 1
item_ids:
  - jdte:alpha
---
# 测试指南

这是导语，用来验证 H1 被丢弃、导语在 all 切片里保留。

## 甲

甲的正文，带一个图标 <ItemImage id="jdte:alpha" scale="2" /> 和一个配方。

<RecipeFor id="jdte:alpha" />

### 甲的子节

子节正文。

## 乙

<RecipeFor id="jdte:beta" />

## 合成

<RecipeFor id="jdte:gamma" />

### 扩展甲

扩展甲正文。

## 丙

<RecipeFor id="jdte:delta" />

### 丙子

<RecipeFor id="jdte:epsilon" />
```

`tools/test/fixtures/guides/dupe.md`

```markdown
---
navigation:
  title: 重名
---
# 重名

## 矿物清单

一级正文。

### 矿物清单

二级正文。
```

`tools/test/fixtures/guides/grid.md`

```markdown
---
navigation:
  title: 网格
---
# 网格

<ItemGrid>
<ItemIcon id="jdte:alpha" />
<ItemIcon id="jdte:beta" />
</ItemGrid>

网格之后的一句正文。
```

`tools/test/fixtures/guides/inline.md`

```markdown
---
navigation:
  title: 行内
---
# 行内

也可以使用 <ItemImage id="jdte:alpha" scale="1" /> [扩展升级](extended-upgrade.md) 直接将 T2 机器转换。

资源文件位于 `data/<namespace>/jdte/mineral_sources/*.json`。
```

- [ ] **步骤 1：编写失败的测试**

`tools/test/guide-import.test.mjs` 用 `node:test` + `node:assert/strict`，覆盖以下断言（`names = { alpha: '甲', beta: '乙' }`，`iconExists = (id) => id !== 'missing'`，`basePath = '/jdte-docs/'`）：

```js
test('parseGuide 去掉 frontmatter 与 H1 并记录标题行号', () => {
  const g = parseGuide(fs.readFileSync(mini, 'utf8'), 'mini.md');
  assert.deepEqual(g.meta.navigation, { title: '测试', position: 1 });
  assert.ok(!g.body.includes('# 测试指南'));
  assert.ok(g.body.includes('这是导语'));
  assert.deepEqual(g.headings.map((h) => [h.level, h.text]), [
    [1, '测试指南'], [2, '甲'], [3, '甲的子节'], [2, '乙'], [2, '合成'], [3, '扩展甲'], [2, '丙'], [3, '丙子'],
  ]);
});

test('sliceSections all 去掉 exclude 指定小节', () => {
  const g = parseGuide(fs.readFileSync(mini, 'utf8'), 'mini.md');
  const out = sliceSections(g, 'all', ['2:乙', '2:丙']);
  assert.ok(out.includes('## 甲') && out.includes('## 合成'));
  assert.ok(!out.includes('## 乙') && !out.includes('## 丙'));
});

test('sliceSections 键 0 次匹配抛错', () => {
  const g = parseGuide(fs.readFileSync(mini, 'utf8'), 'mini.md');
  assert.throws(() => sliceSections(g, ['2:不存在']), /mini\.md.*2:不存在/);
});

test('sliceSections 键 2 次匹配抛错', () => {
  const g = parseGuide(fs.readFileSync(dupe, 'utf8'), 'dupe.md');
  assert.throws(() => sliceSections(g, ['2:矿物清单']), /dupe\.md.*2:矿物清单/);
});

test('sliceSections 按层级精确匹配', () => {
  const g = parseGuide(fs.readFileSync(dupe, 'utf8'), 'dupe.md');
  assert.equal(sliceSections(g, ['3:矿物清单']).trim(), '### 矿物清单\n\n二级正文。');
});

test('transformBody 删除 RecipeFor 并把图标换成 img', () => {
  const g = parseGuide(fs.readFileSync(mini, 'utf8'), 'mini.md');
  const { text, droppedRecipes, droppedIcons } = transformBody(sliceSections(g, ['2:甲']), ctx);
  assert.deepEqual(droppedRecipes, ['jdte:alpha']);
  assert.deepEqual(droppedIcons, []);
  assert.ok(text.includes('<img class="icon" src="/jdte-docs/assets/icons/alpha.png" width="64" height="64" alt="甲">'));
  for (const d of ['<RecipeFor', '<ItemImage', '<BlockImage', '<ItemIcon', '<ItemGrid', '<SubPages']) {
    assert.ok(!text.includes(d), d);
  }
});

test('transformBody 图标缺失时丢弃指令并记入 droppedIcons', () => {
  const g = parseGuide(fs.readFileSync(mini, 'utf8'), 'mini.md');
  const out = transformBody(sliceSections(g, ['2:甲']), { ...ctx, iconExists: () => false });
  assert.deepEqual(out.droppedIcons, ['jdte:alpha']);
  assert.ok(!out.text.includes('<img'));
});

test('transformBody 把 ItemGrid 区间合并成一段', () => {
  const g = parseGuide(fs.readFileSync(grid, 'utf8'), 'grid.md');
  const { text } = transformBody(sliceSections(g, 'all'), ctx);
  assert.equal((text.match(/<img class="icon"/g) || []).length, 2);
  assert.ok(!text.includes('ItemGrid'));
  assert.ok(text.includes('网格之后的一句正文。'));
});

test('transformBody 无正文父节上提幸存子节、全无正文整段丢弃', () => {
  const g = parseGuide(fs.readFileSync(mini, 'utf8'), 'mini.md');
  const { text } = transformBody(sliceSections(g, 'all'), ctx);
  assert.ok(text.includes('## 扩展甲'), '幸存子节标题上提到 ##');
  assert.ok(!text.includes('## 合成'), '无正文父节标题消失');
  assert.ok(!text.includes('丙'), '全无正文子树整段丢弃');
});

test('transformBody 行内指令就地删除并改写 .md 链接', () => {
  const g = parseGuide(fs.readFileSync(inline, 'utf8'), 'inline.md');
  const { text } = transformBody(sliceSections(g, 'all'), ctx);
  assert.ok(text.includes('[扩展升级](extended/extended-upgrade.html)'));
  assert.ok(!text.includes('extended-upgrade.md'));
  assert.ok(text.includes('<img class="icon" src="/jdte-docs/assets/icons/alpha.png" width="32" height="32" alt="甲">'));
});

test('transformBody 保留反引号里的 <namespace>', () => {
  const g = parseGuide(fs.readFileSync(inline, 'utf8'), 'inline.md');
  const { text } = transformBody(sliceSections(g, 'all'), ctx);
  assert.ok(text.includes('`data/<namespace>/jdte/mineral_sources/*.json`'));
});

test('transformBody 遇到未知大写标签抛错', () => {
  assert.throws(() => transformBody('正文\n\n<UnknownThing id="x" />\n', { ...ctx, fileName: 'x.md' }), /x\.md.*第 3 行/);
});

test('transformBody 遇到未映射的 .md 链接抛错', () => {
  assert.throws(() => transformBody('[其他](other.md)', ctx), /other\.md/);
});

test('applyRegion 只替换标记区域', () => {
  const page = '---\ntitle: 甲\n---\n前文\n<!-- guide:start -->\n旧内容\n<!-- guide:end -->\n后文\n';
  const out = applyRegion(page, '新内容');
  assert.equal(out, '---\ntitle: 甲\n---\n前文\n<!-- guide:start -->\n新内容\n<!-- guide:end -->\n后文\n');
});

test('applyRegion 标记缺失或重复抛错', () => {
  assert.throws(() => applyRegion('没有标记', 'x'), /标记/);
  assert.throws(() => applyRegion(GUIDE_START + '\n' + GUIDE_START + '\n' + GUIDE_END, 'x'), /标记/);
  assert.throws(() => applyRegion(GUIDE_START + '\n' + GUIDE_END, '   '), /空/);
});

test('regionProseLength 排除标题、img 与表格分隔行', () => {
  const text = '## 标题\n\n正文四字\n\n<img class="icon" src="/x.png" width="32" height="32" alt="甲">\n\n| --- | --- |\n';
  assert.equal(regionProseLength(text), 4);
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/guide-import.test.mjs
```

预期：FAIL，报错 `Cannot find module '../lib/guide-import.mjs'`（或 `GUIDE_START is not defined`）。

- [ ] **步骤 3：实现 `tools/lib/guide-import.mjs`**

按导出契约与以下规则实现，**不要**在实现里放宽任何一条：

1. **指令识别是位置无关的**：用 `/<(RecipeFor|ItemImage|BlockImage|ItemIcon|ItemGrid|SubPages)\b([^>]*?)\/?>/g` 在整段文本上匹配，属性用 `/([A-Za-z][A-Za-z0-9]*)\s*="([^"]*)"/g` 解析；``ItemGrid`` 的闭合标签 `</ItemGrid>` 单独处理。
2. **`RecipeFor`**：独占一行时删整行；行内出现时只删指令本身（保留同一行其余文本）。`id` 原文记入 `droppedRecipes`。
3. **图标指令**（`ItemImage` / `BlockImage` / `ItemIcon`）：`id` 去掉 `jdte:` 前缀得条目 id；`iconExists(条目 id)` 为真则输出 `<img class="icon" src="{basePath}assets/icons/{条目 id}.png" width="{32 * scale}" height="{32 * scale}" alt="{names[条目 id] ?? 原始 id}">`（`scale` 缺省 1，`ItemIcon` 无 `scale`）；为假则删除指令并把**原始 id** 记入 `droppedIcons`。
4. **`ItemGrid`**：把开闭标签之间的图标指令渲染结果合并成**一段**（图标之间用单个空格分隔），区间内其余文本丢弃。
5. **`SubPages`**：删除。
6. **未知标签**：匹配 `/<[A-Z][A-Za-z0-9]*\b[^>]*>/` 且不在上述名单里的，抛错，信息含 `ctx.fileName` 与区域内行号（1 起）。小写标签（如反引号里的 `<namespace>`）不处理。
7. **`.md` 链接**：`/[([^\]]+)\]\(([^)]+\.md)\)/g` 命中时按 `GUIDE_LINK_MAP` 改写目标；表外目标抛错。
8. **小节修剪**（自底向上）：一节的「自有正文」= 该节标题之后、第一个子节标题之前的内容；先删掉自有正文为 0 的叶子节；再对每个父节，若自有正文为 0 且没有幸存子节则整节删除，若自有正文为 0 但有幸存子节则删掉自己的标题行、把子节**上提一级**（`###` → `##`，递归处理）。删除与上提都要保持剩余文本的相对顺序。
9. **层级归一**：修剪后若区域最外层标题层级大于 2，整体上提到 `##`（`###` → `##`）。
10. **空白归一**：连续 3 个及以上换行压成 1 个空行，区域首尾各留一个换行。
11. **错别字**：把「认认」替换成「默认」（`mineral-extractor.md` 的已知笔误）。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/guide-import.test.mjs
```

预期：全部 PASS（14 个用例）。

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/guide-import.mjs tools/test/guide-import.test.mjs tools/test/fixtures/guides
git commit -m "feat: 指南导入库（解析、切片、指令转换、标记区域写回）"
```

---

### 任务 3：指南导入命令行

**文件：**
- 创建：`tools/import-guides.mjs`
- 创建：`tools/test/import-guides.test.mjs`

**导出契约：**

```js
export const SLICES;                 // 73 条：{ page, guide, include, exclude }，逐字取自「详情页表」的「来源」列
export const UNUSED_GUIDES = ['index.md'];
export function planImport({ root, guidesDir, basePath, names, iconExists })
  // -> Array<{ page, guide, imported, droppedRecipes, droppedIcons }>
export function runImport({ root, mode })   // mode: 'write' | 'check' -> { written: string[], checked: number }
```

- `page` 是 `content/pages/` 下的相对路径（`upgrades/capacity-upgrade.html` → 读 `content/pages/upgrades/capacity-upgrade.md`）。
- `planImport` 对每条切片：读指南 → `parseGuide` → `sliceSections` → `transformBody` → 用 `regionProseLength` 校验；`regionProseLength(imported) < MIN_REGION_CHARS` 抛错，信息含 `page` 与实际字数。
- `runImport`：`write` 逐页 `applyRegion` 后写回文件；`check` 重新 `planImport` 并与磁盘内容逐字节比较，不一致时抛错并**列出全部**不一致的页面路径。`check` 不写任何文件。
- 命令行：`node tools/import-guides.mjs [--write|--check]`，缺省 `--check`；`guidesDir` = `site.yaml` 的 `source.root` + `src/main/resources/assets/jdte/guides/jdte/guide`；`names` 取 `content/generated/names.json` 的 `entries`；`iconExists` 查 `assets/icons/manifest.json` 的键。`--check` 失败时退出码 1。

- [ ] **步骤 1：编写失败的测试**

```js
const bare = (id) => id.replace(/^jdte:/, '');
const hasRecipe = (r, id) => {
  const b = bare(id);
  return b in r.byEntry
    || r.machine.some((m) => m.id === b || m.id.endsWith('/' + b))
    || r.unassigned.some((u) => u.result === id || u.result === b);
};

test('SLICES 共 73 条且页面唯一', () => {
  assert.equal(SLICES.length, 73);
  assert.equal(new Set(SLICES.map((s) => s.page)).size, 73);
});

test('SLICES 引用的指南文件都存在', () => {
  const dir = path.join(sourceRoot, 'src/main/resources/assets/jdte/guides/jdte/guide');
  for (const s of SLICES) assert.ok(fs.existsSync(path.join(dir, s.guide)), s.guide);
});

test('planImport 覆盖全部非 index 指南且小节不重复认领', () => {
  const plan = planImport(ctx);
  const used = new Set(plan.map((p) => p.guide));
  const all = fs.readdirSync(guidesDir).filter((f) => f.endsWith('.md'));
  assert.deepEqual([...all].filter((f) => !used.has(f)).sort(), UNUSED_GUIDES);
  const keys = plan.flatMap((p) => (Array.isArray(p.include) ? p.include : []));
  assert.equal(new Set(keys).size, keys.length);
});

test('planImport 区域无残留指令且字数达标', () => {
  for (const p of planImport(ctx)) {
    for (const d of ['<RecipeFor', '<ItemImage', '<BlockImage', '<ItemIcon', '<ItemGrid', '<SubPages']) {
      assert.ok(!p.imported.includes(d), p.page + ' ' + d);
    }
    assert.ok(regionProseLength(p.imported) >= MIN_REGION_CHARS, p.page);
  }
});

test('planImport 丢弃的配方都能在 recipes.json 里找到', () => {
  const r = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/recipes.json'), 'utf8'));
  for (const p of planImport(ctx)) {
    for (const id of p.droppedRecipes) assert.ok(hasRecipe(r, id), p.page + ' ' + id);
  }
});

test('planImport 区域过短时抛错', () => {
  const sliced = SLICES.map((s) => (s.page === 'upgrades/mixing-upgrade.html' ? s : s));
  assert.throws(() => planImport({ ...ctx, slices: [{ page: 'x.html', guide: 'fluid-mixer.md', include: ['3:混合并行升级'] }] }), /x\.html.*9/);
});

test('runImport write 后 check 幂等，区域外字节不变', () => {
  const tmp = makeTempRoot();   // 复制 site.yaml、names.json、manifest.json、2 个指南与 2 个带标记的页面
  const before = fs.readFileSync(pageFile(tmp, 'upgrades/capacity-upgrade.md'), 'utf8');
  const { written } = runImport({ root: tmp, mode: 'write' });
  assert.deepEqual(written.sort(), ['upgrades/capacity-upgrade.md', 'upgrades/upgrade-storage.md'].sort());
  const after = fs.readFileSync(pageFile(tmp, 'upgrades/capacity-upgrade.md'), 'utf8');
  assert.ok(after.startsWith(before.slice(0, before.indexOf(GUIDE_START))));
  assert.ok(after.endsWith(before.slice(before.indexOf(GUIDE_END))));
  assert.deepEqual(runImport({ root: tmp, mode: 'check' }), { written: [], checked: 2 });
});

test('runImport check 发现区域被改动时抛错并列出页面', () => {
  const tmp = makeTempRoot();
  runImport({ root: tmp, mode: 'write' });
  fs.writeFileSync(pageFile(tmp, 'upgrades/capacity-upgrade.md'), '被改坏的正文');
  assert.throws(() => runImport({ root: tmp, mode: 'check' }), /upgrades\/capacity-upgrade\.md/);
});
```

`makeTempRoot` 在测试里用 `fs.mkdtempSync` 造临时根：`content/site.yaml`（`basePath` + `source.root` 指向真实源码根）、`content/generated/names.json`（从真实文件复制）、`assets/icons/manifest.json`（从真实文件复制）、`content/pages/upgrades/capacity-upgrade.md` 与 `content/pages/upgrades/upgrade-storage.md`（各含一对标记，区域外写上可辨识的前后文）、`SLICES` 用 `{ page, guide, include, exclude }` 的两条子集覆盖这两个页面。

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/import-guides.test.mjs
```

预期：FAIL，报错 `Cannot find module '../import-guides.mjs'`。

- [ ] **步骤 3：实现 `tools/import-guides.mjs`**

`SLICES` 逐字抄「详情页表」的「来源」列（73 条，`exclude` 缺省为空数组）。`planImport` 接受可选 `slices` 参数（缺省 `SLICES`），便于测试注入子集。实现要点：

- `planImport` 纯计算，不写文件。
- `runImport` 的 `write` 只在 `applyRegion` 结果与磁盘不同的时候写盘，并把写过的相对路径记入 `written`。
- `check` 收集全部不一致页面后一次性抛错，错误信息逐行列出页面路径。
- 命令行参数只认 `--write` 与 `--check`，其他参数打印用法并以退出码 2 结束。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/import-guides.test.mjs
```

预期：全部 PASS（7 个用例）。

- [ ] **步骤 5：Commit**

```bash
git add tools/import-guides.mjs tools/test/import-guides.test.mjs
git commit -m "feat: 指南导入命令行（73 条切片、--write/--check）"
```

---

### 任务 4：`content/site.yaml` 追加版本、导航与分类

**文件：**
- 修改：`content/site.yaml`（只追加三个顶层键）
- 创建：`tools/test/content-integrity.test.mjs`（本任务只写 `site.yaml` 段，后续任务往同一文件追加）

- [ ] **步骤 1：编写失败的测试**

`tools/test/content-integrity.test.mjs` 的文件头（任务 4 创建；后续任务只往里追加 `test(...)`，**不要**重复定义这些辅助函数）：

```js
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'yaml';
import { fileURLToPath } from 'node:url';
import { regionProseLength, MIN_REGION_CHARS, GUIDE_START, GUIDE_END } from '../lib/guide-import.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const readYaml = (rel) => yaml.parse(fs.readFileSync(path.join(root, rel), 'utf8'));

// entries.yaml 由任务 5 创建，所以延迟读取，避免任务 4 导入时 ENOENT
const entries = () => readYaml('content/entries.yaml');

// 返回 [{ path, frontmatter, body, text }]，path 为相对 content/pages 的路径（.md → .html）
const listPages = () => {
  const base = path.join(root, 'content/pages');
  const out = [];
  const walk = (dir) => {
    for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, e.name);
      if (e.isDirectory()) { walk(full); continue; }
      if (!e.name.endsWith('.md')) continue;
      const text = fs.readFileSync(full, 'utf8').replace(/\r/g, '');
      const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
      out.push({
        path: path.relative(base, full).split(path.sep).join('/').replace(/\.md$/, '.html'),
        frontmatter: yaml.parse(m[1]),
        body: m[2],
        text,
      });
    }
  };
  walk(base);
  return out.sort((a, b) => a.path.localeCompare(b.path));
};

const pageByPath = (p) => listPages().find((x) => x.path === p);
const pageBody = (p) => pageByPath(p).body;
const pageFrontmatter = (p) => pageByPath(p).frontmatter;
const pageText = (p) => pageByPath(p).text;
const manualPages = () => listPages().filter((p) => !p.text.includes(GUIDE_START));
```

第一个用例：

```js
test('site.yaml 版本、导航与分类', () => {
  const site = yaml.parse(fs.readFileSync(path.join(root, 'content/site.yaml'), 'utf8'));
  assert.equal(site.version, '0.6.5.9');
  assert.deepEqual(site.nav.map((n) => [n.id, n.label, n.href]), [
    ['home', '首页', 'index.html'],
    ['docs', '文档', 'docs.html'],
    ['upgrades', '升级', 'upgrades.html'],
    ['time', '时间', 'time.html'],
    ['machines', '机器', 'machines.html'],
    ['extended', '扩展', 'extended.html'],
    ['logistics', '物流', 'logistics.html'],
    ['items', '物品', 'items.html'],
    ['config', '配置', 'config.html'],
    ['changelog', '更新日志', 'changelog.html'],
  ]);
  assert.deepEqual(site.categories.map((c) => [c.id, c.name, c.page]), [
    ['upgrades', '升级', 'upgrades.html'],
    ['time', '时间', 'time.html'],
    ['machines', '机器', 'machines.html'],
    ['extended', '扩展', 'extended.html'],
    ['logistics', '物流', 'logistics.html'],
    ['items', '物品', 'items.html'],
  ]);
  assert.equal(site.basePath, '/jdte-docs/');
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：FAIL，`site.version` 为 `undefined`。

- [ ] **步骤 3：实现**

在 `content/site.yaml` 末尾追加（保留计划 1 已写入的 `basePath`、`source`、`lang`、`icons`、`config`，**不要**改动或重复这些键）：

```yaml
version: 0.6.5.9
nav:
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
categories:
  - { id: upgrades, name: 升级, page: upgrades.html }
  - { id: time, name: 时间, page: time.html }
  - { id: machines, name: 机器, page: machines.html }
  - { id: extended, name: 扩展, page: extended.html }
  - { id: logistics, name: 物流, page: logistics.html }
  - { id: items, name: 物品, page: items.html }
```

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：PASS。

- [ ] **步骤 5：Commit**

```bash
git add content/site.yaml tools/test/content-integrity.test.mjs
git commit -m "feat: 站点版本、导航与分类清单"
```

---

### 任务 5：`content/entries.yaml`（132 个条目）

**文件：**
- 创建：`content/entries.yaml`
- 修改：`tools/test/content-integrity.test.mjs`（追加条目段）

- [ ] **步骤 1：编写失败的测试**

```js
test('entries.yaml 共 132 条且 id 与 names.json 完全一致', () => {
  const entries = yaml.parse(fs.readFileSync(path.join(root, 'content/entries.yaml'), 'utf8'));
  const names = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/names.json'), 'utf8')).entries;
  assert.equal(entries.length, 132);
  assert.deepEqual(entries.map((e) => e.id).sort(), Object.keys(names).sort());
});

test('entries.yaml 每条字段齐备且不写 name', () => {
  for (const e of entries) {
    assert.ok(['block', 'item'].includes(e.kind), e.id);
    assert.ok(['upgrades', 'time', 'machines', 'extended', 'logistics', 'items'].includes(e.category), e.id);
    assert.equal(e.icon, 'auto', e.id);
    assert.ok(typeof e.summary === 'string' && e.summary.length > 0, e.id);
    assert.ok(Array.isArray(e.tags) && e.tags.length >= 2 && e.tags.length <= 4, e.id);
    assert.ok(!('name' in e), e.id + ' 不许手写 name');
    assert.ok(!('config' in e), e.id + ' 的 config 归页面 frontmatter');
    assert.ok(!('meta' in e), e.id + ' 不写 meta');
  }
});

test('entries.yaml 分类计数', () => {
  const count = (c) => entries().filter((e) => e.category === c).length;
  assert.deepEqual(
    ['upgrades', 'time', 'machines', 'extended', 'logistics', 'items'].map(count),
    [32, 9, 25, 28, 13, 25],
  );
});

test('entries.yaml 的 page 指向 83 个不同详情页', () => {
  const pages = entries().filter((e) => e.page).map((e) => e.page);
  assert.equal(pages.length, 128);
  assert.equal(new Set(pages).size, 83);
  for (const p of pages) assert.match(p, /^(upgrades|time|machines|extended|logistics|items)\/[a-z0-9-]+\.html$/);
});

test('entries.yaml 的 4 个无详情页条目与 3 个彩蛋', () => {
  const noPage = entries().filter((e) => !e.page).map((e) => e.id).sort();
  assert.deepEqual(noPage, ['cainiaoyo_fumo', 'life_fluid_block', 'maiqilin_fumo', 'xingye_fumo']);
  const hidden = entries().filter((e) => e.hidden);
  assert.deepEqual(hidden.map((e) => e.id).sort(), ['cainiaoyo_fumo', 'maiqilin_fumo', 'xingye_fumo']);
  for (const e of hidden) assert.equal(e.showWhen, 'showFumoDolls');
});

test('entries.yaml 的顶级徽章条目与 lang 名称一致', () => {
  const names = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/names.json'), 'utf8')).entries;
  const tier = entries().filter((e) => e.tier === 'ultimate').map((e) => e.id).sort();
  assert.deepEqual(tier, Object.keys(names).filter((id) => names[id].startsWith('顶级')).sort());
  assert.equal(tier.length, 6);
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：FAIL，`ENOENT: content/entries.yaml`。

- [ ] **步骤 3：实现 `content/entries.yaml`**

按「条目 id 全集」「条目的特殊属性」「详情页表」写 132 条，数组顺序遵守「`entries.yaml` 数组顺序」一条。字段规则：

- `kind`：id 属于 block 全集写 `block`，属于 item 全集写 `item`。
- `category` / `page`：来自详情页表；跨类条目写 `category: extended` + 基础机器页；4 个无详情页条目不写 `page`。
- `summary`：一句话，≤ 40 个汉字，说明它是什么或做什么。来源优先级：指南对应小节首句 → lang tooltip → 指南标题加上下文。**禁止**保留 tooltip 里的 `%s`（要么换成实际数值，要么改写成不含数值的说法），禁止写「暂无」。
- `tags`：2–4 个短词，取自词表 `机器`、`升级卡`、`存储`、`物流`、`能量`、`流体`、`时间`、`实体`、`自动化`、`物品`、`工具`、`太阳能`、`农业`、`生命`、`矿物`、`战斗`、`彩蛋`、`指南`。词表外的词不要用。
- `icon: auto`、不写 `name`、不写 `config`、不写 `meta`。
- `tier: ultimate` 只给 6 个顶级条目；`hidden: true` + `showWhen: showFumoDolls` 只给 3 个玩偶。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：全部 PASS。

- [ ] **步骤 5：Commit**

```bash
git add content/entries.yaml tools/test/content-integrity.test.mjs
git commit -m "feat: 132 个条目的事实清单"
```

---

### 任务 6：83 个详情页骨架与指南导入

**文件：**
- 创建：`content/pages/{upgrades,time,machines,extended,logistics,items}/*.md`（83 个）
- 修改：`tools/test/content-integrity.test.mjs`（追加页面段）

- [ ] **步骤 1：编写失败的测试**

```js
test('详情页共 83 个且 frontmatter 齐备', () => {
  const pages = listPages().filter((p) => p.frontmatter.layout === 'detail');
  assert.equal(pages.length, 83);
  for (const p of pages) {
    assert.ok(p.frontmatter.title, p.path);
    assert.ok(p.frontmatter.description, p.path);
    assert.ok(p.frontmatter.category, p.path);
    assert.ok(Array.isArray(p.frontmatter.entries) && p.frontmatter.entries.length > 0, p.path);
    assert.equal(p.path.split('/')[0], p.frontmatter.category, p.path);
    const entryIds = new Set(entries().map((e) => e.id));
    for (const id of p.frontmatter.entries) assert.ok(entryIds.has(id), p.path + ' ' + id);
  }
});

test('entries.yaml 的每个 page 都有对应 md 文件', () => {
  for (const e of entries().filter((x) => x.page)) {
    assert.ok(fs.existsSync(path.join(root, 'content/pages', e.page.replace(/\.html$/, '.md'))), e.page);
  }
});

test('73 个切片页恰好一对标记且区域非空，10 个手写页没有标记', () => {
  const pages = listPages();
  const sliced = pages.filter((p) => p.text.includes(GUIDE_START));
  const manual = pages.filter((p) => !p.text.includes(GUIDE_START));
  assert.equal(sliced.length, 73);
  assert.equal(manual.length, 10);
  for (const p of sliced) {
    assert.equal(p.text.split(GUIDE_START).length, 2, p.path);
    assert.equal(p.text.split(GUIDE_END).length, 2, p.path);
    const region = p.text.slice(p.text.indexOf(GUIDE_START) + GUIDE_START.length, p.text.indexOf(GUIDE_END));
    assert.ok(regionProseLength(region) >= MIN_REGION_CHARS, p.path);
  }
  assert.deepEqual(manual.map((p) => p.path).sort(), [
    'items/factory-package.html', 'items/guide.html', 'items/life-fluid-bucket.html',
    'machines/bio-extractor.html', 'machines/charged-lightning-rod.html',
    'upgrades/advanced-essence-conversion-upgrade.html', 'upgrades/mixing-upgrade.html',
    'upgrades/thunderstorm-upgrade.html', 'upgrades/ultimate-essence-conversion-upgrade.html',
    'upgrades/ultimate-mixing-parallel-upgrade.html',
  ].sort());
});

test('页面 config 全部是已知的配置节 id', () => {
  const known = new Set(JSON.parse(fs.readFileSync(path.join(root, 'content/generated/config-index.json'), 'utf8')).sections.map((s) => s.id));
  const pages = listPages();
  for (const p of pages) {
    for (const c of p.frontmatter.config ?? []) assert.ok(known.has(c), p.path + ' ' + c);
  }
});
```

`listPages` / `pageBody` / `pageFrontmatter` / `pageText` / `entries` / `manualPages` 的定义见任务 4 步骤 1 的文件头，任务 6 只追加用例。

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：FAIL，详情页数量为 0。

- [ ] **步骤 3：生成 83 个骨架**

用一次性 `node -e` 脚本按「详情页表」生成，**脚本不落盘**。每个文件的形态：

```markdown
---
title: 容量升级
layout: detail
category: upgrades
entries: [capacity_upgrade]
description: 一句话说明本页内容
---

<!-- guide:start -->
<!-- guide:end -->
```

- 手写页（10 个）不写标记，正文留空（任务 7 填写）。
- 切片页（73 个）只写一对标记，区域留空。
- `config:` 只在「详情页表」列出了配置节时写，值为节 id 数组。
- `title` 用 `names.json` 里的中文名（多条目页用「详情页表」给的标题）。
- `description` ≤ 60 个汉字，来源规则同 `summary`。
- `stats:` 只在指南原文给出精确数值时写，数值必须能在指南里逐字找到；找不到就不写，**不要**编造。

- [ ] **步骤 4：导入指南正文**

```bash
node tools/import-guides.mjs --write
node tools/import-guides.mjs --check
```

预期：`--write` 打印写过的页面数（73）；`--check` 退出码 0。若 `--check` 报错，按报错列出的页面修 `SLICES` 或 `transformBody`，不要手改页面正文。

- [ ] **步骤 5：运行测试验证通过**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：全部 PASS。

- [ ] **步骤 6：Commit**

```bash
git add content/pages tools/test/content-integrity.test.mjs
git commit -m "feat: 83 个详情页骨架并导入 73 条指南切片"
```

---

### 任务 7：手写页正文与结构部件小节

**文件：**
- 修改：10 个手写页（`content/pages/{upgrades,machines,items}/*.md`）
- 修改：3 个切片页追加 `## 结构部件`（`machines/life-synthesis-vat.md`、`machines/large-greenhouse.md`、`machines/large-mineral-extractor.md`，写在 `<!-- guide:end -->` **之后**）
- 修改：`tools/test/content-integrity.test.mjs`（追加手写页段）

- [ ] **步骤 1：编写失败的测试**

```js
test('10 个手写页正文达标且不含占位符', () => {
  for (const p of manualPages()) {
    const body = p.text.slice(p.text.indexOf('---', 3) + 3);
    assert.ok(regionProseLength(body) >= 80, p.path);
    for (const bad of ['%s', 'TODO', '待补', 'XXX']) assert.ok(!body.includes(bad), p.path + ' ' + bad);
    for (const d of ['<RecipeFor', '<ItemImage', '<BlockImage', '<ItemIcon', '<ItemGrid', '<SubPages']) {
      assert.ok(!body.includes(d), p.path + ' ' + d);
    }
    assert.ok(!body.includes('<img'), p.path + ' 手写页不插图');
  }
});

test('3 个结构部件小节存在且有正文', () => {
  for (const p of ['machines/life-synthesis-vat.html', 'machines/large-greenhouse.html', 'machines/large-mineral-extractor.html']) {
    const text = pageText(p);
    const tail = text.slice(text.indexOf(GUIDE_END) + GUIDE_END.length);
    assert.ok(tail.includes('## 结构部件'), p);
    assert.ok(regionProseLength(tail) >= 40, p);
  }
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：FAIL，手写页正文字数不足。

- [ ] **步骤 3：实现**

- 10 个手写页：只写「手写页事实表」列出的事实，每页 ≥ 80 个非空白字符，段落 + 必要列表，不写配方、不写配置项、不插图。表里没列的细节不要凭印象补；确实需要写但查不到依据的，写「官方暂未提供说明」。
- `## 结构部件`：说明该结构部件是「大型机器的多方块结构件，需按指南给出的结构摆放」，并写出对应条目的中文名（来自 `names.json`）与所属机器名。查不到结构细节时只写这一句通用说明，不编造方块数量。
- 写完逐页 `git diff` 自查：有没有把 `%s` 抄进来、有没有编造数值。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：全部 PASS。

- [ ] **步骤 5：Commit**

```bash
git add content/pages
git commit -m "docs: 手写 10 个详情页正文与 3 个结构部件小节

事实来源：zh_cn.json 的条目名与 tooltip、fluid-mixer.md「混合升级与并行」、
infusion-machine.md「生命流体蜜蜂」、life-extractor.md、factory-packer.md「打包/放置」、
upgrades.md「精华转化升级」、crafting-patterns.md、data/jdte/recipe/bio_extractor/*.json。"
```

### 任务 8：11 个站点页

**文件：**
- 创建：`content/pages/{index,docs,upgrades,time,machines,extended,logistics,items,config,changelog,404}.md`
- 修改：`tools/test/content-integrity.test.mjs`（追加站点页段）

- [ ] **步骤 1：编写失败的测试**

```js
test('站点页共 11 个且 layout 与路径匹配', () => {
  const site = listPages().filter((p) => p.frontmatter.layout !== 'detail');
  assert.deepEqual(site.map((p) => p.path + ':' + p.frontmatter.layout).sort(), [
    '404.html:doc', 'changelog.html:changelog', 'config.html:config', 'docs.html:doc',
    'extended.html:category', 'index.html:home', 'items.html:category', 'logistics.html:category',
    'machines.html:category', 'time.html:category', 'upgrades.html:category',
  ].sort());
});

test('分类页有分类说明', () => {
  for (const p of listPages().filter((x) => x.frontmatter.layout === 'category')) {
    assert.ok(regionProseLength(p.body) >= 60, p.path);
    assert.ok(p.frontmatter.description, p.path);
  }
});

test('config.html 写明三个配置文件路径与作用域', () => {
  const body = pageBody('config.html');
  for (const s of [
    'config/jdte/jdte.toml', 'COMMON',
    'config/jdte/time-accelerator-local.toml', 'CLIENT',
    'world/serverconfig/jdte/time-accelerator-server.toml', 'SERVER',
  ]) assert.ok(body.includes(s), s);
});

test('docs.html 写明运行环境与可选依赖', () => {
  const body = pageBody('docs.html');
  for (const s of ['1.21.1', '21.1.216', '1.5.7', 'Java 21', '19.2.17', '1.21.1-13.13.5', '9.0.0']) {
    assert.ok(body.includes(s), s);
  }
});

test('index.html 写明版本与运行环境', () => {
  const body = pageBody('index.html');
  for (const s of ['0.6.5.9', '1.21.1', '21.1.216', '1.5.7']) assert.ok(body.includes(s), s);
});

test('404 页含搜索表单与 6 个分类入口', () => {
  const body = pageBody('404.html');
  assert.ok(body.includes('action="/jdte-docs/index.html"'), '表单指向带 basePath 的首页');
  assert.ok(body.includes('name="q"'), '查询参数名 q');
  for (const href of ['upgrades.html', 'time.html', 'machines.html', 'extended.html', 'logistics.html', 'items.html']) {
    assert.ok(body.includes(href), href);
  }
});

test('站点页 stats 数值与生成快照一致', () => {
  const meta = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/meta.json'), 'utf8'));
  const recipes = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/recipes.json'), 'utf8'));
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/config-index.json'), 'utf8'));
  const total = Object.values(recipes.byEntry).flat().length + recipes.machine.length + recipes.unassigned.length;
  const stat = (page, label) => pageFrontmatter(page).stats.find((s) => s.label === label).value;
  assert.equal(stat('index.html', '当前版本'), meta.modVersion);
  assert.equal(stat('index.html', '条目'), 132);
  assert.equal(stat('index.html', '配方'), total);
  assert.equal(stat('index.html', '配置项'), cfg.stats.options);
  assert.equal(stat('config.html', '配置文件'), cfg.files.length);
  assert.equal(stat('config.html', '配置节'), cfg.stats.sections);
  assert.equal(stat('config.html', '配置项'), cfg.stats.options);
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：FAIL，站点页数量为 0。

- [ ] **步骤 3：实现**

先读 `tools/build.mjs` 里写出 `404.html` 的那段，确认 `is404` 是按 `page.path === '404.html'` 判定还是按 frontmatter 标志判定：

- 按路径判定：`404.md` 的 frontmatter 只写 `title` 与 `layout: doc`。
- 按 frontmatter 标志判定：额外写上那个标志键，值与生成器的判断一致。

**不要**写生成器不认识的 frontmatter 键。

正文按「站点页表」写：

- `index.html`：`layout: home`，一句话定位 + 运行环境（MC 1.21.1 `[1.21,1.22)`、NeoForge 21.1.216+、Just Dire Things 1.5.7+、Java 21）+ 6 个分类入口 + 配置与更新日志入口；`stats` 四项（当前版本 / 条目 / 配方 / 配置项）。
- `docs.html`：`layout: doc`，安装步骤、依赖表（必需四项 + 可选四项）、配置入口、更新日志入口、6 个分类入口。**不写**具体版本号列表（更新日志页负责）。
- 6 个分类页：`layout: category`，`category` 等于分类 id，分类说明 ≥ 60 个非空白字符（这个分类装什么、条目数、怎么找）。筛选按钮组、`items.html` 的 `config`、升级总览表由任务 9、任务 10 写入，本任务不写。
- `config.html`：`layout: config`，三个配置文件的路径、作用域、加载时机、改动后何时生效；`stats` 三项（配置文件 / 配置节 / 配置项）。
- `changelog.html`：`layout: changelog`，一句导语说明这里按版本倒序列出全部发行说明。
- `404.html`：`layout: doc`，一句说明 + 搜索表单 + 6 个分类入口。表单用原始 HTML（`marked` 会原样透传）：

```html
<form class="search-form" action="/jdte-docs/index.html" method="get">
  <input type="search" name="q" placeholder="搜索条目、机器或配置项" aria-label="搜索">
  <button type="submit">搜索</button>
</form>
```

  `action` 里的 `/jdte-docs/` 必须与 `site.yaml` 的 `basePath` 逐字一致（原始 HTML 不经过 `marked-ext` 的 `basePath` 补全）。分类入口用 Markdown 链接写（`[升级](upgrades.html)`）。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/content-integrity.test.mjs
```

预期：全部 PASS。

- [ ] **步骤 5：Commit**

```bash
git add content/pages
git commit -m "feat: 11 个站点页（首页、文档、6 个分类页、配置、更新日志、404）"
```

---

### 任务 9：分类页筛选与页面级配置表

**文件：**
- 修改：`tools/lib/templates.mjs`（`entryCard` 增加 `data-has-page`）
- 修改：`tools/build.mjs`（`category` 页在卡片网格之后追加页面级 `config` 表）
- 修改：`js/site.js`（新增两个纯函数导出 + DOM 装配）
- 修改：`css/site.css`（筛选按钮与 `data-filtered-out` 样式）
- 修改：`content/pages/{upgrades,time,machines,extended,logistics,items}.md`（按钮组；`items.md` 另加 `config`）
- 修改：`tools/test/templates.test.mjs`、`tools/test/site-js.test.mjs`、`tools/test/content-integrity.test.mjs`，以及计划 3 的构建测试文件（任务开始时用 `ls tools/test` 确认文件名——它是断言 `search-index.json` 或 `404.html` 的那个）

**新增导出（`js/site.js`，既有导出保持不变）：**

```js
export function filterCards(cards, mode)   // cards: Array<{ hasPage: boolean }>，mode: 'all' | 'page' | 'no-page'
export function applyFilter(grid, mode)    // DOM：按 data-has-page 给 .card-grid 的直接子元素加/去 data-filtered-out
```

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/site-js.test.mjs
test('filterCards 按是否有独立页筛选', () => {
  const cards = [{ hasPage: true }, { hasPage: false }, { hasPage: true }];
  assert.equal(filterCards(cards, 'all').length, 3);
  assert.deepEqual(filterCards(cards, 'page'), [cards[0], cards[2]]);
  assert.deepEqual(filterCards(cards, 'no-page'), [cards[1]]);
  assert.deepEqual(filterCards(cards, 'bogus'), cards, '未知模式按全部处理');
});

// tools/test/templates.test.mjs
test('entryCard 输出 data-has-page', () => {
  const withPage = entryCard({ entry: { id: 'alpha', name: '甲', page: 'machines/a.html' }, base: '/b/', iconFile: '', categoryPage: 'machines.html' });
  assert.ok(withPage.includes('data-has-page="true"'));
  const noPage = entryCard({ entry: { id: 'delta', name: '丁', page: undefined }, base: '/b/', iconFile: '', categoryPage: 'items.html' });
  assert.ok(noPage.includes('data-has-page="false"'));
});

// tools/test/content-integrity.test.mjs
test('6 个分类页都有筛选按钮组', () => {
  for (const p of listPages().filter((x) => x.frontmatter.layout === 'category')) {
    for (const mode of ['all', 'page', 'no-page']) assert.ok(p.body.includes('data-filter="' + mode + '"'), p.path + ' ' + mode);
    for (const label of ['全部', '有独立页', '无独立页']) assert.ok(p.body.includes(label), p.path + ' ' + label);
  }
});

test('items.html 认领 common/content', () => {
  assert.deepEqual(pageFrontmatter('items.html').config, ['common/content']);
});
```

构建测试追加一个用例：`items.html` 的输出里出现 `<details class="config-section">` 且包含 `showFumoDolls`；其余 5 个分类页的输出里不出现 `config-section`。

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/site-js.test.mjs tools/test/templates.test.mjs tools/test/content-integrity.test.mjs
```

预期：FAIL，`filterCards is not a function`、`data-has-page` 缺失、按钮组缺失。

- [ ] **步骤 3：实现**

**`templates.mjs`**：`entryCard` 在 `<a class="card"` 上加 `data-has-page="true"`（`entry.page` 存在）或 `data-has-page="false"`。不改动其余属性与 `card-hidden` 包裹逻辑。

**`build.mjs`**：`layout: category` 的页面在 `categoryGrid` 之后，若 `page.frontmatter.config` 非空则逐节追加 `configTable({ section, base })`。`search-index.json` 里配置节的索引项仍然是 `config.html#<file>-<section>`，分类页不新增索引项。`categoryGrid` 的 `categoryPage` 参数继续传。

**`js/site.js`**：
- `filterCards` 是纯函数，不碰 DOM。
- `applyFilter(grid, mode)`：对 `grid.children` 的每个元素，读 `el.querySelector('[data-has-page]')` 的 `dataset.hasPage`（卡片被 `card-hidden` 包裹时读内层 `<a>`），按 `mode` 加或去 `data-filtered-out`。**不要**改 `hidden` 属性——`card-hidden` 的 `hidden` 由 `showWhen` 开关控制，两者互不干扰。
- DOM 装配写在既有的 `if (typeof document !== 'undefined') { … }` 块里：监听 `[data-filter]` 点击，切换 `aria-pressed`，调用 `applyFilter`，并把当前模式写进 `location.hash`（`#filter=page`），刷新后按 hash 复原。模块顶层不得访问 `document` / `window` / `localStorage`。

**`css/site.css`**：在「组件」段追加 `.card-filter`（按钮组横排、当前项高亮、窄屏换行）与 `.card-grid [data-filtered-out] { display: none; }`。颜色只用既有 CSS 变量；不要动 `.card-hidden[hidden]`。

**6 个分类页正文**（写在分类说明之后）：

```html
<div class="card-filter" role="group" aria-label="筛选条目">
  <button type="button" data-filter="all" aria-pressed="true">全部</button>
  <button type="button" data-filter="page" aria-pressed="false">有独立页</button>
  <button type="button" data-filter="no-page" aria-pressed="false">无独立页</button>
</div>
```

`items.md` 的 frontmatter 加 `config: [common/content]`。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/*.test.mjs
```

预期：全部 PASS（含计划 1–3 的既有测试）。

- [ ] **步骤 5：Commit**

```bash
git add tools/lib/templates.mjs tools/build.mjs js/site.js css/site.css content/pages tools/test
git commit -m "feat: 分类页条目筛选与页面级配置表

分类页新增「全部 / 有独立页 / 无独立页」筛选；category 布局在卡片网格后渲染页面级 config，
items.html 认领 common/content。"
```

### 任务 10：升级卡可排序总览表

**文件：**
- 修改：`content/pages/upgrades.md`（表格）
- 修改：`js/site.js`（排序纯函数 + DOM 装配）
- 修改：`css/site.css`（`table.sortable` 样式）
- 修改：`tools/test/site-js.test.mjs`、`tools/test/content-integrity.test.mjs`

**新增导出：**

```js
export function sortRows(rows, columnIndex, direction)   // rows: string[][]；direction: 'asc' | 'desc'
export function toggleSort(state, column)                // state: { column, direction }
```

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/site-js.test.mjs
test('sortRows 文本列按中文排序', () => {
  const rows = [['乙', 'x'], ['甲', 'y'], ['丙', 'z']];
  const asc = sortRows(rows, 0, 'asc').map((r) => r[0]);
  assert.deepEqual(asc, ['丙', '甲', '乙'].sort((a, b) => a.localeCompare(b, 'zh-Hans-CN')));
  assert.deepEqual(sortRows(rows, 0, 'desc').map((r) => r[0]), [...asc].reverse());
});

test('sortRows 数值列按数值排序', () => {
  const rows = [['a', '8'], ['b', '2147483647'], ['c', '1']];
  assert.deepEqual(sortRows(rows, 1, 'asc').map((r) => r[0]), ['c', 'a', 'b']);
  assert.deepEqual(sortRows(rows, 1, 'desc').map((r) => r[0]), ['b', 'a', 'c']);
});

test('sortRows 破折号行始终排在最后', () => {
  const rows = [['a', '—'], ['b', '1']];
  assert.deepEqual(sortRows(rows, 1, 'asc').map((r) => r[0]), ['b', 'a']);
  assert.deepEqual(sortRows(rows, 1, 'desc').map((r) => r[0]), ['b', 'a']);
});

test('sortRows 不修改入参', () => {
  const rows = [['b'], ['a']];
  sortRows(rows, 0, 'asc');
  assert.deepEqual(rows, [['b'], ['a']]);
});

test('toggleSort 同列翻转方向、换列重置升序', () => {
  assert.deepEqual(toggleSort({ column: 0, direction: 'asc' }, 0), { column: 0, direction: 'desc' });
  assert.deepEqual(toggleSort({ column: 0, direction: 'desc' }, 0), { column: 0, direction: 'asc' });
  assert.deepEqual(toggleSort({ column: 0, direction: 'desc' }, 2), { column: 2, direction: 'asc' });
});

// tools/test/content-integrity.test.mjs
test('upgrades.html 总览表 32 行 4 列', () => {
  const body = pageBody('upgrades.html');
  assert.ok(body.includes('data-sortable'));
  for (const h of ['升级', '效果', '上限', '适用机器']) assert.ok(body.includes('>' + h + '</th>'), h);
  const tbody = body.slice(body.indexOf('<tbody>'), body.indexOf('</tbody>'));
  assert.equal((tbody.match(/<tr>/g) || []).length, 32);
  const names = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/names.json'), 'utf8')).entries;
  for (const e of entries().filter((x) => x.category === 'upgrades')) {
    assert.ok(body.includes('>' + names[e.id] + '</td>'), e.id);
  }
  assert.ok(!body.includes('%s'));
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/site-js.test.mjs tools/test/content-integrity.test.mjs
```

预期：FAIL，`sortRows is not a function`、表格缺失。

- [ ] **步骤 3：实现**

**`content/pages/upgrades.md`**：在分类说明与筛选按钮组之后追加原始 HTML 表格（Markdown 表格无法携带 `data-*`）：

```html
<table class="sortable" data-sortable>
  <thead>
    <tr>
      <th scope="col" data-sort="0">升级</th>
      <th scope="col" data-sort="1">效果</th>
      <th scope="col" data-sort="2">上限</th>
      <th scope="col" data-sort="3">适用机器</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>容量升级</td><td>…</td><td>1</td><td>通用</td></tr>
    <!-- 共 32 行 -->
  </tbody>
</table>
```

32 行 = 30 张升级卡 + 2 种升级存储器（`upgrades` 分类的全部条目）。各列取值规则：

- **升级**：`names.json` 的中文名。
- **效果**：一句话，来自指南对应小节首句或 lang tooltip；**不得**保留 `%s`，不得写「暂无」。
- **上限**：单台机器可安装张数上限；指南或 lang 未给出时写 `—`。
- **适用机器**：专属机器的中文名（来自 `names.json`），通用升级写 `通用`；查不到时写 `—`。

**`js/site.js`**：
- `sortRows` 返回新数组，不改入参。比较规则：先取出该列文本，`—` 视为「无值」，无值行在 `asc` 与 `desc` 下都排在末尾；其余行若整列都能解析为数字则按数值比较，否则 `a.localeCompare(b, 'zh-Hans-CN')`；`desc` 只反转有值行的顺序。
- `toggleSort(state, column)`：`column === state.column` 时翻转 `direction`，否则返回 `{ column, direction: 'asc' }`。
- DOM 装配写在 `if (typeof document !== 'undefined')` 块里：点击 `[data-sort]` 表头 → `toggleSort` → 重排 `tbody` 行 → 更新表头 `aria-sort`（`ascending` / `descending` / `none`）。

**`css/site.css`**：`table.sortable` 边框、表头可点击光标、`[aria-sort="ascending"]` 与 `[aria-sort="descending"]` 的排序箭头（用 CSS 伪元素，不引入图片或字体文件）、窄屏横向滚动。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/*.test.mjs
```

预期：全部 PASS。

- [ ] **步骤 5：Commit**

```bash
git add content/pages/upgrades.md js/site.js css/site.css tools/test
git commit -m "feat: 升级卡可排序总览表（32 行 4 列）"
```

---

### 任务 11：配置项中文名补写与机器配方 id 修订

**文件：**
- 修改：`content/config-overrides.yaml`
- 修改：`tools/lib/recipes.mjs`
- 修改：`tools/test/recipes.test.mjs`
- 修改：`docs/superpowers/plans/2026-12-09-jdte-extractors-and-snapshot.md`（追加「## 修订」小节）

- [ ] **步骤 1：编写失败的测试**

```js
// tools/test/recipes.test.mjs 追加
test('机器配方 id 唯一且带子目录前缀', () => {
  const r = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/recipes.json'), 'utf8'));
  assert.equal(new Set(r.machine.map((m) => m.id)).size, r.machine.length);
  assert.ok(r.machine.some((m) => m.id === 'bio_factory/cow'));
  assert.ok(r.machine.some((m) => m.id === 'bio_extractor/cow'));
  assert.ok(r.machine.every((m) => !m.id.includes('.json')));
});

test('机器配方 file 与 id 同源', () => {
  const r = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/recipes.json'), 'utf8'));
  for (const m of r.machine) assert.equal(m.file, 'data/jdte/recipe/' + m.id + '.json');
});
```

```js
// tools/test/content-integrity.test.mjs 追加
test('配置快照没有缺失中文名的选项', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/config-index.json'), 'utf8'));
  assert.equal(cfg.stats.missingName, 0);
  const missing = cfg.sections.flatMap((s) => s.options.filter((o) => o.nameSource === 'missing').map((o) => s.id + '.' + o.key));
  assert.deepEqual(missing, []);
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/recipes.test.mjs tools/test/content-integrity.test.mjs
```

预期：FAIL，`machine` 的 id 有重复（12 个重名 basename）、`missingName` 大于 0。

- [ ] **步骤 3：修订 `tools/lib/recipes.mjs`**

`machine[].id` 与 `unassigned[].id` 改为**相对 `data/jdte/recipe/` 的路径**（去掉 `.json`，保留子目录，例如 `bio_factory/cow`、`ae_extraction_upgrade_apply`），`file` 同步为 `data/jdte/recipe/<id>.json`。`byEntry` 的键保持为条目 id 不变，`type`、`kind`、排序规则与 `result` 解析都不动。同步更新 `tools/test/recipes.test.mjs` 里受 id 形状影响的既有断言（只改 id/file 形状，不改 `type`、数量与 `unassigned.length === 0` 断言）。

- [ ] **步骤 4：补写 `content/config-overrides.yaml`**

先看 `content/generated/config-index.json` 里 `nameSource: 'missing'` 的全部选项（按节分组）。对每一个：打开 `D:/mc-mod/JDTE/src/main/java/com/jdte/setup/config/` 下对应的配置类，读该 `define*` 调用的 `comment(...)` 英文注释，译成中文名写进 overrides；注释里没有可译信息的，用配置项作用的中性描述（例如「实体加速倍率上限」），不要写英文键名当名字。

overrides 的结构沿用计划 1 任务 7 定义的形状（`common/<节>.options.<键>.name` 与 `.desc`）。补完后重跑：

```bash
node tools/extract.mjs
node tools/extract.mjs --check
```

预期：`--check` 退出码 0，打印的 `missingName` 为 0。计划 1 原文预期缺失项全部属于 `common/entityAccelerator`；若实际还出现在 `common/mineralExtractor` 或 `common/timeAccelerator`，按实际补齐，并在下一步的修订说明里写明。

- [ ] **步骤 5：追加计划 1 的修订小节**

在 `docs/superpowers/plans/2026-12-09-jdte-extractors-and-snapshot.md` 末尾追加：

```markdown
## 修订（由内容计划补写）

- `tools/lib/recipes.mjs`：`machine[].id` / `unassigned[].id` 由 basename 改为相对 `data/jdte/recipe/` 的路径（去 `.json`）。原因：12 个重名 basename（chicken ×3、cow ×2、goat ×2、mooshroom ×2、sheep ×2、sniffer ×2、beetroot ×2、carrot ×2、melon ×2、potato ×2、pumpkin ×2、wheat ×2）导致 id 不唯一。`byEntry` 的键不变。
- `content/config-overrides.yaml`：补齐全部 `nameSource: 'missing'` 选项的中文名，重跑 `node tools/extract.mjs` 后 `stats.missingName` 为 0；实际缺失项分布在哪些节，以 `config-index.json` 为准。
```

- [ ] **步骤 6：运行测试验证通过**

```bash
node --test tools/test/*.test.mjs
node tools/import-guides.mjs --check
```

预期：全部 PASS，`--check` 退出码 0。

- [ ] **步骤 7：Commit**

```bash
git add tools/lib/recipes.mjs tools/test/recipes.test.mjs content/config-overrides.yaml content/generated docs/superpowers/plans/2026-12-09-jdte-extractors-and-snapshot.md
git commit -m "fix: 机器配方 id 改为相对路径并补齐配置项中文名"
```

### 任务 12：校验规则 12–17 与内容不变量

**文件：**
- 修改：`tools/validate.mjs`（新增规则 12–17 与一条警告）
- 修改：`tools/test/validate.test.mjs`（正例 + 每条规则的反例）
- 修改：`tools/test/fixtures/site/`（补齐让 fixture 满足新规则的最小内容）
- 修改：`tools/test/content-integrity.test.mjs`（追加发布与全局不变量）

**新增规则（`validate({ root })` 的 `errors`）：**

| 编号 | 规则 |
| --- | --- |
| 12 | `config-index.json` 的每个 section id 至少被一个 `content/pages/**.md` 的 frontmatter `config` 声明 |
| 13 | `config.html` 正文必须出现 `config-index.json` 里每个 file 的 `path` 与 `scope` |
| 14 | `config.html` 必须为每个 section 输出 `id="<file>-<section>"` 锚点；三份 `timeAccelerator`（`common/`、`client/`、`server/`，若存在）必须各有独立锚点，不得合并 |
| 15 | `site.yaml` 的 `version` 等于 `content/generated/meta.json` 的 `modVersion` |
| 16 | 详情页 prev/next 链：恰好一个详情页没有 prev、恰好一个没有 next；沿 next 遍历不重复地覆盖 `content/pages` 里全部 `layout: detail` 页面；任何 prev/next 目标不等于当前页 |
| 17 | 输出目录 `machines/*.html` 的文件名集合等于 `content/pages/machines/*.md` 推导的集合（两边都为空也算通过） |

**新增警告（只进 `warnings`，不进 `errors`）：** `descSource: 'none'` 的配置项数量。

- [ ] **步骤 1：编写失败的测试**

`tools/test/validate.test.mjs` 追加。若计划 3 已建该文件，把下面这段辅助函数加到它的 import 之后（不要重复 import 已有的模块）：

```js
import os from 'node:os';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate } from '../validate.mjs';

const fixtureRoot = path.join(path.dirname(fileURLToPath(import.meta.url)), 'fixtures', 'site');
const cloneFixture = () => {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'jdte-validate-'));
  fs.cpSync(fixtureRoot, tmp, { recursive: true });
  return tmp;
};
const rewriteFile = (dir, rel, fn) => {
  const f = path.join(dir, rel);
  fs.writeFileSync(f, fn(fs.readFileSync(f, 'utf8')));
};
```

然后追加一条「fixture 站点通过全部规则」的用例，以及每条规则一个反例用例（复制 fixture 到临时目录后破坏一处）：

```js
test('规则 12：配置节无人认领时报错', () => {
  const tmp = cloneFixture();
  const file = path.join(tmp, 'content/pages/detail.md');
  fs.writeFileSync(file, fs.readFileSync(file, 'utf8').replace(/^config:.*$/m, ''));
  const { errors } = validate({ root: tmp });
  assert.ok(errors.some((e) => e.includes('common/alphaSection') && e.includes('未被任何页面认领')));
});

test('规则 13：config.html 缺少配置文件路径时报错', () => {
  const tmp = cloneFixture();
  rewriteFile(tmp, 'config.html', (s) => s.replace('config/jdte/jdte.toml', '某个路径'));
  const { errors } = validate({ root: tmp });
  assert.ok(errors.some((e) => e.includes('config/jdte/jdte.toml')));
});

test('规则 14：缺少配置节锚点时报错', () => {
  const tmp = cloneFixture();
  rewriteFile(tmp, 'config.html', (s) => s.replace('id="common-alphaSection"', 'id="x"'));
  const { errors } = validate({ root: tmp });
  assert.ok(errors.some((e) => e.includes('common-alphaSection')));
});

test('规则 15：站点版本与快照不一致时报错', () => {
  const tmp = cloneFixture();
  rewriteFile(tmp, 'content/site.yaml', (s) => s.replace(/version: .*/, 'version: 9.9.9'));
  const { errors } = validate({ root: tmp });
  assert.ok(errors.some((e) => e.includes('modVersion')));
});

test('规则 16：prev/next 链断裂时报错', () => {
  const tmp = cloneFixture();
  rewriteFile(tmp, 'detail.html', (s) => s.replace(/rel="next"[^>]*href="[^"]*"/, 'rel="next" href="missing.html"'));
  const { errors } = validate({ root: tmp });
  assert.ok(errors.some((e) => e.includes('prev/next')));
});

test('规则 17：输出目录残留旧机器页时报错', () => {
  const tmp = cloneFixture();
  fs.writeFileSync(path.join(tmp, 'machines/ghost.html'), '<!doctype html><html><body>旧页</body></html>');
  const { errors } = validate({ root: tmp });
  assert.ok(errors.some((e) => e.includes('machines/ghost.html')));
});

test('descSource none 只产生警告', () => {
  const { errors, warnings } = validate({ root: fixtureRoot });
  assert.ok(!errors.some((e) => e.includes('descSource')));
  assert.ok(warnings.some((w) => w.includes('descSource')));
});
```

`content-integrity.test.mjs` 追加：

```js
test('29 篇发行说明与源文件逐字节一致', () => {
  const src = 'D:/mc-mod/JDTE/docs/releases';
  const dst = path.join(root, 'content/releases');
  const srcFiles = fs.readdirSync(src).filter((f) => f.endsWith('.md')).sort();
  assert.equal(srcFiles.length, 29);
  assert.deepEqual(fs.readdirSync(dst).filter((f) => f.endsWith('.md')).sort(), srcFiles);
  for (const f of srcFiles) {
    assert.equal(fs.readFileSync(path.join(dst, f)).equals(fs.readFileSync(path.join(src, f))), true, f);
  }
});

test('所有页面正文不含占位符与 TODO', () => {
  for (const p of listPages()) {
    for (const bad of ['TODO', '待补', 'XXX', '%s']) assert.ok(!p.body.includes(bad), p.path + ' ' + bad);
  }
});

test('页面 stats 项格式合法', () => {
  for (const p of listPages()) {
    for (const s of p.frontmatter.stats ?? []) {
      assert.ok(['number', 'string'].includes(typeof s.value), p.path);
      assert.ok(typeof s.label === 'string' && s.label.length > 0, p.path);
    }
  }
});

test('每个配置节恰好被一个页面认领', () => {
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'content/generated/config-index.json'), 'utf8'));
  const owners = new Map();
  for (const p of listPages()) {
    for (const c of p.frontmatter.config ?? []) owners.set(c, [...(owners.get(c) ?? []), p.path]);
  }
  for (const s of cfg.sections) assert.equal(owners.get(s.id)?.length ?? 0, 1, s.id);
  assert.equal(owners.size, 32);
});
```

- [ ] **步骤 2：运行测试验证失败**

```bash
node --test tools/test/validate.test.mjs tools/test/content-integrity.test.mjs
```

预期：FAIL，新规则未实现（反例用例不报错）、发行说明目录不存在。

- [ ] **步骤 3：实现 `tools/validate.mjs` 的规则 12–17**

规则全部**数据驱动**（读 `config-index.json`、`content/pages`、输出目录），不要写死 32、83、132 这类数字——真实数字由 `content-integrity.test.mjs` 固定。规则 16 解析已构建详情页里的 prev/next 链接（`rel="prev"` 与 `rel="next"`），按 `content/pages` 的 detail 页面集合校验覆盖与去重。规则 17 只比对文件名集合，不比对内容。

**同时补齐 fixture**：让 `tools/test/fixtures/site/` 满足新规则——给拥有配置节的页面 frontmatter 加 `config`、在 fixture 的 `config.html` 写上配置文件路径与作用域、给 fixture 的 `config.html` 加配置节锚点、让 fixture 的 `site.yaml` `version` 等于 fixture `meta.json` 的 `modVersion`、确认 fixture 详情页的 prev/next 链完整、确认 fixture 输出目录没有 `content/pages/machines` 之外的机器页。改动要最小，不要往 fixture 里塞真实内容。

- [ ] **步骤 4：运行测试验证通过**

```bash
node --test tools/test/validate.test.mjs tools/test/content-integrity.test.mjs
```

预期：全部 PASS。

- [ ] **步骤 5：Commit**

```bash
git add tools/validate.mjs tools/test/validate.test.mjs tools/test/fixtures/site tools/test/content-integrity.test.mjs
git commit -m "feat: 校验规则 12-17（配置认领、配置页锚点、版本一致、导航链、旧页残留）"
```

### 任务 13：发行说明、旧站清理、全量构建与本地验收

**文件：**
- 创建：`content/releases/*.md`（29 个，逐字节复制）
- 创建：`README.md`
- 删除：`index.html`、`docs.html`、`machines/`、`css/{docs.css,machine.css,style.css,vitepress.css}`、`js/{docs.js,machine.js,main.js,vitepress.js}`
- 修改：`tools/test/content-integrity.test.mjs`（追加 README 段）

- [ ] **步骤 1：复制 29 篇发行说明**

```powershell
New-Item -ItemType Directory -Force content/releases | Out-Null
Copy-Item D:/mc-mod/JDTE/docs/releases/*.md content/releases/
(Get-ChildItem content/releases -Filter *.md).Count
```

预期：`29`。逐字节复制，不改内容、不改换行符。

- [ ] **步骤 2：删除旧站文件**

先确认待删路径都存在，再删：

```powershell
Get-ChildItem index.html, docs.html, machines, css/docs.css, css/machine.css, css/style.css, css/vitepress.css, js/docs.js, js/machine.js, js/main.js, js/vitepress.js | Select-Object -ExpandProperty FullName
Remove-Item index.html, docs.html, machines, css/docs.css, css/machine.css, css/style.css, css/vitepress.css, js/docs.js, js/machine.js, js/main.js, js/vitepress.js -Recurse -Force
```

**保留** `css/site.css`、`js/site.js`、`assets/`、`content/`、`tools/`、`docs/`。删完 `machines/` 目录后，规则 17 才会通过。

- [ ] **步骤 3：写 `README.md`**

≤ 40 行，内容：站点地址（`https://rulanup.github.io/jdte-docs/`）、目录结构（`content/` 为源、`tools/` 为脚本、`assets/icons/` 为图标、根目录为构建产物）、四条命令（`node tools/extract.mjs`、`node tools/import-guides.mjs --write`、`node tools/build.mjs`、`node tools/validate.mjs`）、本地验收（`node tools/serve.mjs --port 4173`）、指南正文改写规则（改 `content/pages` 的标记区域后必须重跑 `--check`）。

同时在 `content-integrity.test.mjs` 追加：

```js
test('README 写明四条命令', () => {
  const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
  for (const cmd of ['node tools/extract.mjs', 'node tools/import-guides.mjs --write', 'node tools/build.mjs', 'node tools/validate.mjs']) {
    assert.ok(readme.includes(cmd), cmd);
  }
  assert.ok(readme.split('\n').length <= 40, 'README 不超过 40 行');
});
```

- [ ] **步骤 4：全量构建与校验**

```powershell
node tools/extract.mjs
node tools/import-guides.mjs --check
node tools/build.mjs
node tools/validate.mjs
node --test tools/test/*.test.mjs
```

预期：`--check` 退出码 0；`validate` 打印 `0 errors`（warnings 允许存在）；测试全绿。任一步失败就按 `systematic-debugging` 定位，修完**重跑全部四步**，不要跳过 `validate`。

- [ ] **步骤 5：本地验收（`curl.exe`）**

```powershell
$proc = Start-Process node -ArgumentList 'tools/serve.mjs','--port','4173' -PassThru
```

| 请求 | 预期 |
| --- | --- |
| `curl.exe -s -o NUL -w "%{http_code}" http://127.0.0.1:4173/jdte-docs/` | `200` |
| `curl.exe -s -o NUL -w "%{http_code}" http://127.0.0.1:4173/jdte-docs/css/site.css` | `200` |
| `curl.exe -s http://127.0.0.1:4173/jdte-docs/index.html` | 含 `0.6.5.9` |
| `curl.exe -s http://127.0.0.1:4173/jdte-docs/upgrades.html` | 含 `data-sortable` 与 32 个 `<tr>` |
| `curl.exe -s http://127.0.0.1:4173/jdte-docs/machines/bio-crusher.html` | 含 `id="advanced_bio_crusher"` |
| `curl.exe -s http://127.0.0.1:4173/jdte-docs/items.html` | 含 `data-filter="no-page"` 与 `data-show-when="showFumoDolls"` |
| `curl.exe -s -o NUL -w "%{http_code}" http://127.0.0.1:4173/jdte-docs/a/b/c.html` | `404`，响应体含 `data-404="true"` |
| `curl.exe -s -o NUL -w "%{http_code} %{redirect_url}" http://127.0.0.1:4173/` | `301` 且跳到 `/jdte-docs/` |

- [ ] **步骤 6：本地交互验收（Lightpanda）**

用 Lightpanda 打开 `http://127.0.0.1:4173/jdte-docs/upgrades.html` 与 `http://127.0.0.1:4173/jdte-docs/items.html`，逐项确认并记录结果：

1. 点击「无独立页」后，可见卡片数变为 4（3 个玩偶 + `life_fluid_block`）；点「全部」恢复。
2. 点击「上限」表头后 `tbody` 行序改变，再点一次顺序反转；「—」行始终在末尾。
3. 搜索框输入「粉碎」后结果非空，点击结果跳到对应详情页锚点。
4. 点击主题切换按钮后 `data-theme` 改变。
5. 视口宽度设为 640 时侧边栏收进抽屉并可展开。

验收完关掉服务：

```powershell
Stop-Process -Id $proc.Id
```

- [ ] **步骤 7：Commit**

```powershell
git add -A
git commit -m "feat: 发布内容与构建产物

导入 29 篇发行说明、删除旧站文件、生成全部页面并通过校验（0 errors）。"
```

---

### 任务 14：推送与线上验收

**文件：** 无代码改动（验收发现问题就回到对应任务修复，再重跑任务 13 的步骤 4–6）

- [ ] **步骤 1：推送前确认**

```powershell
git status --porcelain
git log --oneline origin/main..HEAD
```

把两条命令的输出贴给用户，**得到明确同意后**再推送。不同意就停在这一步。

- [ ] **步骤 2：推送**

```powershell
git push origin main
```

- [ ] **步骤 3：等待 Pages 构建**

用 Lightpanda 每 60 秒读一次 `https://rulanup.github.io/jdte-docs/upgrades.html`，最多 15 分钟，直到页面里出现 `data-sortable`（本次新增的特征串）。超时未出现就报告 Pages 构建状态并停下，不要反复重推。

- [ ] **步骤 4：线上验收（Lightpanda）**

逐项检查并记录结果（截图不作为通过依据，规格 §10.3）：

| 检查项 | 判定 |
| --- | --- |
| 10 个站点页 + `404.html` | HTTP 200 |
| ≥ 3 个详情页（`machines/bio-crusher.html`、`upgrades/capacity-upgrade.html`、`items/crafting-pattern.html`） | HTTP 200 且条目锚点存在 |
| 深路径 `https://rulanup.github.io/jdte-docs/a/b/c.html` | 404 且响应体是站点 404 页 |
| 侧边栏 | 每个分类入口可点开，详情页高亮当前分类 |
| 图标 | `naturalWidth > 0`，无破图 |
| 配方网格 | 详情页配方渲染成网格，标签原料显示为文字 chip |
| 配置表 | `<details>` 可展开，范围值原样显示（含 `2147483647`） |
| 搜索 | 输入关键词有结果，点击结果跳到锚点 |
| 分类筛选 | 三个按钮切换后卡片数量变化 |
| 总览表排序 | 点击表头行序变化，「—」行在末尾 |
| 主题切换 | 切换后样式变化并保持 |
| 窄屏 | 640 宽度下侧边栏收进抽屉 |

- [ ] **步骤 5：写回记忆**

1. `memory_log`（`kind: fact`）：记录发布与验收结果。
2. `memory_read(kind=plan)` 取 `expectedRevision` 后 `memory_note(kind=plan)` 重写白板：站点已切到新架构、`content/` + `tools/` + 构建产物落地、旧站文件已删；保留既有锚点与「已知注意点」卡片。
3. `memory_note(kind=handoff)`：本轮改过 `tools/lib/` 与测试文件，写四段式账本（任务状态 / 目标 / 已试方案与失败原因 / 进度与下一步），下一步写「站点内容更新流程：改 `content/pages` → `node tools/import-guides.mjs --check` → `node tools/build.mjs` → `node tools/validate.mjs` → 提交推送」。
4. `memory_procedure`（`action: activate`）：把「指南正文改写与站点发布」流程写进技能库，`successCriteria` 为「`validate` 0 errors 且线上 12 项验收全过」。

在回复正文里转述写了哪些记忆。

- [ ] **步骤 6：报告**

给用户一张验收结果表（检查项 / 结果 / 证据），并列出未覆盖项与已知缺口（例如仍写「官方暂未提供说明」的手写页位置）。
