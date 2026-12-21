# JDT Extras 文档站重做设计规格

日期：2026-12-09
状态：待用户审查
范围：`D:\mc-mod\JDTEDOCS`（GitHub: rulanup/jdte-docs，分支 main）

## 1. 背景与目标

文档站当前停留在 JDTE **v0.5.3**，只有 32 个页面，每页手写一份约 90 行侧边栏，版本号在页面间互相矛盾（`docs.html` 写 v0.5.3，机器页写 v0.3.0）。本地源码 `D:\mc-mod\JDTE` 已到 **0.6.5.9**，注册条目 132 个，是现有文档的四倍。

目标：

1. 内容覆盖 0.6.5.9 的全部 132 个注册条目。
2. 视觉重做为「官方文档质感」：浅蓝主色、明暗双主题、真实像素图标、等距立方体、站内搜索、配方与配置项展示。
3. 维护方式从「手写每页」改为「内容源 + 生成器」，消除版本号与侧边栏脱节。

非目标（YAGNI）：英文版、服务端搜索、评论反馈、多版本文档切换、前端框架、CI 构建。

## 2. 事实基线

实现必须以以下核实过的事实为准，不得凭印象改写。

### 2.1 版本与依赖（来源：`JDTE/gradle.properties`、`neoforge.mods.toml`）

| 项 | 值 |
|---|---|
| 模组版本 | `0.6.5.9` |
| Minecraft | `1.21.1`（范围 `[1.21,1.22)`） |
| NeoForge | `21.1.216+`（`neo_version_range=[21.1.216,)`） |
| Just Dire Things | `1.5.7+`（必需） |
| Java | 21 |
| 附属模组 | `jdte-ae`（可选，AE 加速） |
| 可选依赖 | AE2 `19.2.17+`、Applied Flux `1.0+`、Productive Bees `1.21.1-13.13.5+`、Curios `9.0.0+` |

开发构建用 NeoForge `21.1.233`，发布兼容下限是 `21.1.216`；文档写兼容下限。

### 2.2 条目总数（来源：`assets/jdte/lang/zh_cn.json`）

- `block.jdte.*` 77 个 + `item.jdte.*` 55 个，去重后 **132 个**注册条目。
- 三个非条目键不收录：`item.jdte.guide.tooltip`、`item.jdte.patchouli_guide.name`、`item.jdte.patchouli_guide.landing`（游戏内指南书）。
- 4 个方块无对应物品（结构部件与装饰玩偶），仍作为条目收录。

### 2.3 指南覆盖（来源：`assets/jdte/guides/jdte/guide/*.md`）

45 篇中文 GuideME 指南覆盖 **121/132** 条目（按条目 id 或中文名在指南正文中出现计）。11 个未覆盖：

| 条目 | 处理 |
|---|---|
| `advanced_bio_extractor` / `extended_bio_extractor` | 新写（依据 `BioExtractorBE`、CHANGELOG 0.6.2.0） |
| `charged_lightning_rod` / `thunderstorm_upgrade` | 新写（依据 `ChargedLightningRodBE`、0.6.4.3 release notes） |
| `large_greenhouse_part` / `large_mineral_extractor_part` / `life_synthesis_part` | 不建独立页，在所属家族页内展开 |
| `xingye_fumo` / `cainiaoyo_fumo` / `maiqilin_fumo` | 不建独立页，在「工具与材料」页展开，注明默认隐藏与 `showFumoDolls` 开关 |
| `guide`（JDT Extras 指南书） | 新写：独立详情页 `items/guide.html`，说明获取方式与用途 |

`life_fluid_block` 已被指南覆盖（`life-extractor` 篇提及），不列入未覆盖清单。 |

指南首页写「当前版本 0.6.0」，与实际 0.6.5.9 不符——站点不使用指南里的版本号。

### 2.4 配方（来源：`data/jdte/recipe/`，200 个 JSON）

| 类型 | 数量 |
|---|---:|
| `minecraft:crafting_shaped` | 100 |
| `minecraft:crafting_shapeless` | 8 |
| `minecraft:smithing_transform` | 2 |
| `jdte:ae_extraction_smithing` / `entity_acceleration_smithing` / `ultimate_time_wand_entity_upgrade` | 各 1 |
| 机器配方（`life_synthesis` 30、`bio_factory` 20、`greenhouse` 17、`bio_extractor` 9、`infusion` 5、`large_portable_container` 3、`fluid_mixer` 1、`mineral_extractor_resources` 1、`justdirethings:fluiddrop` 1） | 87 |

- **110 个**条目有工作台/锻造配方；3 个条目（`large_fuel_canister`、`large_pocket_generator`、`large_potion_canister`）只有机器配方。
- 11 个配方含标签材料（`c:crops`、`c:dyes`、`c:mushrooms`、`c:seeds`、`minecraft:bee_food`、`minecraft:cat_food`、`minecraft:chicken_food`、`minecraft:leaves`、`minecraft:saplings`、`minecraft:small_flowers`）——渲染为文字筹码，不解析具体物品。
- 站点只渲染工作台与锻造配方；机器配方留在游戏内 JEI。

### 2.5 配置项（来源：`setup/config/*.java` + lang）

- **32 个配置节、267 个配置项**（以 `define*` 调用点为准）。lang 中 427 个 `config.jdte.jdte.*` 键 = 33 个节标题 + 260 个选项键 + 129 个 `.desc` + 5 个 `.tooltip`；**lang 选项键与代码选项不是一一对应**，差异见下方关键坑 2 / 3。
- 另有 4 个 `config.jade.plugin_jdte.*` 键属 Jade 插件，不属于玩家配置，不收录。
- **三个配置文件**（`JDTE.java:74-76` 注册；`JDTEConfig` 暴露 `COMMON_SPEC` / `LOCAL_SPEC` / `SERVER_SPEC`）：

