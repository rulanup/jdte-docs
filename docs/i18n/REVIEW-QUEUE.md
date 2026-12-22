# 首轮原始差异归档

原始 23 个数量差异页和 306 项英文告警已全部裁决。保留首轮原始文本供对照，以下内容不代表当前缺陷。请按顺序查阅 [逐条裁决](EN-REVIEW.md) 中的 S01–S23 和 E001–E306。修复引入的额外 TPS 说明见 N001。

## 中英数量与单位

~~~text
upgrades/ultimate-overclock-upgrade missing mechanics: ; extra: 1 ticks
upgrades/underclock-upgrade missing mechanics: ; extra: 20 tps
upgrades/generator-upgrade missing mechanics: ; extra: 50 %
upgrades/energy-brewing-upgrade missing mechanics: ; extra: 5000 fe
time/time-freezer missing mechanics: 100 mb; extra:
machines/bio-extractor missing mechanics: ; extra: 60 seconds, 75 %, 50 %, 2000 fe, 1200 ticks, 20 ticks
machines/fluid-mixer missing mechanics: 3 ×; extra:
machines/potion-brewer missing mechanics: 400 ticks; extra:
machines/life-extractor missing mechanics: ; extra: 0.45 mb, 0.405 mb
machines/mineral-extractor missing mechanics: ; extra: 20 tps, 1 ×
machines/large-mineral-extractor missing mechanics: ; extra: 1 ×
logistics/item-collector missing mechanics: ; extra: 1 ticks
logistics/energy-transmitter missing mechanics: ; extra: 1 ticks, 0 fe
logistics/creative-energy-cell missing mechanics: ; extra: 5 %
goo/catalyzed-coal missing mechanics: ; extra: 2 ×, 4 ×, 8 ×
goo/fuel missing mechanics: ; extra: 450 fe/mb, 1350 fe/mb, 4050 fe/mb, 12150 fe/mb, 1000 mb, 1000 mb
goo/bio-mother-rock missing mechanics: ; extra: 5 seconds
goo/pattern-goo missing mechanics: ; extra: 8 seconds
goo/glow-goo missing mechanics: ; extra: 10 minutes
fluids/goo missing mechanics: ; extra: 20 tps
fluids/fuel missing mechanics: ; extra: 450 fe/mb, 1350 fe/mb, 4050 fe/mb, 12150 fe/mb, 1000 mb
docs missing mechanics: 16 ×; extra:
kubejs missing mechanics: ; extra: 20 tps, 720 ticks
~~~

## en

