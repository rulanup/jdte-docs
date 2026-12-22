# 翻译及机制核对

## 已修正

- 高风险，十语言 logistics/creative-energy-cell。GuideME 原文也声称秒传输会补满设备并显示上一秒总量。CreativeEnergyCellBE.tickServer 在 gameTime 能被 20 整除时才做秒传输，instantTransfer 或 ignoreTransferLimit 任一开启就把每面预算从 64,000 改为 Integer.MAX_VALUE。每面调用 receiveEnergy，记录接受总量并限制为 int。CreativeEnergyCellContainer.getLastTransferred 读槽 2，CreativeEnergyCellScreen 显示 FE/s。文档现明确该读数对应最近一次传输，接收端仍能限流。没有更改模组或手册。
- 高风险，content/locales/en/pages.json。此前凝胶混合只写操作，没有写产量。machines/fluid-mixer、fluids/goo、fluids/special 现明确 1 B 输入和 1 B 输出。data/jdte/recipe/fluid_mixer/rockmarrow_goo_fluid.json 核得 1 团凝胶、1,000 mB 多态流体、100 刻、5,000 FE 和 1,000 mB 产物。
- 同文件 fluids/life 补回普通分身所需的 1 B 以及高级分身要求的已取样高级核心。抢夺升级分开叙述两种机器各自的 50% 判定。扩展升级和顶级超频把生存合成与互斥提示放回导言。补充容量、超频与混合器的交叉引用。
- js/site.js 增加英文别名精确匹配与一次 Escape 关闭。tools/lib/locales.mjs 单次还原保护符，拒绝私用字符碰撞，保留日语「液体配置機」等已翻译字段。模板仍有按长度匹配的中文词表，并未完全转换为结构化键。增加 UI 键集合比对。俄语静态数量按 Intl.PluralRules 变化，动态计数沿用不依赖名词词形的短句。

## 证据与边界

以 Git 518c20ab 的 src/main/java/com/jdte 和 src/main/resources 为基准。

- common/upgrades/UpgradeHelper.java 的通用能耗逻辑优先处理创造和顶级超频，后者每次 50 倍。通用每刻执行次数受红石控制，顶级 10，普通 2。500 FE × 50 × 10 为 250,000 FE/t。特殊机器还须看各自实现。
- data/jdte/recipe/gel_catalysis/creative_energy_cell.json 与 creative_upgrade.json 分别用高级能量传输器和扩展时间加速器，均为四级、720 刻，概率为千分之一和百分之一。CatalysisGooBE 失败输出空气。loot_table/chests/gel_ruins/hidden.json 同池权重 5、1、94，英文附述的另一种奖励 5% 有依据。
- common/blockentities/CloneStationBE 在 FE 不足时退出，流体不足先尝试从物品补液，仍不足则不扣 FE。common/integrations/ae2/AEExtractionNetworkIntegration 检查已加载位置、活动无线访问点和网格，未接收部分尝试返还，返还失败会记日志。AEExtractionFluidPolicy 优先已有流体，另有缓存分支。没有运行游戏验证跨维度、断网或区块卸载时序。
- 韩语四项 numbers-extra 对应 repair-talisman 每点耐久、greenhouse 每张卡、同页 time_fluid 每次收获、fluids/life 每点生命值。数字 1 有对应含义，保留原警告。比对每刻费用时注意区分工作刻和持续扣费，日语毎ティック、韩语틱당、法语 par tick 均可表达每刻。

## 第二轮机制与配方修复

以下路径均相对 518c20ab 的 src/main/resources/data/jdte 或 src/main/java/com/jdte。每条原始告警和结论见 [EN-REVIEW.md](EN-REVIEW.md)。多个检查可能描述同一个问题。

|问题|证据与修复|
|---|---|
|高级 AE 输出的物品上限与流体预算混写|common/manager/AEOutputManager.java 第 80、118–119、155 行。高级分支最多循环 10 次，空轮提前结束。物品和流体分别处理。common/integrations/ae2/AEOutputNetworkIntegration.java 从第 63 行收集物品源并交给 AEItemBatchTransfer 按键汇总模拟写入。总数为 long。2,147,483,647 mB 限制单轮流体抽取。修正 content/pages/upgrades/advanced-ae-output-upgrade.md 和全部九份译文，避免把整批物品限制为同一个数或暗示只能二选一。|
|精华转化升级的错误材料和工作台|recipe/advanced_essence_conversion_upgrade.json 和 ultimate_essence_conversion_upgrade.json 都是 smithing_transform。英文把两档模板误写为下界合金模板，高级卡还误用钻石。已按 Celestigem 和 Eclipse Alloy 对应模板恢复，分别添加 Celestigem 和时间水晶。巴葡顶级卡的首步由 Bigorna 改成 mesa de forja，后续样板绑定保留铁砧。|
|错误的凝胶土壤合成路线|recipe/gel_catalysis 下四份 *_soil.json 指向 JDT 的 goosoil_tier1 至 tier4。英文移除一团凝胶配四泥土的说明，保留原料、四档时间、阶段和开关条件。|
|付费条件与工作量|TimeFreezerConfig.java 两个 perTick 字段均默认 100。功能段同时保留 FE、时间流体、缺液停止和创造豁免。AdvancedPotionBrewerBE 的计费按原版 400 刻步长折算。Fluid Mixer 的普通超频为每次三倍费用。|
|英文操作和导航缺项|content/locales/en/pages.json 补了扩展升级的数据保留、引雷针真实闪电警告、AE2 单独补液、手册导航、示例脚本参数以及旧档迁移材料。advanced_energy_transmitter.json 确认星棱锭、JDT 能量传输器、时间水晶块。英语 config.json 补每张容量卡默认 9×2=18 输出格，summaries.json 补 8 槽和普通克隆所需四锭，releases.json 补发布说明。|

### 交叉回归

八种新增语言均重新比对正式包。四个韩语数词提示维持上轮结论。日、韩的创造能量单元以每刻作前置状语。韩、西、法、巴葡的范围屏蔽器保留工作刻与持续消耗的差别，工作时分别 250、1 FE，消音启用期间每刻 1 FE。上述合计六个 rates 提示是识别范围导致的差异，未改写成统一的持续消耗。德、俄、繁中无剩余规则提示。

### 裁决的有效期

- en-decisions.json 的 general 记录整个页面、配置节或单个名称、摘要、版本对应的两侧 SHA-256 和当前完整诊断数组。strict 同时绑定完整原始 Markdown 和英文页面。正文挪段时，同页旧结论整体失效。原始记录编号对应 EN-REVIEW.md。
- node tools/i18n/review.mjs 每次从实时源文件重新准备审查包，再按语言比对。node tools/i18n/counts.mjs 保留原始多重集断言并单独报告待审页。出现新告警、诊断变化、原告警消失、内容变化或类别 5 均须处理。两项都检查，不能仅运行构建。源文基线更新不会自动更新裁决。
- 后续应逐项核对变更，修正文案后只更新对应条目的证据、内容指纹和实际诊断，保留原始记录。新增术语、其他模组更新、机制变化均应结合新源码复核。没有无条件按语言或告警类型跳过的规则。指纹检测变化，不能替代语义审查。