| 文件 | 作用域 | 顶层节 | 内容 |
|---|---|---|---|
| `config/jdte/jdte.toml` | COMMON | `jdte` | 29 个机器/系统节、262 项 |
| `config/jdte/time-accelerator-local.toml` | CLIENT（`LOCAL_SPEC`，主菜单可编辑） | `jdte` | `timeAccelerator` 2 项 + `timeMultitool` 1 项 |
| `world/serverconfig/jdte/time-accelerator-server.toml` | SERVER（世界运行期只读） | `jdte` | `timeAccelerator` 2 项 |

- **三个文件的顶层节都叫 `jdte`**（`JDTEConfig.Server` / `Local` 均 `push("jdte")`），因此 LOCAL / SERVER 的 `timeAccelerator` 与 COMMON 的 `timeAccelerator` **在 TOML 里路径完全相同、只是所在文件不同**。快照与页面必须用「文件 + 节」作唯一键（如 `common/timeAccelerator`、`local/timeAccelerator`、`server/timeAccelerator`），不能只用节名。
- lang 的 `server` / `local` 是这两个文件根节点的注释标题键；`serverTimeAccelerator` / `localTimeAccelerator` / `localTimeMultitool` 是这三个节的 lang 标题键（与 COMMON 的 `timeAccelerator` 区分）。文档按「文件 → 节」两级呈现。
- **5 个** `.tooltip` 键，全部落在 LOCAL / SERVER 三节（`serverTimeAccelerator` 2、`localTimeAccelerator` 2、`localTimeMultitool` 1），内容是操作说明而非数值描述——渲染时作为该行的「备注」列。
- **关键坑 1（键名三者不一致）**：Java 字段名、配置文件键名、lang 键名不总一致。**9 个选项的配置文件键与 lang 键尾段不同**：字段 `bioCrusherExperienceFluidMultiplier` → 配置文件键 `experienceFluidPerPoint` → lang 键 `...bioCrusherExperienceFluidMultiplier`；其余 8 个在 `entitySuppressor`（`removeExistingEntities` → `removeExisting`）、`greenhouse`（`energyPerHarvestV2` → `energyPerHarvest`、`maxHarvestsPerSettlementV2` → `maxHarvestsPerSettlement`）、`lifeBreeder`（`fluidCostMultiplierV3` → `fluidCostMultiplier`）、`lootFabricator`（`lifeFluidCostV2` → `lifeFluidCost`）。提取器以 **`define*` 调用点** 为主键（字段声明不可靠：`ContentConfig` 8 个字段只有 5 个 `define`，`SolarPanelConfig` 8 个字段由私有助手方法创建），同时记录字段名、配置文件键名、lang 键三者；**渲染时显示配置文件键名**。
- **关键坑 2（缺翻译）**：21 个选项没有可用中文名——`entityAccelerator` 全部 13 项在 `zh_cn.json` 与 `en_us.json` 中**都没有任何键**（含节标题）；`mineralExtractor` 2 项与 `timeAccelerator` 6 项（`ultimateTimeWand*`）**语句里没有 `.translation()` 调用**，但 lang 里有对应键，可按 `config.jdte.jdte.<lang 节>.<配置文件键>` 兜底取名。这 13 项由 `content/config-overrides.yaml` 人工补写；快照记录 `nameSource`（`lang` / `lang-by-key` / `override` / `missing`）。
- **关键坑 3（lang 残留键）**：`senderReceiver` 有 6 个 lang 选项键（`basicItemSenderRate`、`basicItemSenderDelay`、`advancedItemSenderRate`、`basicFluidSenderRate`、`basicFluidSenderDelay`、`advancedFluidSenderRate`）在代码里**已无对应 `define`**，属历史残留，**不得出现在文档里**；快照记入 `staleLangKeys` 供校验核对。
- 默认值与范围来自 `defineInRange(键, 默认, 最小, 最大)` / `define(键, 默认)` / `defineListAllowEmpty(键, 默认)`（4 处列表项，默认 `List.of()`）。解析必须处理：下划线数字字面量（20 处，如 `268_435_456`、`67_108_864L`）、`L` / `D` 后缀、`Integer.MAX_VALUE` / `Long.MAX_VALUE` 范围上界、以及**符号常量默认值**（13 个，全部在 `EntityAcceleratorConfig` 的 `static final` 声明里，如 `EXTENDED_MAX_MULTIPLIER = 512`）。
- 说明覆盖：267 项中约 **121 项有中文 `.desc`**（按语句里的 `.translation()` 键计；另有 8 项走 lang-by-key 兜底，实现时复核）；146 项没有，其中 40 项在 Java 语句里带英文 `.comment()`（快照存为 `commentEn`，仅供人工补写参考，**不渲染**），106 项两者皆无。补写任务见交付计划。
- 最大的节：`timeAccelerator` 28 项（COMMON 24 + LOCAL 2 + SERVER 2）、`factoryPacker` 17、`senderReceiver` 17、`lifeBreeder` 16、`bioCrusher` 15、`bioFactory` 15。

### 2.6 图标素材

- JDTE 物品贴图 51 张、方块贴图 94 张 16×16（另有 8 张 64×64、6 张 32×32）。
- **9 张条目贴图高大于宽（动画条）**，必须裁切首帧后才能使用，否则会被压扁：

| 贴图 | 尺寸 | 帧数 | 引用者 |
|---|---|---:|---|
| `block/advanced_bio_crusher_top` | 16×160 | 10 | 高级 + 扩展生物粉碎机 |
| `block/sensort3/sensort3_top` | 16×160 | 10 | 扩展传感器 |
| `block/sensort3/sensort3_side` | 16×64 | 4 | 扩展传感器 |
| `block/sensort3/sensort3_bottom` | 16×128 | 8 | 扩展传感器 |
| `item/wither_essence` / `ender_dragon_essence` / `elder_guardian_essence` | 16×128 | 8 | 三种 BOSS 精华 |
| `item/life_apple` / `life_fluid_bucket` | 16×32 | 2 | 生命苹果、生命流体桶 |

  表格 6 行共 **9 个文件**：4 张方块贴图（会进入等距合成，不裁切会直接压扁）+ 5 张物品贴图。