- numbers-extra · extended_clicker — extra numbers [2] (check they render a source word numeral)
- numbers-extra · extended_block_breaker — extra numbers [2] (check they render a source word numeral)
- numbers-extra · extended_block_placer — extra numbers [2] (check they render a source word numeral)
- numbers-extra · extended_block_swapper — extra numbers [2] (check they render a source word numeral)
- numbers-extra · extended_dropper — extra numbers [2] (check they render a source word numeral)
- numbers-extra · extended_sensor — extra numbers [2] (check they render a source word numeral)
- numbers-extra · extended_fluid_collector — extra numbers [2] (check they render a source word numeral)
- numbers-extra · extended_fluid_placer — extra numbers [2] (check they render a source word numeral)
- numbers-extra · upgrades/ultimate-capacity-upgrade.summary — extra numbers [50] (check they render a source word numeral)
- numbers · upgrades/overclock-upgrade.summary — missing [1]
- numbers-extra · upgrades/overclock-upgrade#运行间隔与耗电 body — extra numbers [2] (check they render a source word numeral)
- numbers · upgrades/ultimate-overclock-upgrade.summary — missing [10]
- numbers-extra · upgrades/ultimate-overclock-upgrade#机器与供电 body — extra numbers [1] (check they render a source word numeral)
- markdown · upgrades/ultimate-overclock-upgrade#机器与供电 body — bold count 2 != source 0
- links · upgrades/ultimate-overclock-upgrade#强化手杖 body — markdown links differ: [] / missing ["/items/ultimate-time-wand.html"]
- markdown · upgrades/ultimate-overclock-upgrade#强化手杖 body — bold count 0 != source 2
- numbers · upgrades/underclock-upgrade.summary — missing [40]
- numbers-extra · upgrades/underclock-upgrade#节能运行 body — extra numbers [20×1, 1] (check they render a source word numeral)
- links · upgrades/fluid-upgrade.intro — markdown links differ: [] / missing ["/upgrades/capacity-upgrade.html"]
- links · upgrades/fluid-storage-upgrade#自动补液 body — markdown links differ: [] / missing ["/upgrades/fluid-upgrade.html"]
- numbers-extra · upgrades/generator-upgrade.intro — extra numbers [50] (check they render a source word numeral)
- numbers-extra · upgrades/range-upgrade.intro — extra numbers [0, 1] (check they render a source word numeral)
- links · upgrades/range-upgrade.intro — markdown links differ: [] / missing ["/logistics/factory-packer.html"]
- numbers · upgrades/filter-upgrade.summary — missing [9]
- numbers-extra · upgrades/filter-upgrade.intro — extra numbers [2×2] (check they render a source word numeral)
- links · upgrades/filter-upgrade.intro — markdown links differ: [] / missing ["/logistics/item-collector.html"]
- markdown · upgrades/filter-upgrade.intro — bold count 2 != source 0
- links · upgrades/creative-upgrade#适用范围 body — markdown links differ: [] / missing ["/time/time-accelerator.html"]
- links · upgrades/creative-upgrade#生存获取 body — markdown links differ: [] / missing ["/goo/rockmarrow-goo.html#dusktide_goo","/logistics/creative-energy-cell.html","/ruins.html#宝箱"]
- markdown · upgrades/creative-upgrade#生存获取 body — bold count 2 != source 6
- numbers · upgrades/fortune-upgrade#各机器的效果 body — missing [8, 3]
- links · upgrades/fortune-upgrade#各机器的效果 body — markdown links differ: [] / missing ["/machines/crystal-incubator.html","/machines/gel-generator.html","/machines/greenhouse.html","/machines/large-greenhouse.html","/machines/mineral-extractor.html#生产与资源"]
- markdown · upgrades/fortune-upgrade#各机器的效果 body — lists count 0 != source 3
- numbers · upgrades/precision-upgrade.intro — missing [1]
- numbers · upgrades/ae-acceleration-upgrade.intro — missing [1×1] extra [2×2]
- numbers · upgrades/ae-crafting-read-upgrade.intro — missing [2×2]
- numbers · upgrades/ae-output-upgrade#绑定与输出 body — missing [5]
- links · upgrades/ae-output-upgrade#绑定与输出 body — markdown links differ: [] / missing ["/logistics/item-collector.html","/upgrades/advanced-ae-output-upgrade.html"]
- numbers-extra · upgrades/advanced-ae-output-upgrade#绑定与安装 body — extra numbers [1] (check they render a source word numeral)
- links · upgrades/advanced-ae-output-upgrade#绑定与安装 body — markdown links differ: [] / missing ["/upgrades/ae-output-upgrade.html"]
- numbers · upgrades/advanced-ae-output-upgrade#传输速度 body — missing [10, 2147483647×1]
- numbers · upgrades/ae-extraction-upgrade#绑定与锻造 body — missing [1, 2×1, 3]
- markdown · upgrades/ae-extraction-upgrade#绑定与锻造 body — lists count 0 != source 3
- numbers · upgrades/ae-extraction-upgrade#补给规则 body — missing [2]
- numbers · upgrades/essence-conversion-upgrade.intro — missing [1, 3]
- numbers · upgrades/looting-upgrade#选择机器 body — missing [6, 3]
- links · upgrades/looting-upgrade#选择机器 body — markdown links differ: [] / missing ["/machines/bio-crusher.html","/machines/loot-fabricator.html"]
- markdown · upgrades/looting-upgrade#选择机器 body — tables count 0 != source 4
- numbers · upgrades/sharpness-upgrade.intro — missing [5×1]
- links · upgrades/sharpness-upgrade.intro — markdown links differ: [] / missing ["/machines/bio-crusher.html","/upgrades/looting-upgrade.html"]
- numbers · upgrades/energy-brewing-upgrade.intro — missing [1] extra [20×1]
- links · upgrades/thunderstorm-upgrade#安装 body — markdown links differ: [] / missing ["/machines/charged-lightning-rod.html"]
- numbers · upgrades/mixing-upgrade.summary — missing [8]
- links · upgrades/mixing-upgrade#安装与供料 body — markdown links differ: [] / missing ["/machines/fluid-mixer.html"]
- markdown · upgrades/mixing-upgrade#安装与供料 body — bold count 0 != source 2
- links · upgrades/ultimate-mixing-parallel-upgrade#安装与供料 body — markdown links differ: [] / missing ["/machines/fluid-mixer.html"]
- markdown · upgrades/ultimate-mixing-parallel-upgrade#安装与供料 body — bold count 0 != source 2
- numbers · upgrades/advanced-essence-conversion-upgrade.summary — missing [3]
- numbers · upgrades/advanced-essence-conversion-upgrade#升级与绑定 body — missing [3, 1]
- links · upgrades/advanced-essence-conversion-upgrade#升级与绑定 body — markdown links differ: [] / missing ["/items/crafting-pattern.html"]
- markdown · upgrades/advanced-essence-conversion-upgrade#升级与绑定 body — bold count 0 != source 2
- numbers-extra · upgrades/advanced-essence-conversion-upgrade#在温室中使用 body — extra numbers [1] (check they render a source word numeral)
- numbers · upgrades/ultimate-essence-conversion-upgrade#升级与绑定 body — missing [1]
- links · upgrades/ultimate-essence-conversion-upgrade#升级与绑定 body — markdown links differ: [] / missing ["/items/crafting-pattern.html"]
- markdown · upgrades/ultimate-essence-conversion-upgrade#升级与绑定 body — bold count 0 != source 2
- numbers-extra · upgrades/ultimate-essence-conversion-upgrade#在温室中使用 body — extra numbers [1] (check they render a source word numeral)
- numbers · time/time-accelerator#扩展高级时间加速器 body — missing [8×1]
- numbers · time/entity-accelerator#扩展实体加速器 body — missing [8×1]
- numbers-extra · time/entity-accelerator#工作机制 body — extra numbers [2] (check they render a source word numeral)
- numbers · time/time-freezer.intro — missing [100]
- numbers-extra · time/time-freezer#功能 body — extra numbers [100×1] (check they render a source word numeral)
- numbers · time/time-freezer#管理指令 body — missing [8]
- links · machines/bio-extractor#选择机型 body — markdown links differ: [] / missing ["/config.html#common-upgrades-baseAreaRadius","/machines/life-extractor.html","/upgrades/range-upgrade.html"]
- markdown · machines/bio-extractor#选择机型 body — tables count 0 != source 4
- numbers-extra · machines/bio-extractor#常见采集目标 body — extra numbers [75×1, 50×1, 1200×1, 60, 2000×1, 20] (check they render a source word numeral)
- links · machines/gel-generator#扩展机型的新配方 body — markdown links differ: [] / missing ["/fluids/fuel.html","/goo/catalyzed-coal.html","/goo/rockmarrow-goo.html"]
- markdown · machines/gel-generator#扩展机型的新配方 body — lists count 0 != source 3
- numbers · machines/gel-generator#功能 body — missing [8×1, 1]
- links · machines/glue-activator.intro — markdown links differ: [] / missing ["/goo/rockmarrow-goo.html"]
- numbers · machines/fluid-stabilizer#扩展流体稳定器 body — missing [8]
- links · machines/fluid-mixer.intro — markdown links differ: [] / missing ["/kubejs.html"]
- numbers · machines/fluid-mixer#储罐与槽位结构 body — missing [1]
- links · machines/fluid-mixer#混合升级与并行 body — markdown links differ: [] / missing ["/upgrades/mixing-upgrade.html","/upgrades/ultimate-mixing-parallel-upgrade.html"]
- numbers · machines/fluid-mixer#升级效果 body — missing [3×1, 1×1, 2×1]
- numbers · machines/infusion-machine#槽位 body — missing [3] extra [1×1]
- links · machines/infusion-machine#槽位 body — markdown links differ: [] / missing ["/items/spawn-eggs.html","/upgrades/capacity-upgrade.html"]
- numbers · machines/infusion-machine#生命流体蜜蜂 body — missing [1]
- numbers · machines/potion-brewer#机器定位 body — missing [3]
- numbers · machines/potion-brewer#酿造流程 body — missing [3×2]
- numbers · machines/potion-brewer#物品自动化 body — missing [3]
- numbers · machines/potion-brewer#费用折算 body — missing [400×1]
- numbers · machines/loot-fabricator.intro — missing [1×2, 4×4, 8, 3]
- links · machines/loot-fabricator.intro — markdown links differ: [] / missing ["/items/spawn-eggs.html"]
- links · machines/life-extractor.intro — markdown links differ: ["/machines/bio-crusher.html"] / missing []
- numbers-extra · machines/life-extractor#生命流体生成 body — extra numbers [100×1, 0.45, 0405] (check they render a source word numeral)
- links · machines/life-extractor#生命流体生成 body — markdown links differ: [] / missing ["/fluids/life.html"]
- numbers · machines/life-extractor#低卡顿批处理 body — missing [4×1]
- numbers · machines/life-breeder#模式 body — missing [6]
- numbers · machines/life-synthesis-vat#放置与拆除 body — missing [2] extra [17, 3×1]
- numbers · machines/greenhouse#快速使用 body — missing [4]
- numbers · machines/greenhouse#生产与容量 body — missing [1×1, 2×1, 3]
- numbers · machines/greenhouse#升级与自动化 body — missing [3]
- numbers · machines/large-greenhouse.summary — missing [12]
- numbers · machines/large-greenhouse.intro — missing [9] extra [10, 12]
- markdown · machines/large-greenhouse.intro — bold count 2 != source 4
- numbers · machines/large-greenhouse#核心参数 body — missing [1×1, 9×1, 2, 3]
- numbers-extra · machines/mineral-extractor#第一次开机 body — extra numbers [20×1] (check they render a source word numeral)
- links · machines/mineral-extractor#第一次开机 body — markdown links differ: [] / missing ["/items/mineral-survey.html","/machines/large-mineral-extractor.html"]
- numbers · machines/mineral-extractor#生产与资源 body — missing [1×2, 2, 3]
- numbers · machines/mineral-extractor#过滤与自动化 body — missing [1]
- links · machines/mineral-extractor#过滤与自动化 body — markdown links differ: [] / missing ["/items/mineral-survey.html","/machines/large-mineral-extractor.html"]
- numbers · machines/large-mineral-extractor.intro — missing [4×2] extra [18, 1]
- numbers · machines/bio-factory#快速使用 body — missing [3×1]
- numbers · machines/bio-factory#槽位与资源 body — missing [1×1, 3, 8] extra [16]
- numbers · machines/bio-factory#配方兼容 body — missing [16, 3, 0×1, 4]
- numbers · machines/bio-factory#升级与自动化 body — missing [4]
- numbers · machines/crystal-incubator.intro — missing [9]
- links · machines/crystal-incubator#培育矿物母岩 body — markdown links differ: [] / missing ["/goo/rockmarrow-goo.html"]
- numbers · machines/crystal-incubator#运行参数 body — missing [9, 6]
- numbers-extra · machines/charged-lightning-rod#放置与启动 body — extra numbers [2] (check they render a source word numeral)
- links · machines/charged-lightning-rod#放置与启动 body — markdown links differ: [] / missing ["/upgrades/thunderstorm-upgrade.html"]
- markdown · machines/charged-lightning-rod#放置与启动 body — advice count 0 != source 2
- numbers · machines/charged-lightning-rod#供电预算 body — missing [2]
- numbers · extended/extended-machines.summary — missing [8]
- numbers-extra · extended/extended-machines.intro — extra numbers [2×1] (check they render a source word numeral)
- links · extended/extended-machines.intro — markdown links differ: [] / missing ["/extended/extended-upgrade.html"]
- numbers · extended/extended-machines#扩展煤炭发电器 body — missing [8]
- numbers · extended/extended-machines#扩展燃液发电器 body — missing [8]
- numbers-extra · extended/extended-upgrade#使用方法 body — extra numbers [2] (check they render a source word numeral)
- markdown · extended/extended-upgrade#使用方法 body — lists count 0 != source 3
- numbers · extended/extended-upgrade#支持的机器 body — missing [2]
- links · extended/extended-upgrade#支持的机器 body — markdown links differ: ["/time/time-accelerator.html"] / missing ["/time/entity-accelerator.html#extended_entity_accelerator"]
- markdown · extended/extended-upgrade#支持的机器 body — tables count 6 != source 21
- numbers · logistics/item-collector.intro — missing [8]
- links · logistics/item-collector#使用方法 body — markdown links differ: [] / missing ["/upgrades/ae-crafting-read-upgrade.html"]
- numbers · logistics/energy-transmitter.intro — missing [8×1, 0]
- numbers-extra · logistics/energy-transmitter#工作方式 body — extra numbers [0, 1, 2] (check they render a source word numeral)
- code · logistics/energy-transmitter#工作方式 body — inline code span count 1 != source 0 (formula spans must stay in backticks)
- numbers · logistics/energy-transmitter#升级与界面 body — missing [0]
- code · logistics/energy-transmitter#升级与界面 body — technical inline code changed or missing: ["IFusionInjector"]
- code · logistics/energy-transmitter#升级与界面 body — inline code span count 1 != source 2 (formula spans must stay in backticks)
- numbers-extra · logistics/creative-energy-cell#生存获取 body — extra numbers [5] (check they render a source word numeral)
- links · logistics/creative-energy-cell#生存获取 body — markdown links differ: [] / missing ["/goo/rockmarrow-goo.html#dusktide_goo","/ruins.html#宝箱"]
- markdown · logistics/creative-energy-cell#生存获取 body — bold count 2 != source 4
- markdown · logistics/creative-energy-cell#供电 body — tables count 0 != source 5
- numbers · items/eclipsealloy-wrench#框选作用范围 body — missing [1]
- numbers-extra · items/ultimate-time-wand#强化升级 body — extra numbers [10] (check they render a source word numeral)
- links · items/ultimate-time-wand#强化升级 body — markdown links differ: [] / missing ["/upgrades/ultimate-overclock-upgrade.html"]
- code · items/ultimate-time-wand#强化升级 body — inline code span count 2 != source 1 (formula spans must stay in backticks)
- markdown · items/ultimate-time-wand#强化升级 body — bold count 6 != source 4
- numbers-extra · items/large-fuel-canister.summary — extra numbers [40] (check they render a source word numeral)
- numbers-extra · items/large-fuel-canister.intro — extra numbers [4, 1] (check they render a source word numeral)
- numbers · items/large-fuel-canister#燃烧规则 body — missing [4, 1]
- numbers-extra · items/large-pocket-generator.intro — extra numbers [4×1, 1] (check they render a source word numeral)
- numbers · items/large-pocket-generator#特性 body — missing [4, 1]
- numbers · items/large-potion-canister.summary — missing [4000]
- numbers-extra · items/large-potion-canister.intro — extra numbers [4, 1] (check they render a source word numeral)
- numbers · items/large-potion-canister#批量灌装规则 body — missing [4×1, 1]
- numbers · items/crafting-pattern.intro — missing [1]
- numbers · items/crafting-pattern#在铁砧中绑定 body — missing [1, 3]
- links · items/time-fluid-catalyst.intro — markdown links differ: [] / missing ["/machines/fluid-mixer.html"]
- numbers-extra · items/life-apple.intro — extra numbers [1] (check they render a source word numeral)
- links · items/life-apple.intro — markdown links differ: [] / missing ["/machines/infusion-machine.html"]
- numbers · items/life-apple#成长规则 body — missing [1, 10×1, 100×1] extra [1000×1, 670×1, 6670×1]
- markdown · items/life-apple#成长规则 body — tables count 17 != source 12
- links · items/life-fluid-bucket#获取与使用 body — markdown links differ: [] / missing ["/fluids/life.html","/goo/bio-mother-rock.html","/items/player-clone-module.html#培育和维生","/machines/infusion-machine.html","/machines/loot-fabricator.html"]
- numbers · items/spawn-eggs#首领刷怪蛋 body — missing [64000] extra [64]
- links · items/spawn-eggs#首领刷怪蛋 body — markdown links differ: [] / missing ["/items/boss-essences.html","/machines/infusion-machine.html","/machines/loot-fabricator.html"]
- numbers · items/spawn-eggs#通用配方 body — missing [3]
- numbers · items/repair-talisman#随身修复 body — missing [1]
- links · items/factory-package#从选区到包裹 body — markdown links differ: [] / missing ["/logistics/factory-packer.html"]
- markdown · items/guide#查一台机器 body — bold count 0 != source 6
- markdown · items/guide#查一台机器 body — lists count 0 != source 3
- links · items/guide#跟着演示做一次 body — markdown links differ: [] / missing ["/goo/rockmarrow-goo.html"]
- numbers · goo/rockmarrow-goo#第一次催化 body — missing [1, 2, 3, 4]
- links · goo/rockmarrow-goo#第一次催化 body — markdown links differ: [] / missing ["/machines/glue-activator.html"]
- markdown · goo/rockmarrow-goo#第一次催化 body — lists count 0 != source 3
- numbers-extra · goo/rockmarrow-goo#选择原料 body — extra numbers [3, 4] (check they render a source word numeral)
- links · goo/rockmarrow-goo#选择原料 body — markdown links differ: [] / missing ["/goo/alloys.html","/goo/soil.html"]
- code · goo/rockmarrow-goo#选择原料 body — inline code span count 4 != source 0 (formula spans must stay in backticks)
- markdown · goo/rockmarrow-goo#选择原料 body — bold count 6 != source 0
- markdown · goo/rockmarrow-goo#选择原料 body — tables count 0 != source 6
- markdown · goo/rockmarrow-goo#选择原料 body — lists count 3 != source 0
- links · goo/rockmarrow-goo#自动化与稀有产物 body — markdown links differ: [] / missing ["/goo/catalyzed-coal.html","/logistics/creative-energy-cell.html","/machines/gel-generator.html","/ruins.html","/upgrades/creative-upgrade.html"]
- shape · goo/alloys.intro — intro should stay empty
- numbers · goo/alloys#从矿簇到机器 body — missing [20, 26, 31, 36, 3, 4]
- links · goo/alloys#从矿簇到机器 body — markdown links differ: [] / missing ["/goo/rockmarrow-goo.html","/machines/fluid-stabilizer.html","/machines/greenhouse.html","/time/time-accelerator.html","/upgrades/ultimate-overclock-upgrade.html"]
- markdown · goo/alloys#从矿簇到机器 body — tables count 0 != source 6
- numbers · goo/soil#催化耕地 body — missing [2×1, 7] extra [4×1, 1]
- links · goo/soil#催化耕地 body — markdown links differ: [] / missing ["/goo/rockmarrow-goo.html"]
- markdown · goo/soil#催化耕地 body — tables count 6 != source 3
- numbers · goo/catalyzed-coal#原料与产量 body — missing [3×1]
- links · goo/catalyzed-coal#原料与产量 body — markdown links differ: [] / missing ["/fluids/fuel.html"]
- numbers-extra · goo/fuel#使用方法 body — extra numbers [450, 1350, 4050, 12150, 1] (check they render a source word numeral)
- links · goo/fuel#使用方法 body — markdown links differ: [] / missing ["/fluids/fuel.html"]
- markdown · goo/fuel#使用方法 body — lists count 4 != source 0
- links · goo/bio-mother-rock.intro — markdown links differ: [] / missing ["/fluids/life.html","/items/player-clone-module.html"]
- numbers · goo/pattern-goo.intro — missing [8]
- numbers · goo/morph-goo.intro — missing [5]
- numbers · goo/morph-goo#潮幕水闸 body — missing [8]
- numbers · goo/terrain-goo.intro — missing [8, 13]
- markdown · goo/terrain-goo.intro — advice count 0 != source 2
- numbers · goo/glow-goo.intro — missing [4]
- numbers · goo/glow-goo#精确涂刷 body — missing [0]
- links · goo/fluids#使用方法 body — markdown links differ: [] / missing ["/fluids/goo.html","/fluids/special.html"]
- markdown · goo/fluids#使用方法 body — lists count 0 != source 2
- numbers · goo/parasitic-goo#寄生加速 body — missing [4]
- code · goo/parasitic-goo#寄生加速 body — technical inline code changed or missing: ["jdte:parasite_families/"]
- code · goo/parasitic-goo#寄生加速 body — inline code span count 0 != source 1 (formula spans must stay in backticks)
- links · goo/network#先连通两个木桶 body — markdown links differ: [] / missing ["/goo/parasitic-goo.html"]
- numbers · goo/network#接收设置 body — missing [0]
- numbers · goo/network#四种线路 body — missing [8×1]
- numbers-extra · goo/network#库存与配料 body — extra numbers [4×1] (check they render a source word numeral)
- markdown · goo/network#库存与配料 body — bold count 2 != source 0
- numbers · items/player-clone-module#部署与接管 body — missing [1, 2, 3]
- markdown · items/player-clone-module#部署与接管 body — bold count 0 != source 4
- markdown · items/player-clone-module#部署与接管 body — lists count 0 != source 3
- numbers · items/player-clone-module#录制与播放 body — missing [5]
- markdown · items/player-clone-module#录制与播放 body — bold count 0 != source 2
- links · items/player-clone-module#读取生物外观 body — markdown links differ: [] / missing ["/goo/bio-mother-rock.html"]
- numbers · items/player-clone-module#培育和维生 body — missing [4, 8]
- numbers · items/player-clone-module#劳工模块 body — missing [1, 2, 3, 8]
- markdown · items/player-clone-module#回收 body — bold count 0 != source 2
- numbers · fluids/life#一桶能做什么 body — missing [1000×2, 4, 2000, 5, 200×1] extra [2]
- links · fluids/life#一桶能做什么 body — markdown links differ: [] / missing ["/fluids/special.html#life_goo_fluid_source","/goo/bio-mother-rock.html","/items/life-apple.html","/items/player-clone-module.html#clone_life_support","/items/player-clone-module.html#培育和维生","/machines/loot-fabricator.html"]
- markdown · fluids/life#一桶能做什么 body — tables count 0 != source 7
- numbers-extra · fluids/life#持续供液 body — extra numbers [5, 200] (check they render a source word numeral)
- links · fluids/life#持续供液 body — markdown links differ: [] / missing ["/logistics/fluid-sender.html"]
- numbers · fluids/goo#制作第一桶 body — missing [1000] extra [1]
- numbers · fluids/goo#布置催化槽 body — missing [1, 2, 3] extra [20]
- links · fluids/goo#布置催化槽 body — markdown links differ: [] / missing ["/goo/alloys.html"]
- markdown · fluids/goo#布置催化槽 body — lists count 0 != source 3
- links · fluids/goo#选对凝胶 body — markdown links differ: [] / missing ["/fluids/fuel.html","/fluids/special.html","/goo/rockmarrow-goo.html"]
- links · fluids/special#给生命凝胶流体补液 body — markdown links differ: [] / missing ["/fluids/life.html","/goo/bio-mother-rock.html"]
- links · fluids/special#保存样本与控制流向 body — markdown links differ: [] / missing ["/goo/glow-goo.html","/goo/pattern-goo.html","/goo/terrain-goo.html"]
- markdown · fluids/special#保存样本与控制流向 body — lists count 0 != source 3
- numbers-extra · fluids/fuel#从原液到发电 body — extra numbers [1×1] (check they render a source word numeral)
- links · fluids/fuel#从原液到发电 body — markdown links differ: [] / missing ["/extended/extended-machines.html#extended_fluid_generator","/fluids/goo.html","/goo/catalyzed-coal.html"]
- markdown · fluids/fuel#从原液到发电 body — tables count 0 != source 6
- markdown · fluids/fuel#从原液到发电 body — lists count 4 != source 0
- links · fluids/fuel#连续生产 body — markdown links differ: [] / missing ["/machines/fluid-mixer.html","/machines/gel-generator.html"]
- numbers · docs#安装与检查 body — missing [1×1, 2×2, 3]
- links · docs#安装与检查 body — markdown links differ: [] / missing ["/upgrades/ae-acceleration-upgrade.html"]
- code · docs#安装与检查 body — technical inline code changed or missing: ["-sources","mods"]
- code · docs#安装与检查 body — inline code span count 3 != source 5 (formula spans must stay in backticks)
- markdown · docs#安装与检查 body — bold count 0 != source 2
- markdown · docs#安装与检查 body — lists count 0 != source 3
- markdown · docs#安装与检查 body — advice count 0 != source 2
- links · docs#升级旧存档 body — markdown links differ: [] / missing ["/logistics/energy-transmitter.html"]
- numbers · docs#从一块矿石开始 body — missing [1, 2, 3]
- links · docs#从一块矿石开始 body — markdown links differ: [] / missing ["/goo/alloys.html"]
- markdown · docs#从一块矿石开始 body — lists count 0 != source 3
- shape · docs#第一条生产线 — body should stay empty for heading-only parent
- links · docs#制造时间流体 body — markdown links differ: [] / missing ["/items/time-fluid-catalyst.html","/machines/fluid-stabilizer.html"]
- numbers · docs#加快机器运行 body — missing [16×1]
- links · docs#加快机器运行 body — markdown links differ: ["/time/time-accelerator.html"] / missing ["/fluids.html","/time/time-accelerator.html#basic_time_accelerator"]
- links · docs#调整产能 body — markdown links differ: [] / missing ["/logistics/item-receiver.html","/upgrades/overclock-upgrade.html"]
- links · docs#连接生产线 body — markdown links differ: [] / missing ["/goo/parasitic-goo.html"]
- links · docs#继续探索 body — markdown links differ: ["/machines/greenhouse.html"] / missing ["/goo/morph-goo.html","/goo/pattern-goo.html","/goo/soil.html"]
- markdown · docs#继续探索 body — bold count 0 != source 6
- markdown · docs#继续探索 body — lists count 0 != source 3
- markdown · docs#找不到配方时 body — lists count 0 != source 3
- markdown · config#修改前先确认文件 body — bold count 0 != source 6
- markdown · config#修改前先确认文件 body — lists count 0 != source 3
- links · kubejs#选择修改方式 body — markdown links differ: [] / missing ["/config.html#common-bioFactory","/config.html#common-content","/config.html#common-greenhouse","/config.html#common-lootFabricator"]
- code · kubejs#选择修改方式 body — technical inline code changed or missing: ["disabledBlocks","disabledRecipes","false","jdte","my_pack","recipeGenerationEnabled"]
- code · kubejs#选择修改方式 body — inline code span count 2 != source 6 (formula spans must stay in backticks)
- markdown · kubejs#选择修改方式 body — tables count 0 != source 6
- numbers · kubejs#修改晦潮凝胶的成功率 body — missing [1×1] extra [20]
- links · kubejs#修改晦潮凝胶的成功率 body — markdown links differ: [] / missing ["/logistics/creative-energy-cell.html","/ruins.html#宝箱","/upgrades/creative-upgrade.html"]
- code · kubejs#修改晦潮凝胶的成功率 body — technical inline code changed or missing: ["item_output","output","ticks: 720","tier: 4"]
- code · kubejs#修改晦潮凝胶的成功率 body — inline code span count 1 != source 5 (formula spans must stay in backticks)
- links · kubejs#让温室用水种小麦 body — markdown links differ: [] / missing ["/machines/greenhouse.html","/machines/large-greenhouse.html"]
- code · kubejs#让温室用水种小麦 body — technical inline code changed or missing: ["outputs"]
- code · kubejs#让温室用水种小麦 body — inline code span count 2 != source 3 (formula spans must stay in backticks)
- numbers · kubejs#用标签匹配灌注原料 body — missing [4, 1]
- links · kubejs#用标签匹配灌注原料 body — markdown links differ: [] / missing ["/machines/infusion-machine.html"]
- links · kubejs#按生物指定提取流体 body — markdown links differ: [] / missing ["/machines/life-extractor.html"]
- code · kubejs#按生物指定提取流体 body — technical inline code changed or missing: ["energy"]
- code · kubejs#按生物指定提取流体 body — inline code span count 4 != source 5 (formula spans must stay in backticks)
- links · ruins#宝箱 body — markdown links differ: [] / missing ["/logistics/creative-energy-cell.html","/upgrades/creative-upgrade.html"]
- numbers · ruins#母岩与试验田 body — missing [6, 2, 8]
- links · ruins#母岩与试验田 body — markdown links differ: ["/goo/rockmarrow-goo.html"] / missing ["/goo/soil.html"]
- links · fluids.intro — markdown links differ: [] / missing ["/fluids/fuel.html","/fluids/goo.html","/fluids/life.html","/fluids/special.html","/items/time-fluid-catalyst.html"]
- numbers-extra · extended.intro — extra numbers [1.0, 0.0] (check they render a source word numeral)
- links · items.intro — markdown links differ: [] / missing ["/config.html#common-content"]
- code · items.intro — technical inline code changed or missing: ["showFumoDolls"]
- code · items.intro — inline code span count 0 != source 1 (formula spans must stay in backticks)
- numbers · common/bioCrusher.bioCrusherOutputSlotsPerCapacityUpgradeMultiplier.desc — missing [2, 18]
- numbers · common/lootFabricator.baseTimeFluidCost.desc — missing [1]
- numbers · common/repairTalisman.energyPerDurability.desc — missing [1]
- numbers · extended_time_accelerator — missing [8]
- numbers · extended_fluid_generator — missing [8]
- numbers · clone_chamber — missing [4]
- numbers · 1.0.0.0 — missing [12]
- numbers · 0.6.4.5 — missing [14]
- numbers · 0.6.0 — missing [2]
- rates · time/time-freezer#功能 — ["100 mb"] → ["100 fe","100 mb"]
- rates · machines/bio-extractor#常见采集目标 — ["1000 mb","12.5 %","2000 fe","3000 fe","50 %","5000 fe","75 %"] → ["1000 mb","12.5 %","2000 fe","2000 fe","3000 fe","50 %","50 %","5000 fe","75 %","75 %"]
- rates · machines/life-extractor#生命流体生成 — ["0.1 mb","0.5 mb","1 mb","10 %"] → ["0.1 mb","0.405 mb","0.45 mb","0.5 mb","1 mb","10 %"]
- rates · logistics/energy-transmitter#工作方式 — [] → ["0 fe"]
- rates · logistics/creative-energy-cell#生存获取 — ["0.1 %","1 %"] → ["0.1 %","1 %","5 %"]
- rates · goo/fuel#使用方法 — ["1000 mb"] → ["1000 mb","1000 mb","1000 mb","12150 fe/mb","1350 fe/mb","4050 fe/mb","450 fe/mb"]
- rates · fluids/life#一桶能做什么 — ["1000 mb","1000 mb","1000 mb","200 fe","200 mb","2000 mb","5 mb","500 fe"] → ["1000 mb","1000 mb","1000 mb","200 mb","2000 mb","500 fe"]
- rates · fluids/life#持续供液 — [] → ["200 fe","5 mb"]
- rates · fluids/fuel#从原液到发电 — ["1000 mb"] → ["1000 mb","1000 mb","12150 fe/mb","1350 fe/mb","4050 fe/mb","450 fe/mb"]