- 另有 3 张高大于宽的贴图属于 GUI 精灵图（`gui/fluid_bar` 36×72、`gui/mixer_arrow` 24×34、`gui/upgrade_slot_panel` 32×86），**不是条目图标**，不进入图标管线，也不在上表中。
- **数量不写死**：提取器与 `build-icons.py` 一律按 `height > width` 动态判断并裁切，不依赖硬编码的清单或计数。验收脚本**禁止**写 `assert count == 9` 之类的断言——贴图增删后会让校验误报。
- 模型：`models/item/*.json` 137 个、`models/block/*.json` 119 个。
- **5 个条目借用外部贴图**：
  - `looting_upgrade` → `justdirethings:item/abilityupgrades/potionarrow`
  - `sharpness_upgrade` → `justdirethings:item/abilityupgrades/negatefalldamage`
  - `time_multitool` → parent `justdirethings:item/eclipsealloy_paxel`（该模型在本地 JDT 源码中不存在，直接取 `textures/item/eclipsealloy_paxel.png`）
  - `crafting_pattern` → `minecraft:item/paper`
  - `thunderstorm_upgrade` → `jdte:item/overclock_upgrade` + `minecraft:block/lightning_rod`（双层）
- 外部素材本地可得：JDT 源码 `D:\mc-mod\JustDireThings-1.21.1\JustDireThings-1.21.1`（936 张 PNG）；原版资源 `JDTE\build\moddev\artifacts\neoforge-21.1.233-client-extra-aka-minecraft-resources.jar`（605 物品 + 1012 方块贴图、1754 物品模型、2137 方块模型）。
- 非立方体模型（`greenhouse`、`large_greenhouse`、`mineral_extractor`、`large_mineral_extractor`、`life_synthesis_vat`、`time_freezer`、`factory_packer`、`bio_factory`）用正面贴图，不做等距合成。
- `extended_*` 系列的贴图在 `textures/block/<machine>t3/` 子目录（如 `clickert3/clickert3_top`）。
- **朝向按原版物品栏变换复刻**：原版 `models/block/block.json` 的 GUI 显示为 `rotation: [30, 225, 0]`、`scale: 0.625`（`gui_light: side`）。按此变换实测可见面为 **顶面 `up` + 左侧 `east` + 右侧 `north`**；`south` / `west` / `down` 背向观察者。
- `orientable` 模型的 `front` 贴图在原版定义中位于 `north` 面，因此按原版变换，**机器正面面板出现在图标右侧**。这是刻意的选择：图标与游戏内物品栏完全一致，玩家按记忆找机器。`cube_column` 类（发送器、接收器、稳定器等，`end` = 顶面、`side` = 侧面）无正反面之分，不受影响。
- 原版物品栏 14 个物品模型自带 `display.gui.rotation` 覆盖（盾牌、三叉戟、头颅等），JDTE 无此类模型，不需处理。

### 2.7 文档站现状

- HEAD `3c6adb1`（2026-07-12），4 个提交，仓库约 87 KB。
- 站点已发布：`https://rulanup.github.io/jdte-docs/`，Pages 来源为 `main` 根目录，`build_type: legacy`（直接服务仓库文件），`custom_404: false`，HTTPS 强制。
- 每页外链 `fonts.googleapis.com`（国内访问不稳定，首屏变慢主因）——新版移除。
- `machines/generate.sh` 模板停留在 v0.3.0，重跑会覆盖出旧页面，**不复用**。

### 2.8 冲突裁定

`README.md` 第 259 行称分级太阳能板「已迁移至 JDTE-Matrix」，但源码 `JDTEItems.java` 仍注册五级太阳能板，CHANGELOG 0.6.5.6 写「从 JDTE-MoreContent 迁回」。**以源码为准**：太阳能板收录在「时间机器」分类。README 该行属于过期描述，不作为站点内容来源。

### 2.9 环境约束

- Node v24.12.0、npm 可联网、Python 3.12.7 + Pillow 12.2.0、`curl.exe` 8.13.0、`gh` 已登录 `rulanup`（含 `repo` / `workflow` 权限）。
- **Lightpanda MCP 运行在远端**：可访问公网与 `data:` URL；本机 `127.0.0.1` 连接被拒、`file://` 不支持、局域网 IP 全部超时。浏览器级验证只能在推送并发布后对线上地址进行。

## 3. 信息架构

### 3.1 页面清单

```
index.html            落地页：版本、依赖、下载、分类入口
docs.html             入门：介绍 / 安装 / 依赖表 / 系统要求 / 分类入口 / 最近 3 个版本
upgrades.html         升级卡总览（30 张升级卡 + 2 种升级存储器 = 32 项）+ 可排序总览表
time.html             时间机器：加速器 3 / 定格器 2 / 实体加速器 2 / 太阳能板 5（共 12 项）
machines.html         自动化机器（25 项）
extended.html         扩展机器（27 个 extended_* 机器 + 1 张扩展升级 = 28 项）
logistics.html        物流与能量（13 项）
items.html            工具与材料（25 项，含 3 个默认隐藏的玩偶）
config.html           配置项总表：3 个文件 / 32 节 / 267 项折叠总表 + 三个配置文件路径与作用域
changelog.html        完整更新日志（29 个版本文件：26 个正式版 + 3 个 pre/fix）
404.html              搜索框 + 分类入口（Pages 自动接管）
machines/<slug>.html  83 个详情页（实际按分类目录存放：upgrades/ time/ machines/ extended/ logistics/ items/）
```

### 3.2 详情页粒度

- 升级卡：**每张一页**（30 张升级卡各 1 页，另加 `upgrade-storage` 页承载 `upgrade_storage` 与 `advanced_upgrade_storage` 2 项）。
- 机器：按**家族一页**，把初级/高级/扩展变体合并（例如 `bio-crusher.html` 覆盖 `advanced_bio_crusher` 与 `extended_bio_crusher`）。
- 结构部件（3 个）、玩偶（3 个）、生命流体方块：不建独立页，在所属家族页或分类页内展开；其中 3 个结构部件已挂在对应家族详情页的 `entries` 里（`large_greenhouse_part` → `machines/large-greenhouse.html`、`large_mineral_extractor_part` → `machines/large-mineral-extractor.html`、`life_synthesis_part` → `machines/life-synthesis-vat.html`），只有 3 个玩偶与 `life_fluid_block` 没有详情页。
- 132 个条目全部出现在所属分类页；**128 个有独立详情页（分布在 83 个详情页里）**，其余 4 个（3 个玩偶、`life_fluid_block`）只在分类页内以卡片展开（图标 + 注册 ID + 说明）。
- **允许跨分类共享详情页**：`extended_bio_crusher` 等 **16 个扩展变体**的 `category` 为 `extended`，但 `page` 指向基础机器的详情页（如 `machines/bio-crusher.html`）。这是设计意图，不是错误。
  - 其余 11 个 `extended_*` 机器（无基础机器可挂靠的 8 槽变体）归入 `extended/extended-machines.html`，`extended_upgrade` 归入 `extended/extended-upgrade.html`；这两个页面的 `category` 就是 `extended`。
  - 面包屑按**详情页所属分类**渲染（自动化机器 › 生物粉碎机），并在页内用小节区分变体。
  - 侧边栏高亮按条目的 `category`（扩展机器）。
  - 分类页的条目卡片链接到详情页并带 `#<id>` 锚点，点击后直接定位到该变体小节。
- **锚点直达**：无独立页的条目（3 个玩偶、3 个结构部件、生命流体方块）与合并变体，在详情页与分类页中各自拥有 `id="<注册 ID>"` 的卡片或小节；`search-index.json` 的 `page` 字段带 `#<id>` 锚点，搜索结果点击后直达。
- **上一条 / 下一条按详情页序列**：底部导航按**83 个详情页的固定序列**串联，不按 132 个条目遍历。合并详情页（如 `bio-crusher.html` 同时收录高级与扩展变体）在序列中**只占一个位置**，避免按条目遍历时出现「当前页 → 当前页」的页内自跳。
  - 序列顺序由 `content/site.yaml` 的导航定义决定，与侧边栏分组顺序一致。
  - 跨分类共享的详情页在序列中只出现一次，位置按详情页所属分类。

### 3.3 分类归属

| 分类 | 条目（`category` 归属） | 页面（`category` 归属） |
|---|---|---|
| `upgrades` 升级卡 | 32 项：30 张升级卡 + 升级存储器 2 种 | 31 页：每张升级卡 1 页 + `upgrade-storage` |
| `time` 时间机器 | 9 项：时间加速器 2、实体加速器 1、时间定格器 1、太阳能板 5 | 4 页：`time-accelerator`、`entity-accelerator`、`time-freezer`、`solar-panels` |
| `machines` 自动化机器 | 25 项：见下 | 19 页：生物粉碎机、生物提取机、凝胶发生器、粘胶激活器、流体稳定器、流体混合器、灌注机、高级炼药机、战利品制造机、生命提取器、生命繁育器、生命合成舱、温室、大型温室、矿物提取机、大型矿物提取机、生物工厂、水晶培育机、带电引雷针 |
| `extended` 扩展机器 | 28 项：27 个 `extended_*` 机器 + 扩展升级 1 张 | 2 页：`extended-machines`、`extended-upgrade`（另有 16 项跨分类挂在基础机器页） |
| `logistics` 物流与能量 | 13 项：物品放置器 2、物品接收器 2、流体发送器 2、流体接收器 2、物品拾取器、能量传输器、工厂打包机、实体抑制器、范围屏蔽器 | 9 页：物品放置器、物品接收器、流体发送器、流体接收器、物品拾取器、能量传输器、工厂打包机、实体抑制器、范围屏蔽器 |
| `items` 工具与材料 | 25 项：见下 | 18 页 |

计数口径：**「条目」按 `entries.yaml` 的 `category` 字段统计（合计 132），「页面」按 `content/pages/*.md` 的 `category` 字段统计（合计 83）**。两者不相等是设计意图：16 个 `extended_*` 条目挂在基础机器页上，4 个条目（3 个玩偶 + `life_fluid_block`）没有详情页。

`machines` 25 项 = 高级生物粉碎机、高级生物提取机、高级凝胶发生器、初级/高级粘胶激活器、初级/高级流体稳定器、高级流体混合器、高级灌注机、高级炼药机、战利品制造机、高级生命提取器、生命繁育器、生命合成舱 + 结构部件、温室 + 大型温室 + 结构部件、矿物提取机 + 大型矿物提取机 + 结构部件、生物工厂、水晶培育机、带电引雷针、生命流体方块（无详情页）。

`items` 25 项 = 蚀空合金扳手、顶级时间手杖、多功能时间工具、顶级传送枪、大型流体储罐、大型燃料罐、大型便携发电机、大型药水罐、矿物清单、合成样板、时间流体催化剂、生命苹果、生命流体桶、BOSS 精华 3 + 刷怪蛋 2、修复护符、高级机器设置复制器、工厂包裹、JDT Extras 指南、玩偶 3（无详情页）。

### 3.4 导航

侧边栏按上述 6 个分类分组，条目页挂到所属分类下。每个条目页有面包屑（文档 › 分类 › 条目）、页内目录、上一条/下一条。顶栏含 Logo、首页/文档/GitHub、版本徽章 `v0.6.5.9`、搜索触发框、主题切换。

## 4. 视觉体系

### 4.1 配色（定稿）