## ja

- rates · logistics/creative-energy-cell#供电 — ["64000 fe"] → ["64000 fe/t"]

## zh-TW

本轮规则无提示。

## ko

- numbers-extra · machines/greenhouse#生产与容量 body — extra numbers [1×1] (check they render a source word numeral)
- numbers-extra · machines/greenhouse#KubeJS可配置流体 body — extra numbers [1] (check they render a source word numeral)
- numbers-extra · items/repair-talisman#随身修复 body — extra numbers [1×1] (check they render a source word numeral)
- numbers-extra · fluids/life#怎样获得 body — extra numbers [1] (check they render a source word numeral)
- rates · logistics/range-blocker#主要模式 — ["1 fe","1 fe/t","250 fe"] → ["1 fe/t","1 fe/t","250 fe/t"]
- rates · logistics/creative-energy-cell#供电 — ["64000 fe"] → ["64000 fe/t"]

## pt-BR

- rates · logistics/range-blocker#主要模式 — ["1 fe","1 fe/t","250 fe"] → ["1 fe/t","1 fe/t","250 fe/t"]

## ru

本轮规则无提示。

## de

本轮规则无提示。

## es

- rates · logistics/range-blocker#主要模式 — ["1 fe","1 fe/t","250 fe"] → ["1 fe/t","1 fe/t","250 fe/t"]

## fr

- rates · logistics/range-blocker#主要模式 — ["1 fe","1 fe/t","250 fe"] → ["1 fe/t","1 fe/t","250 fe/t"]