| 角色 | 浅色主题 | 深色主题 |
|---|---|---|
| 品牌主色 | `#2f9fe0` | `#5cb8f0` |
| 品牌亮（悬停/链接） | `#5cb8f0` | `#8fd0f7` |
| 品牌深（按下/描边） | `#1b7fc0` | `#2f9fe0` |
| 品牌浅底（选中态） | `#eaf5fd` | `#12283a` |
| 强调色（顶级标记） | `#e0a020` | `#fbe553` |
| 语义：成功 | `#10b981` | `#34d399` |
| 语义：注意 | `#d97706` | `#fbbf24` |
| 语义：危险 | `#dc143c` | `#f87171` |
| 页面底 | `#f7f9fb` | `#0d1117` |
| 卡片/侧栏底 | `#ffffff` | `#161b22` |
| 描边 | `#e3e8ee` | `#2a323c` |
| 正文 | `#1f2933` | `#e6edf3` |
| 次级文字 | `#5b6b7a` | `#9aa7b4` |
| 中性辅色（取自蚀空合金贴图 `#516a73`） | 代码块边框、次级徽章、表头 | 同左 |

对比度要求：正文链接在浅色下用 `#1b7fc0`（对 `#f7f9fb` ≥ 4.5:1）；深色下品牌色 `#5cb8f0` 对 `#0d1117` ≥ 4.5:1。

金色只用于「顶级」徽章与稀有标记（顶级容量、顶级超频、顶级精华转化、顶级混合并行、顶级时间手杖、顶级传送枪），不参与常规交互。

### 4.2 字体

- 中文：`"PingFang SC", "HarmonyOS Sans SC", "Microsoft YaHei", "Noto Sans SC", sans-serif`；西文与数字用 Inter（系统字体栈降级）。
- 等宽：`"JetBrains Mono", ui-monospace, Consolas`——用于注册 ID、配置键、数值。
- **移除 `fonts.googleapis.com` 外链**，不使用外部字体 CDN。

### 4.3 布局

- 三栏：左侧导航 272px（固定）｜正文最大 860px｜右侧页内目录 224px（sticky，随滚动高亮当前节）。
- 顶栏 64px。
- 断点：<1100px 隐藏右栏；<900px 侧栏变抽屉（遮罩 + 滑动）。

### 4.4 组件（条目页自上而下）

1. 面包屑
2. 页头：64px 图标槽 + 标题 + 注册 ID 芯片（点击复制）+ 一句话说明 + 元信息行
3. 关键参数卡：2–4 个数字卡
4. 正文：Markdown 渲染
5. 配方：3×3 工作台格 / 无序格 / 锻造三格 + 箭头 + 产物格
6. 配置项表格：**默认折叠**（`<details>`，标题显示「配置项 · N 项」）
7. 提示框：tip / warning / danger
8. 上下条：按详情页导航序列（83 页）串联，合并详情页只占一个位置，不出现页内自跳
9. 页脚：版本、生成时间、「内容基于 JDTE 0.6.5.9 源码」

分类页：分类说明 + 筛选（全部 / 有独立页 / 无独立页）+ 条目卡片网格。升级卡页额外给可排序总览表（升级 / 效果 / 上限 / 适用机器）。

### 4.5 图标

- 统一 `image-rendering: pixelated`，显示尺寸取 16 的整数倍（32 / 48 / 64），禁止非整数倍缩放。
- 图标放在仿游戏物品栏的槽位里（浅灰内凹底 + 1px 内阴影）。
- **裁切前置**：任何贴图进入合成或复制前，若 `height > width` 则 `crop(0, 0, width, width)` 取首帧（动态判断，不查硬编码清单）。当前 9 张条目动画条贴图适用（见 2.6）。
- 物品：原贴图（裁切后）直接用。
- 方块：构建期用 Pillow 合成**等距立方体**，变换严格复刻原版 `models/block/block.json` 的 GUI 设置（`rotation [30, 225, 0]`、`scale 0.625`）：可见面为顶面 `up` + 左侧 `east` + 右侧 `north`，各面按法线方向做明暗着色（顶面最亮、左侧次之、右侧最暗），最近邻放大 4 倍输出。
- `orientable` 模型取 `top` + `front` + `side`；`front` 贴图贴在 `north` 面，因此出现在图标右侧（与游戏内物品栏一致）。
- `cube_column` 模型取 `end`（顶面）+ `side`（四个侧面）。
- 非立方体模型用正面贴图（同样先裁切）。
- 5 个借用外部贴图的条目：取外部贴图后按同样规则处理（双层的按 layer0 为主，layer1 叠加）。

### 4.6 动效

只保留 150ms 的颜色/背景过渡与侧栏抽屉滑动；`prefers-reduced-motion` 下全部关闭。

## 5. 内容模型

### 5.1 仓库结构

```
JDTEDOCS/
├─ index.html  docs.html  upgrades.html  time.html  machines.html
│  extended.html  logistics.html  items.html  config.html  changelog.html  404.html   ← 生成产物（提交）
├─ machines/<slug>.html                                ← 生成产物（提交）
├─ assets/
│  ├─ icons/<id>.png            方块等距立方体 / 物品原图
│  ├─ icons/ext/<id>.png        外部（JDT / 原版）贴图
│  └─ search-index.json                                 ← 生成产物（提交）
├─ css/site.css  js/site.js                            ← 手写
├─ content/                                             ← 唯一手写内容源
│  ├─ site.yaml                版本、依赖、导航、分类定义、源码路径
│  ├─ entries.yaml             132 条注册清单
│  ├─ pages/*.md               83 篇详情正文 + 10 篇站点页正文
│  ├─ config-overrides.yaml    人工补写的配置名/说明（entityAccelerator 等）
│  └─ generated/               ← 提取快照（提交，勿手改）
│     ├─ names.json            132 条中文名
│     ├─ icons.json            图标映射
│     ├─ recipes.json          200 个配方
│     ├─ config/<file>/<section>.yaml 32 个配置节（按文件分目录）
│     └─ meta.json             版本与依赖
├─ tools/
│  ├─ build.mjs                生成器（--refresh 时重新提取）
│  ├─ extract.mjs              源码 → content/generated/
│  ├─ build-icons.py           贴图 → 等距立方体
│  ├─ validate.mjs             校验
│  └─ templates/*.html         页面骨架
├─ package.json                仅 marked + yaml（版本锁定）
└─ README.md                   如何改内容、如何重新生成
```

### 5.2 `content/entries.yaml`

每条只存事实，不含长文：

```yaml
- id: advanced_bio_crusher      # 校验：必须在 zh_cn.json 中存在
  kind: block                   # block | item（由提取器给出，写入清单防漂移）
  category: machines            # 必须是 site.yaml categories 里的 id
  page: machines/bio-crusher.html   # 详情页路径；无独立页则省略
  icon: auto                    # auto = 由生成器解析模型
  summary: 使用假玩家击杀范围内生物，产出战利品与经验流体
  tags: [机器, 自动化]
  config: [common/bioCrusher]   # 关联配置节，键为「文件/节」
  tier: ultimate                # 有则渲染金色徽章
  # hidden: true                # 可选：默认隐藏（3 个玩偶）
  # showWhen: showFumoDolls     # 可选：配合 hidden 使用
```

`name` 由生成器从 `zh_cn.json` 自动补全，不手写。

### 5.3 `content/pages/<slug>.md`

```markdown
---
title: 生物粉碎机
layout: detail
category: machines
entries: [advanced_bio_crusher, extended_bio_crusher]
description: 使用假玩家击杀范围内生物，产出战利品与经验流体
stats:
  - { value: 4, label: 标准升级槽 }
  - { value: 8, label: 扩展版升级槽 }
---

## 概述
正文用普通 Markdown：段落、列表、表格、提示框（::: tip / warning / danger）。

## 变体
| 机器 | 标准升级槽 | 专用升级槽 | 战利品去向 |
|---|---|---|---|
| 高级生物粉碎机 | 4 | 2 | 在被击杀生物的原位置掉落 |
```

配方与配置项由生成器按 `entries` 自动注入，正文不写。

### 5.3.1 `content/config-overrides.yaml`（配置人工补写）

提取器无法从 lang 取得的配置名与说明在此补写，键为「文件 + 节」：

```yaml
common/entityAccelerator:
  title: 实体加速器设置          # lang 里连节标题都缺
  options:
    advancedEnergyCapacity:
      name: 高级实体加速器能量容量
      desc: 高级实体加速器内部能量缓冲上限（FE）
```

校验：快照中每个选项的 `nameSource` 不得为 `missing`（lang 与 overrides 必须覆盖全部 267 项）；`desc` 缺失只警告并统计数量。

### 5.4 软依赖策略

`content/generated/` 提交进仓库。生成器默认读快照，任何人无需源码即可生成 HTML；`node tools/build.mjs --refresh` 从 `site.yaml` 的 `source` 段（默认 `D:\mc-mod\JDTE`，可用环境变量 `JDTE_SRC` 覆盖）重新提取并更新快照。源码是事实来源，快照是分发载体。

### 5.5 依赖

`marked@18.4.1`（Markdown → HTML）+ `yaml@2.9.1`（YAML 解析），版本锁定在 `package.json`；`node_modules` 不提交。Python + Pillow 仅在重做图标时需要，生成 HTML 不需要 Python。

**marked 需要注册三个自定义扩展**（原生 marked 不解析 `:::` 容器，也不生成标题锚点）：

1. **容器扩展**（block 级）：把 `::: tip 标题` … `:::` 转成 `<div class="custom-block tip">`，内部 Markdown 正常解析（调用 `this.lexer.blockTokens` 填充 `tokens`，渲染时 `this.parser.parse(token.tokens)`）。支持 `tip` / `warning` / `danger` 三种，标题可省略。
2. **标题锚点**（覆盖 `renderer.heading`）：生成 `id`，中文标题保留原字符（`## 概述` → `id="概述"`），同页重名自动加 `-2`、`-3` 后缀。
3. **内部链接改写**（覆盖 `renderer.link`）：`href` 以 `/` 开头或指向 `machines/*.html` 时按站点基准路径改写，保证 404 页与深层路径下同样有效（见 9.2）。

以上三项已在 `marked@18.4.1` 下实测可用。

## 6. 生成器与校验

### 6.1 `node tools/build.mjs` 流程

1. 读 `site.yaml` / `entries.yaml` / `pages/*.md`
2. 读 `content/generated/`（或 `--refresh` 时重新提取）
3. Markdown → HTML（`marked`），标题加锚点，收集页内目录
4. 套模板产出全部 HTML + `search-index.json`
5. 自检；失败则非零退出且不写文件

### 6.2 校验规则

| 规则 | 说明 |
|---|---|
| 条目完整性 | `entries.yaml` 的 ID 集合 == `zh_cn.json` 的 `block.jdte.*` ∪ `item.jdte.*` 去掉 3 个非条目键；多一个少一个都报错 |
| 名称一致 | 清单 `name` 若手写则必须与 lang 一致 |
| 图标存在 | 每个条目图标文件必须存在；`icon: auto` 解析失败报错并列出条目 |
| 页面双向引用 | `page` 指向的 md 必须存在；md 的 `entries` 必须与清单 `page` 一致。**允许 `category` 与详情页所属分类不同**（跨分类共享详情页），但详情页必须在页内为每个 `category` 不同的条目提供独立小节或卡片 |
| 内部链接 | 所有本地 `href` 目标文件必须存在；锚点必须能在目标页找到 |
| 分类覆盖 | 每个条目属于且仅属于 6 个分类之一；分类页列出其全部条目（卡片链接带 `#<id>` 锚点） |
| 锚点存在 | `search-index.json` 中每个带 `#<id>` 的 `page` 字段，目标页必须存在 `id="<id>"` 的元素 |
| 导航序列 | 上一条/下一条的目标页必须存在且**不等于当前页**（无页内自跳）；序列覆盖全部详情页且无重复、无遗漏；合并详情页在序列中只出现一次 |
| 配置节归属 | 32 个配置节（按文件分组）必须全部出现在 `config.html`；若 `entries.yaml` 声明了 `config` 归属，则该节还必须出现在对应条目页。**不允许「未归属」白名单** |
| 配置文件完整性 | 三个配置文件（COMMON / CLIENT / SERVER）的路径与作用域必须在 `config.html` 顶部列出；三者顶层节同为 `jdte`，页面必须按文件分组，LOCAL / SERVER 的 `timeAccelerator` 不得与 COMMON 的混在一张表里 |
| 配置键真实性 | 快照每个选项都能在 Java 源码找到对应 `define*` 调用点，主键 = 文件 + 节 + 配置文件键；每个选项的 `nameSource` 不得为 `missing`；`staleLangKeys` 里的键不得出现在任何页面；字段名 ↔ 配置文件键名 ↔ lang 键三者映射保留在快照里 |
| 配置说明覆盖 | 统计 `descSource` 为 `none` 的选项数量并**警告**（不失败）；`config.html` 每行必须有名称与默认值，范围缺失显示 `—` |
| 版本同源 | `site.yaml` 版本 == `gradle.properties` 的 `mod_version`；依赖版本同源 |
| 无孤儿文件 | 产出目录不允许存在未登记的 `machines/*.html` |

### 6.3 提取器要点

- **名称**：从 `zh_cn.json` 读 `block.jdte.<id>` / `item.jdte.<id>`。
- **图标**：解析 `models/item/<id>.json`；parent 为 `minecraft:item/generated` 时取 `textures.layer0`；parent 为 `jdte:block/*` 时读对应方块模型，取 `top` + `side` 贴图（`cube_column` 取 `end` + `side`，`orientable` 取 `top` + `front` + `side`）；parent 指向 `justdirethings:item/eclipsealloy_paxel` 时直接取该贴图文件。
- **贴图裁切**：所有贴图在使用前检查 `height > width`，是则取首帧 `crop(0, 0, width, width)`。判断是动态的，不依赖 2.6 的清单或计数（清单仅供人工核对与验收时目视抽查）。当前 9 张条目动画条贴图适用，其中 4 张是方块贴图，会进入等距合成。
- **等距合成**：变换固定为原版 `rotation [30, 225, 0]` + `scale 0.625`，可见面为 `up` + `east`（左）+ `north`（右）。
- **配方**：按 `result.id` 归到条目；保留 `type`、`pattern`、`key`、`ingredients`、`result`；标签材料保留 tag 字符串。
- **配置**：以 `define*` 调用点为主键解析配置类（字段声明不可靠，见 2.5 关键坑 1），串起「Java 字段名 → 配置文件键名 → lang 键」，取默认值、范围与 `.comment()` 英文原注；节唯一键 = 文件 + 节名；`SolarPanelConfig` 的私有助手 `intValue(builder, name, default)` 需单独识别（8 项，范围固定 `1..Integer.MAX_VALUE`）。
- **元数据**：从 `gradle.properties` 与 `neoforge.mods.toml` 取版本与依赖。

## 7. 搜索

生成器产出 `assets/search-index.json`：每个条目一条 `{ id, name, category, summary, page, icon }`，外加每个页面的标题。`page` 字段对无独立页的条目与合并变体带 `#<id>` 锚点（如 `machines/bio-crusher.html#extended_bio_crusher`、`items.html#xingye_fumo`），点击搜索结果直接定位到对应卡片或小节。页面内 `/` 或 `Ctrl+K` 唤起搜索框，即时筛选（名称、注册 ID、分类、一句话），支持键盘上下选择与回车跳转。纯前端实现，无服务端依赖；索引约 40 KB。

## 8. 更新日志

`changelog.html` 收录 0.6.0 → 0.6.5.9 全部 29 个版本文件（26 个正式版 + `0.6.0-pre6` / `0.6.0-fix1` / `0.6.0.2-fix1`；来源：`JDTE/docs/releases/*.md`，`CHANGELOG.md` 无 `## ` 版本标题），按版本倒序，每条带版本号、日期、要点；重大功能项链接到对应条目页。入门页只展示最近 3 个版本并链向完整日志。旧版本号（0.6.0-pre6、0.6.0-fix1、0.6.0.2-fix1）按原样保留。

## 9. 旧地址处理与路径基准

### 9.1 旧地址

不保留旧 `machines/*.html` 文件名。新增全站 `404.html`（搜索框 + 分类入口 + 热门条目），GitHub Pages 自动用它接管所有不存在的地址（当前 `custom_404: false`，新增后生效）。已分享的旧链接会落到 404 页并可通过搜索找到目标。

### 9.2 深层路径下的资源加载（关键）

GitHub Pages（`build_type: legacy`）遇到不存在的**深层**地址（如 `/jdte-docs/old/dir/machine.html`）时，会在**原 URL 原地渲染**根目录的 `404.html`，**不做 301 跳转**。此时浏览器的相对路径基准变成 `/jdte-docs/old/dir/`，因此：

- `href="css/site.css"` 会解析到 `/jdte-docs/old/dir/css/site.css` → 404
- `fetch("assets/search-index.json")` 同理 → 搜索不可用
- `href="docs.html"` 会链到不存在的地址 → 死链

**规定**：

1. **全站资源与内部链接统一使用根相对路径**（`/jdte-docs/css/site.css`、`/jdte-docs/assets/search-index.json`、`/jdte-docs/machines/bio-crusher.html`）。站点基准路径 `/jdte-docs/` 写在 `site.yaml` 的 `basePath` 段，生成器与 `js/site.js` 共用。
2. **`404.html` 额外注入 `<base href="/jdte-docs/">`** 作为兜底——即使模板里漏了根相对路径，也能被 `<base>` 纠正。
3. `js/site.js` 里的搜索索引地址、主题脚本等一律从 `basePath` 拼装，不写相对字面量。
4. **校验规则**：`validate.mjs` 扫描全部产出 HTML，禁止出现不含 `basePath` 前缀的本地 `href` / `src` / `fetch` 字面量；`404.html` 必须含 `<base>`。
5. **远端验收**必须实际访问一个深层不存在地址（如 `https://rulanup.github.io/jdte-docs/a/b/c.html`），确认样式与搜索可用。

## 10. 验收

### 10.1 本地静态验证（`curl.exe` + 临时本地静态服务）

**本地服务必须挂载到 `basePath` 子路径**（9.2 规定全站链接统一带 `/jdte-docs/` 根相对前缀）：把仓库根目录映射到 `/jdte-docs/`，否则 `curl` 请求 `/jdte-docs/css/site.css` 会直接 404，验收必然失败。本地服务需同时满足：

- **前缀剥离**：`/jdte-docs/<path>` → 仓库根目录下的 `<path>`。
- **404 行为对齐 Pages**：未命中的路径返回根目录 `404.html` 的内容且状态码为 404，模拟 GitHub Pages 原地渲染 `404.html` 的行为（见 9.2），不能返回服务器默认错误页。
- **启动自检**：先请求 `/jdte-docs/css/site.css`（必须 200），再请求 `/jdte-docs/a/b/c.html`（必须 404 状态码 + `404.html` 内容），两者都通过才开始跑其余验收项。

- `node tools/build.mjs` 零错误零警告，退出码 0。
- `node tools/validate.mjs` 全部规则通过。
- 全部生成页面返回 200；静态资源 MIME 类型正确（HTML/CSS/JS/JSON/PNG）。
- HTML 结构断言：每页含侧栏且分类条目数正确；条目页含图标 `<img>`、配方格、配置表（若有）、上下条；`search-index.json` 条目数 == 132。
- 全站内部链接爬取：每个本地 `href` 返回 200，锚点有效；因全站为根相对路径，爬取时一律带 `/jdte-docs/` 前缀请求。
- CSS 文本核对：设计令牌（色值、字号、间距、圆角、阴影、断点）与本规格第 4 节一致。

### 10.2 远端浏览器验证（Lightpanda，发布后）

Lightpanda 运行在远端，只能访问公网，因此此层必须在推送并发布后进行：

1. `git push` 到 `main`
2. 轮询 `gh api repos/rulanup/jdte-docs/pages` 直到 `status` 为 `built`
3. 用 Lightpanda 打开线上地址逐页检查：`index.html`、`docs.html`、`upgrades.html`、`time.html`、`machines.html`、`extended.html`、`logistics.html`、`items.html`、`config.html`、`changelog.html`、至少 3 个详情页
4. **深层 404 专项**：访问 `https://rulanup.github.io/jdte-docs/a/b/c.html`，确认页面样式已加载（`site.css` 生效）、搜索框可用（索引请求 200）、分类入口链接指向正确地址
5. 检查项：侧栏导航可达、图标加载（无压扁的动画条）、配方格渲染、配置表折叠、搜索交互与锚点直达、明暗主题类名切换、窄屏抽屉
6. 发现问题则修正后重新推送，重复本流程

### 10.3 视觉观感

Lightpanda 的截图不是像素级渲染（无图片、字体、颜色），无法据此判断「美观」。本地用 CSS 文本核对与 HTML 骨架打印替代；真实观感由用户在浏览器中确认，推送后给出线上地址。

## 11. 交付

- 生成产物 + `content/` + `tools/` + `assets/` + `css/` + `js/` 全部提交到 `main`。
- 推送后 GitHub Pages 自动发布到 `https://rulanup.github.io/jdte-docs/`。
- 仓库 `README.md` 写明：改内容只动 `content/`，然后 `npm install && node tools/build.mjs`；版本升级时跑 `--refresh`；站点部署到子路径时改 `site.yaml` 的 `basePath`。
- 删除 `machines/generate.sh`（模板过期、不可复用）以及旧 `css/docs.css`、`css/machine.css`、`css/style.css`、`css/vitepress.css`、旧 `js/*.js`（被 `css/site.css`、`js/site.js` 取代）。

## 12. 风险与应对

| 风险 | 应对 |
|---|---|
| 等距立方体合成效果与游戏内不一致 | 先出 3–5 个样本图标人工确认投影与明暗，再批量生成 |
| 配置提取的字段名/键名错配 | 校验规则要求每个键能在源码找到 `define*`，并保留映射供人工抽查 |
| 5 个借用外部贴图的条目解析失败 | 提取器内置显式覆盖表，校验阶段单独报告 |
| 详尽版导致页面过长 | 配置表默认折叠；正文与参数卡始终展开 |
| 远端验证滞后于本地验证 | 先本地全量验证再推送，减少推送次数 |
| 指南内容有笔误（如「认认」应为「默认」） | 改写时统一纠正，并在改写规则中列为检查项 |
| 动画条贴图未裁切导致图标压扁 | 裁切为合成与复制的前置步骤且按 `height > width` 动态判断；2.6 的 9 张清单仅供人工核对；验收时逐个目视检查生物粉碎机、扩展传感器、三种 BOSS 精华、生命苹果、生命流体桶；**验收脚本禁止写死数量断言** |
| 深层 404 路径下样式与搜索失效 | 根相对路径 + `<base>` 兜底 + 校验规则禁止相对字面量 + 远端专项验收（见 9.2） |
| 跨分类共享详情页导致面包屑与高亮错乱 | 面包屑按详情页分类、侧边栏高亮按条目分类，规则写入 3.2 与 6.2；验收时检查 `extended_bio_crusher` 等 16 个跨分类变体 |