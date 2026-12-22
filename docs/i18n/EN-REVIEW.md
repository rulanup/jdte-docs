# 中英差异裁决清单

基准为 JDTE 1.0.0.0，Git 518c20ab。S 为原 23 个数量差异页，E 为原 306 项英文提示，N 为修复新增的提示。按原顺序从 1 编号。类别 1 为译文错误已修，2 为源文错误已同步，3 为语义等价，4 为合理本地化，5 为证据不足。完整原始诊断、当前诊断与内容指纹见 [en-decisions.json](en-decisions.json)。

|编号|类别|位置与检查项|裁决依据|
|---|---|---|---|
|S01|3|upgrades/ultimate-overclock-upgrade|UpgradeHelper.getEffectiveTickSpeed 固定间隔 1 刻，getExecutionMultiplier 为 10，每次 50 倍。1 tick 补明机器间隔，未把每刻操作数写成间隔。|
|S02|3|upgrades/underclock-upgrade|40 刻在正常 20 TPS 下为 2 秒，单次 500 FE × 20% = 100 FE。英文显式给出换算前提。|
|S03|3|upgrades/generator-upgrade|双倍燃料得三倍电量，单位燃料为原来的 3/2，即增加 50%，不是仅剩 50%。|
|S04|3|upgrades/energy-brewing-upgrade|AdvancedPotionBrewerConfig.energyPerBlazePowder 默认 5000。英文将括号省略的 FE 补齐，一次充能支持 20 次酿造。已明确与烈焰粉的关系。|
|S05|1|time/time-freezer|TimeFreezerConfig.energyPerTick 和 fluidPerTick 均默认 100。导言补回持续供液量，功能段同时给出两种每刻成本、缺液停止和创造豁免。|
|S06|3|machines/bio-extractor|bio_extractor/chicken.json 指定羽毛 2 根 75%、蛋 1 枚 50%、2000 FE、1200 刻。英文表前另解读独立判定，双空概率 25% × 50% = 12.5%，60 秒按 20 TPS 计算。BioExtractorBE 的扫描间隔 20 刻不同于每只鸡的冷却。|
|S07|3|machines/fluid-mixer|triples 即 3 倍。已明确标为每次操作 3×，每刻两次，避免与每刻合计六倍混读。|
|S08|3|machines/potion-brewer|AdvancedPotionBrewerBE 按 600×256/400 = 384 步折算。英文原以 full saved-step 表达，已明确最快档按 400 刻计费，未把普通档改成 399 刻。|
|S09|3|machines/life-extractor|LifeExtractorBE 的分段公式与 LifeExtractorConfig 的 10% 衰减。前百点每点 0.5 mB，接着 0.5×0.9 和 0.45×0.9，分别为 0.45 和 0.405 mB。|
|S10|3|machines/mineral-extractor|20 TPS 是两种机型共用的速率前提，64 与 256 批每秒。1× 表示未加速的基础档。|
|S11|3|machines/large-mineral-extractor|1× 是仅供 FE 的基础档。4× 为相对普通机的基础工作量，两个倍率基准不同。|
|S12|3|logistics/item-collector|during one tick 对应同一刻合并掉落物，并未更改扫描间隔。|
|S13|3|logistics/energy-transmitter|one tick 对应单刻不扫描全区，0 FE 对应界面小节的按需 ME 取电和零缓存。不是免费供能。|
|S14|3|logistics/creative-energy-cell|gel_ruins/hidden.json 单池权重 5、1、94。英文额外说明升级卡 5%，能量单元仍 1%，与世界催化的 0.1% 分开。|
|S15|3|goo/catalyzed-coal|中文并列 2、4、8、16 倍，英文每档都标 ×，分别对应四级燃烧速度，未改变熔炉产量。|
|S16|3|goo/fuel|JDTEFluids.FuelFluid 四档单位热值依次为 450、1350、4050、12150 FE/mB。英文逐档写单位。fluid_mixer/unrefined_* 的液体输入和输出各 1000 mB，等于 1 B。|
|S17|3|goo/bio-mother-rock|五秒写作 five seconds，要求生物处于三格内且脚下空间可替换，不是五刻。|
|S18|4|goo/pattern-goo|总览和具体示例各提到约八秒，同一轮相邻宿主染覆，不是累计十六秒。|
|S19|3|goo/glow-goo|十分钟写作 ten minutes，指流体蒸发时间，不是永久涂刷的持续时间。|
|S20|3|fluids/goo|12000 游戏刻除以 20 TPS 为 600 秒，约 10 分钟；英文明确换算条件。|
|S21|3|fluids/fuel|两处燃液说明采用同一 JDTEFluids 燃液顺序，表头单位改为逐行 FE/mB。1 B 对应配方中 1000 mB，精炼产出等体积。|
|S22|1|docs|原英文只给出两个 16× 重叠后 31×，遗漏单机默认档。已补默认 16× 及初级机锚点。共用原生更新，1+15+15=31。|
|S23|1|kubejs|示例的 ticks: 720 为 36 秒，20 TPS 是换算基准。已补 one_in 分母、两种输出字段互斥、失败消耗和世界触发条件。|
|E001|3|extended_clicker · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E002|3|extended_block_breaker · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E003|3|extended_block_placer · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E004|3|extended_block_swapper · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E005|3|extended_dropper · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E006|3|extended_sensor · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E007|3|extended_fluid_collector · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E008|3|extended_fluid_placer · numbers-extra|JDTE lang/en_us.json 的八个 extended_* 注册名均以 T2 结尾，数字属于官方等级名，保留。|
|E009|3|upgrades/ultimate-capacity-upgrade.summary · numbers-extra|UpgradeHelper 的顶级容量基础倍率是 50，英文摘要补出正文倍率。|
|E010|3|upgrades/overclock-upgrade.summary · numbers|每刻两次按 twice per tick 表达，正文另写 1 tick、2 operations 和每次 3 倍。|
|E011|3|upgrades/overclock-upgrade#运行间隔与耗电 body · numbers-extra|每刻两次按 twice per tick 表达，正文另写 1 tick、2 operations 和每次 3 倍。|
|E012|3|upgrades/ultimate-overclock-upgrade.summary · numbers|ten operations per tick 即每刻 10 次。|
|E013|3|upgrades/ultimate-overclock-upgrade#机器与供电 body · numbers-extra|见数量核对 S01，明确单刻间隔和单次耗能，数字加粗不影响适用范围。|
|E014|3|upgrades/ultimate-overclock-upgrade#机器与供电 body · markdown|见数量核对 S01，明确单刻间隔和单次耗能，数字加粗不影响适用范围。|
|E015|1|upgrades/ultimate-overclock-upgrade#强化手杖 body · links|恢复顶级时间手杖的详情链接。|
|E016|4|upgrades/ultimate-overclock-upgrade#强化手杖 body · markdown|强调手杖上限，沿用英文排版。|
|E017|1|upgrades/underclock-upgrade.summary · numbers|摘要恢复 40 刻默认间隔。|
|E018|3|upgrades/underclock-upgrade#节能运行 body · numbers-extra|见 S02，20 TPS 用于换算，one card 为单机上限。|
|E019|1|upgrades/fluid-upgrade.intro · links|恢复容量升级引用，便于区分扩容和加罐。|
|E020|1|upgrades/fluid-storage-upgrade#自动补液 body · links|补回已有储罐的扩容选项和流体升级链接。|
|E021|3|upgrades/generator-upgrade.intro · numbers-extra|见 S03，50% 为单位燃料增益。|
|E022|3|upgrades/range-upgrade.intro · numbers-extra|0 和 1 来自按卡片数列出无卡和首张的范围对照。|
|E023|1|upgrades/range-upgrade.intro · links|恢复工厂打包器引用。|
|E024|3|upgrades/filter-upgrade.summary · numbers|nine slots 为每张九格。|
|E025|3|upgrades/filter-upgrade.intro · numbers-extra|two 与 Two cards 指两张上限和合计增加 18 格。|
|E026|1|upgrades/filter-upgrade.intro · links|恢复高级物品拾取器链接。|
|E027|4|upgrades/filter-upgrade.intro · markdown|过滤槽增量及上限以普通句子给出。|
|E028|1|upgrades/creative-upgrade#适用范围 body · links|补回加速器、晦潮凝胶、隐藏箱和能量单元导航。催化概率与失败后果仍在生存获取段。|
|E029|1|upgrades/creative-upgrade#生存获取 body · links|补回加速器、晦潮凝胶、隐藏箱和能量单元导航。催化概率与失败后果仍在生存获取段。|
|E030|1|upgrades/creative-upgrade#生存获取 body · markdown|补回加速器、晦潮凝胶、隐藏箱和能量单元导航。催化概率与失败后果仍在生存获取段。|
|E031|1|upgrades/fortune-upgrade#各机器的效果 body · numbers|原文未给凝胶发生器 8 张上限，已按三种机器分列时运效果并恢复引用。|
|E032|1|upgrades/fortune-upgrade#各机器的效果 body · links|原文未给凝胶发生器 8 张上限，已按三种机器分列时运效果并恢复引用。|
|E033|1|upgrades/fortune-upgrade#各机器的效果 body · markdown|原文未给凝胶发生器 8 张上限，已按三种机器分列时运效果并恢复引用。|
|E034|3|upgrades/precision-upgrade.intro · numbers|one card 表示只能装一张，互斥条件保留。|
|E035|3|upgrades/ae-acceleration-upgrade.intro · numbers|one per machine 表示限一张。Applied Energistics 2 和 AE2 均为同一模组，额外 2 属名称。|
|E036|3|upgrades/ae-crafting-read-upgrade.intro · numbers|英文在首句写 AE2，后文用 the network 和 access point 指代同一网络。|
|E037|3|upgrades/ae-output-upgrade#绑定与输出 body · numbers|five ticks 是默认间隔，已补访问点需有频道。|
|E038|1|upgrades/ae-output-upgrade#绑定与输出 body · links|补充拾取器和高级输出的链接。|
|E039|3|upgrades/advanced-ae-output-upgrade#绑定与安装 body · numbers-extra|Limit 1 将中文一张显式数字化。|
|E040|1|upgrades/advanced-ae-output-upgrade#绑定与安装 body · links|恢复互斥的普通 AE 输出卡链接。|
|E041|2|upgrades/advanced-ae-output-upgrade#传输速度 body · numbers|AEOutputManager.flush 和 flushFluid、AEOutputNetworkIntegration.transferItems、AEItemBatchTransfer.transfer。每刻最多 10 轮，流体预算 Integer.MAX_VALUE，物品按类型以 long 汇总，通过模拟插入判定接收量。已同步十语言。|
|E042|4|upgrades/ae-extraction-upgrade#绑定与锻造 body · numbers|在绑定、锻造、随身补给三步中去掉了列表序号，操作顺序不变。|
|E043|4|upgrades/ae-extraction-upgrade#绑定与锻造 body · markdown|在绑定、锻造、随身补给三步中去掉了列表序号，操作顺序不变。|
|E044|1|upgrades/ae-extraction-upgrade#补给规则 body · numbers|补明单独 AE2 仍可补液，FE 需 Applied Flux。|
|E045|3|upgrades/essence-conversion-upgrade.intro · numbers|one 和 three 指普通与高级卡的样板上限。|
|E046|3|upgrades/looting-upgrade#选择机器 body · numbers|six、three 分指粉碎机与制造机的上限。|
|E047|1|upgrades/looting-upgrade#选择机器 body · links|补回两台机器链接。|
|E048|4|upgrades/looting-upgrade#选择机器 body · markdown|两种机器的掉落判定与费用分句描述。|
|E049|1|upgrades/sharpness-upgrade.intro · numbers|恢复基础伤害 5、每张 +5、上限 6 张及抢夺链接。|
|E050|1|upgrades/sharpness-upgrade.intro · links|恢复基础伤害 5、每张 +5、上限 6 张及抢夺链接。|
|E051|3|upgrades/energy-brewing-upgrade.intro · numbers|见 S04，one 表示一张，5000 FE 对应 20 次充能。|
|E052|1|upgrades/thunderstorm-upgrade#安装 body · links|恢复引雷针链接。|
|E053|3|upgrades/mixing-upgrade.summary · numbers|eight batches 指普通混合并行最多 8 批。|
|E054|1|upgrades/mixing-upgrade#安装与供料 body · links|恢复流体混合器链接。|
|E055|4|upgrades/mixing-upgrade#安装与供料 body · markdown|并行上限与互斥保留，英文强调格式不同。|
|E056|1|upgrades/ultimate-mixing-parallel-upgrade#安装与供料 body · links|恢复流体混合器链接。|
|E057|4|upgrades/ultimate-mixing-parallel-upgrade#安装与供料 body · markdown|并行上限与互斥保留，英文强调格式不同。|
|E058|3|upgrades/advanced-essence-conversion-upgrade.summary · numbers|three recipes 表达 3 个绑定名额。|
|E059|1|upgrades/advanced-essence-conversion-upgrade#升级与绑定 body · numbers|advanced_essence_conversion_upgrade.json 要求 template_celestigem 与 celestigem。修正模板、材料、3 个样板上限和铁砧绑定费用。|
|E060|1|upgrades/advanced-essence-conversion-upgrade#升级与绑定 body · links|advanced_essence_conversion_upgrade.json 要求 template_celestigem 与 celestigem。修正模板、材料、3 个样板上限和铁砧绑定费用。|
|E061|1|upgrades/advanced-essence-conversion-upgrade#升级与绑定 body · markdown|advanced_essence_conversion_upgrade.json 要求 template_celestigem 与 celestigem。修正模板、材料、3 个样板上限和铁砧绑定费用。|
|E062|4|upgrades/advanced-essence-conversion-upgrade#在温室中使用 body · numbers-extra|绑定花费移入对应的升级段，温室段仍解释一机一张、轮换和材料保留。|
|E063|1|upgrades/ultimate-essence-conversion-upgrade#升级与绑定 body · numbers|ultimate_essence_conversion_upgrade.json 要求 template_eclipsealloy 与 time_crystal。已纠正英文与巴葡锻造台步骤，绑定才使用铁砧。|
|E064|1|upgrades/ultimate-essence-conversion-upgrade#升级与绑定 body · links|ultimate_essence_conversion_upgrade.json 要求 template_eclipsealloy 与 time_crystal。已纠正英文与巴葡锻造台步骤，绑定才使用铁砧。|
|E065|1|upgrades/ultimate-essence-conversion-upgrade#升级与绑定 body · markdown|ultimate_essence_conversion_upgrade.json 要求 template_eclipsealloy 与 time_crystal。已纠正英文与巴葡锻造台步骤，绑定才使用铁砧。|
|E066|4|upgrades/ultimate-essence-conversion-upgrade#在温室中使用 body · numbers-extra|绑定花费移入对应的升级段，温室段仍解释一机一张、轮换和材料保留。|
|E067|3|time/time-accelerator#扩展高级时间加速器 body · numbers|eight upgrade slots 对应两种扩展加速器的 8 槽。|
|E068|3|time/entity-accelerator#扩展实体加速器 body · numbers|eight upgrade slots 对应两种扩展加速器的 8 槽。|
|E069|3|time/entity-accelerator#工作机制 body · numbers-extra|AE2 的 2 为网络模组名称，描述 AE 合成读取条件。|
|E070|1|time/time-freezer.intro · numbers|见 S05。导言给出每刻 100 mB 供液要求，100 FE 费用在功能段与 100 mB 并列，全页次数和单位一致。|
|E071|4|time/time-freezer#功能 body · numbers-extra|见 S05。导言给出每刻 100 mB 供液要求，100 FE 费用在功能段与 100 mB 并列，全页次数和单位一致。|
|E072|3|time/time-freezer#管理指令 body · numbers|eight-slot 指扩展机 8 槽。|
|E073|1|machines/bio-extractor#选择机型 body · links|补齐基础半径配置和生命提取器链接。|
|E074|4|machines/bio-extractor#选择机型 body · markdown|两机型的槽位、储罐与半径在段落中比较，模型常量占位符保留。|
|E075|3|machines/bio-extractor#常见采集目标 body · numbers-extra|见 S06，鸡配方额外示例与表格重复，扫描周期与单目标冷却分列。|
|E076|1|machines/gel-generator#扩展机型的新配方 body · links|补回凝胶、煤炭块、燃液交叉引用。|
|E077|4|machines/gel-generator#扩展机型的新配方 body · markdown|依原料、催化、燃液精炼顺序改为连续说明。|
|E078|3|machines/gel-generator#功能 body · numbers|eight 和 one 分别表示卡片上限与每张时运级数。|
|E079|1|machines/glue-activator.intro · links|恢复矿化凝胶链接。|
|E080|3|machines/fluid-stabilizer#扩展流体稳定器 body · numbers|eight 指扩展机升级槽。|
|E081|1|machines/fluid-mixer.intro · links|恢复 KubeJS 示例入口。|
|E082|3|machines/fluid-mixer#储罐与槽位结构 body · numbers|One batch ... one Time Fluid Catalyst 指每批一个催化剂。|
|E083|1|machines/fluid-mixer#混合升级与并行 body · links|分别链接两个并行等级。|
|E084|3|machines/fluid-mixer#升级效果 body · numbers|见 S07，twice 为每刻两次，One card 为并行卡上限。|
|E085|3|machines/infusion-machine#槽位 body · numbers|one operation 指一次完成，Three Capacity Upgrades 对应三张容量卡。|
|E086|1|machines/infusion-machine#槽位 body · links|补回刷怪蛋和容量升级说明。|
|E087|3|machines/infusion-machine#生命流体蜜蜂 body · numbers|one Egg 表示生命流体蜜蜂灌注投入一个鸡蛋。|
|E088|3|machines/potion-brewer#机器定位 body · numbers|three 为酿造瓶位数，分别用于批处理、流程及自动化描述。|
|E089|3|machines/potion-brewer#酿造流程 body · numbers|three 为酿造瓶位数，分别用于批处理、流程及自动化描述。|
|E090|3|machines/potion-brewer#物品自动化 body · numbers|three 为酿造瓶位数，分别用于批处理、流程及自动化描述。|
|E091|3|machines/potion-brewer#费用折算 body · numbers|见 S08，补明最快档完整计费步数。|
|E092|3|machines/loot-fabricator.intro · numbers|one egg、four input slots、eight upgrade slots、three Looting cards 等使用英文数词，首领倍率另列。|
|E093|1|machines/loot-fabricator.intro · links|恢复首领刷怪蛋链接。|
|E094|4|machines/life-extractor.intro · links|增加粉碎机导航，帮助区分提取生命流体和获取击杀掉落。|
|E095|3|machines/life-extractor#生命流体生成 body · numbers-extra|见 S09，补充递减算例。|
|E096|1|machines/life-extractor#生命流体生成 body · links|恢复生命流体用途入口。|
|E097|3|machines/life-extractor#低卡顿批处理 body · numbers|four queries per second 指查询频率上限。|
|E098|3|machines/life-breeder#模式 body · numbers|six Bread 等于每对村民 6 个面包，合计 24 点。|
|E099|1|machines/life-synthesis-vat#放置与拆除 body · numbers|以 3×3×2 放置空间和生存拆除保留数据为准，去掉与当前使用无关的旧结构迁移断言。|
|E100|3|machines/greenhouse#快速使用 body · numbers|four plant templates 为普通温室四槽。|
|E101|3|machines/greenhouse#生产与容量 body · numbers|容量档位以英文数词列出，three 指时运上限，精华转换另有跨等级共用限制。|
|E102|3|machines/greenhouse#升级与自动化 body · numbers|容量档位以英文数词列出，three 指时运上限，精华转换另有跨等级共用限制。|
|E103|3|machines/large-greenhouse.summary · numbers|LargeGreenhouseBE.INPUT_SLOTS 为 12，玻璃舱显示 nine，10 至 12 号槽仍生产。容量各档以数词标明。|
|E104|3|machines/large-greenhouse.intro · numbers|LargeGreenhouseBE.INPUT_SLOTS 为 12，玻璃舱显示 nine，10 至 12 号槽仍生产。容量各档以数词标明。|
|E105|3|machines/large-greenhouse.intro · markdown|LargeGreenhouseBE.INPUT_SLOTS 为 12，玻璃舱显示 nine，10 至 12 号槽仍生产。容量各档以数词标明。|
|E106|3|machines/large-greenhouse#核心参数 body · numbers|LargeGreenhouseBE.INPUT_SLOTS 为 12，玻璃舱显示 nine，10 至 12 号槽仍生产。容量各档以数词标明。|
|E107|3|machines/mineral-extractor#第一次开机 body · numbers-extra|见 S10，两个机型的吞吐量各自标注 20 TPS。|
|E108|1|machines/mineral-extractor#第一次开机 body · links|恢复矿物清单与大型机入口。|
|E109|3|machines/mineral-extractor#生产与资源 body · numbers|one/two/three 为容量档位，a single JDT Smelter Upgrade 表示只能安装一张。|
|E110|3|machines/mineral-extractor#过滤与自动化 body · numbers|one/two/three 为容量档位，a single JDT Smelter Upgrade 表示只能安装一张。|
|E111|1|machines/mineral-extractor#过滤与自动化 body · links|恢复跨群系清单及多清单机型说明。|
|E112|3|machines/large-mineral-extractor.intro · numbers|四清单槽和全空条件均用 four，18 为 3×3×2 占位，见 S11。|
|E113|3|machines/bio-factory#快速使用 body · numbers|three unordered 指三个无序材料槽。|
|E114|4|machines/bio-factory#槽位与资源 body · numbers|物品槽位写成 one、three、eight，全部 16 种羊毛移到资源段。count: 0 对应可复用，正数才消耗。|
|E115|4|machines/bio-factory#配方兼容 body · numbers|物品槽位写成 one、three、eight，全部 16 种羊毛移到资源段。count: 0 对应可复用，正数才消耗。|
|E116|3|machines/bio-factory#升级与自动化 body · numbers|four Looting Upgrades 指内置配方上限，蜜蜂动态配方另述。|
|E117|3|machines/crystal-incubator.intro · numbers|nine internal output slots 为九个输出槽。|
|E118|1|machines/crystal-incubator#培育矿物母岩 body · links|恢复矿物母岩入口。|
|E119|3|machines/crystal-incubator#运行参数 body · numbers|nine 输出槽、six AE2 Growth Accelerators 对应默认 8× 档。|
|E120|1|machines/charged-lightning-rod#放置与启动 body · numbers-extra|恢复真实闪电伤害警示和雷暴升级链接，供电段补明 ChargedLightningRodBE 的 ae2lt.natural_weather_lightning 标记。|
|E121|1|machines/charged-lightning-rod#放置与启动 body · links|恢复真实闪电伤害警示和雷暴升级链接，供电段补明 ChargedLightningRodBE 的 ae2lt.natural_weather_lightning 标记。|
|E122|1|machines/charged-lightning-rod#放置与启动 body · markdown|恢复真实闪电伤害警示和雷暴升级链接，供电段补明 ChargedLightningRodBE 的 ae2lt.natural_weather_lightning 标记。|
|E123|1|machines/charged-lightning-rod#供电预算 body · numbers|恢复真实闪电伤害警示和雷暴升级链接，供电段补明 ChargedLightningRodBE 的 ae2lt.natural_weather_lightning 标记。|
|E124|3|extended/extended-machines.summary · numbers|eight 为八个升级槽。|
|E125|3|extended/extended-machines.intro · numbers-extra|T2 指 JDT 原机等级。|
|E126|1|extended/extended-machines.intro · links|补回旧扩展卡转换入口。|
|E127|3|extended/extended-machines#扩展煤炭发电器 body · numbers|两种扩展发电机均用 eight 指升级槽数。|
|E128|3|extended/extended-machines#扩展燃液发电器 body · numbers|两种扩展发电机均用 eight 指升级槽数。|
|E129|1|extended/extended-upgrade#使用方法 body · numbers-extra|恢复原位转换时消耗卡片、保留物品和设置的步骤。|
|E130|1|extended/extended-upgrade#使用方法 body · markdown|恢复原位转换时消耗卡片、保留物品和设置的步骤。|
|E131|4|extended/extended-upgrade#支持的机器 body · numbers|按原机器系列合并转换表，T2 在使用段解释，补全扩展实体加速器链接。另保留时间加速器示例。|
|E132|4|extended/extended-upgrade#支持的机器 body · links|按原机器系列合并转换表，T2 在使用段解释，补全扩展实体加速器链接。另保留时间加速器示例。|
|E133|4|extended/extended-upgrade#支持的机器 body · markdown|按原机器系列合并转换表，T2 在使用段解释，补全扩展实体加速器链接。另保留时间加速器示例。|
|E134|3|logistics/item-collector.intro · numbers|eight 表示升级槽。one tick 是同刻掉落物聚合，见 S12。|
|E135|1|logistics/item-collector#使用方法 body · links|恢复 AE 合成读取升级引用。|
|E136|3|logistics/energy-transmitter.intro · numbers|eight 指升级槽，zero 是初始三轴半径，Y 偏移仍为 1。|
|E137|4|logistics/energy-transmitter#工作方式 body · numbers-extra|见 S13。IFusionInjector 和 0 FE 缓存移入工作方式，界面段用 zero 回指。AE2 是网络名称。|
|E138|4|logistics/energy-transmitter#工作方式 body · code|见 S13。IFusionInjector 和 0 FE 缓存移入工作方式，界面段用 zero 回指。AE2 是网络名称。|
|E139|4|logistics/energy-transmitter#升级与界面 body · numbers|见 S13。IFusionInjector 和 0 FE 缓存移入工作方式，界面段用 zero 回指。AE2 是网络名称。|
|E140|4|logistics/energy-transmitter#升级与界面 body · code|见 S13。IFusionInjector 和 0 FE 缓存移入工作方式，界面段用 zero 回指。AE2 是网络名称。|
|E141|4|logistics/energy-transmitter#升级与界面 body · code|见 S13。IFusionInjector 和 0 FE 缓存移入工作方式，界面段用 zero 回指。AE2 是网络名称。|
|E142|3|logistics/creative-energy-cell#生存获取 body · numbers-extra|见 S14，同池两种奖励互斥。|
|E143|1|logistics/creative-energy-cell#生存获取 body · links|补回晦潮凝胶和遗城隐藏箱锚点。|
|E144|4|logistics/creative-energy-cell#生存获取 body · markdown|英文使用连续供能说明，保留每面 64000 FE/t、无限储能与无升级槽。|
|E145|4|logistics/creative-energy-cell#供电 body · markdown|英文使用连续供能说明，保留每面 64000 FE/t、无限储能与无升级槽。|
|E146|3|items/eclipsealloy-wrench#框选作用范围 body · numbers|one block 对应最小选区宽度。|
|E147|3|items/ultimate-time-wand#强化升级 body · numbers-extra|1024 和 32768 分别为 2 的 10 和 15 次方。英文补出前者指数与注册 ID，保留后者上限。|
|E148|1|items/ultimate-time-wand#强化升级 body · links|恢复顶级超频升级链接。|
|E149|3|items/ultimate-time-wand#强化升级 body · code|1024 和 32768 分别为 2 的 10 和 15 次方。英文补出前者指数与注册 ID，保留后者上限。|
|E150|3|items/ultimate-time-wand#强化升级 body · markdown|1024 和 32768 分别为 2 的 10 和 15 次方。英文补出前者指数与注册 ID，保留后者上限。|
|E151|3|items/large-fuel-canister.summary · numbers-extra|40 million 对应正文容量 40,000,000。|
|E152|4|items/large-fuel-canister.intro · numbers-extra|大型燃料罐、便携发电机和药水罐的合成材料移到各自导言。原容器加 4 锭和 1 个催化剂，保留原容器数据。|
|E153|4|items/large-fuel-canister#燃烧规则 body · numbers|大型燃料罐、便携发电机和药水罐的合成材料移到各自导言。原容器加 4 锭和 1 个催化剂，保留原容器数据。|
|E154|4|items/large-pocket-generator.intro · numbers-extra|大型燃料罐、便携发电机和药水罐的合成材料移到各自导言。原容器加 4 锭和 1 个催化剂，保留原容器数据。|
|E155|4|items/large-pocket-generator#特性 body · numbers|大型燃料罐、便携发电机和药水罐的合成材料移到各自导言。原容器加 4 锭和 1 个催化剂，保留原容器数据。|
|E156|3|items/large-potion-canister.summary · numbers|four buckets 即 4000 mB。|
|E157|4|items/large-potion-canister.intro · numbers-extra|大型燃料罐、便携发电机和药水罐的合成材料移到各自导言。原容器加 4 锭和 1 个催化剂，保留原容器数据。|
|E158|4|items/large-potion-canister#批量灌装规则 body · numbers|大型燃料罐、便携发电机和药水罐的合成材料移到各自导言。原容器加 4 锭和 1 个催化剂，保留原容器数据。|
|E159|3|items/crafting-pattern.intro · numbers|3×3 grid 和单数 result preview 表示九格输入与一个结果预览。|
|E160|3|items/crafting-pattern#在铁砧中绑定 body · numbers|one 和 three 是普通与高级卡的绑定上限。|
|E161|1|items/time-fluid-catalyst.intro · links|补充流体混合器内部生产路线。|
|E162|3|items/life-apple.intro · numbers-extra|1 apple 对应一个苹果，材料量与配方一致。|
|E163|1|items/life-apple.intro · links|恢复灌注机链接。|
|E164|4|items/life-apple#成长规则 body · numbers|属性和成本分表，670、1000、6670 三行对应的 +10.05、+15、+100.05 护甲与原表相同。每颗 1 B 和 500 FE。|
|E165|4|items/life-apple#成长规则 body · markdown|属性和成本分表，670、1000、6670 三行对应的 +10.05、+15、+100.05 护甲与原表相同。每颗 1 B 和 500 FE。|
|E166|1|items/life-fluid-bucket#获取与使用 body · links|补回流体、生命凝胶、克隆舱、灌注与制造机引用。|
|E167|3|items/spawn-eggs#首领刷怪蛋 body · numbers|64 B 即 64000 mB，能量仍为 100000 FE。|
|E168|1|items/spawn-eggs#首领刷怪蛋 body · links|补齐精华、灌注机和战利品制造机链接。|
|E169|3|items/spawn-eggs#通用配方 body · numbers|at least three 为至少三张组合升级。|
|E170|3|items/repair-talisman#随身修复 body · numbers|per durability point 为每修复一点，未改变费用。|
|E171|1|items/factory-package#从选区到包裹 body · links|恢复打包器链接。|
|E172|4|items/guide#查一台机器 body · markdown|使用正文说明查询机器的操作，省去加粗和列表标记。|
|E173|4|items/guide#查一台机器 body · markdown|使用正文说明查询机器的操作，省去加粗和列表标记。|
|E174|1|items/guide#跟着演示做一次 body · links|恢复演示涉及的矿化凝胶引用。|
|E175|1|goo/rockmarrow-goo#第一次催化 body · numbers|补明石镐或更好、3 至 4 个粗矿和激活器入口。步骤在英文中用段落串联。|
|E176|1|goo/rockmarrow-goo#第一次催化 body · links|补明石镐或更好、3 至 4 个粗矿和激活器入口。步骤在英文中用段落串联。|
|E177|1|goo/rockmarrow-goo#第一次催化 body · markdown|补明石镐或更好、3 至 4 个粗矿和激活器入口。步骤在英文中用段落串联。|
|E178|1|goo/rockmarrow-goo#选择原料 body · numbers-extra|原英文将四档表改成分项叙述但缺首档选材，已补回煤铜铁、核源铁和对应链接。3–4 为采矿示例。额外代码名来自 GelCatalysisRecipe 的 tier、harvest 和矿物标签。|
|E179|1|goo/rockmarrow-goo#选择原料 body · links|原英文将四档表改成分项叙述但缺首档选材，已补回煤铜铁、核源铁和对应链接。3–4 为采矿示例。额外代码名来自 GelCatalysisRecipe 的 tier、harvest 和矿物标签。|
|E180|1|goo/rockmarrow-goo#选择原料 body · code|原英文将四档表改成分项叙述但缺首档选材，已补回煤铜铁、核源铁和对应链接。3–4 为采矿示例。额外代码名来自 GelCatalysisRecipe 的 tier、harvest 和矿物标签。|
|E181|1|goo/rockmarrow-goo#选择原料 body · markdown|原英文将四档表改成分项叙述但缺首档选材，已补回煤铜铁、核源铁和对应链接。3–4 为采矿示例。额外代码名来自 GelCatalysisRecipe 的 tier、harvest 和矿物标签。|
|E182|1|goo/rockmarrow-goo#选择原料 body · markdown|原英文将四档表改成分项叙述但缺首档选材，已补回煤铜铁、核源铁和对应链接。3–4 为采矿示例。额外代码名来自 GelCatalysisRecipe 的 tier、harvest 和矿物标签。|
|E183|1|goo/rockmarrow-goo#选择原料 body · markdown|原英文将四档表改成分项叙述但缺首档选材，已补回煤铜铁、核源铁和对应链接。3–4 为采矿示例。额外代码名来自 GelCatalysisRecipe 的 tier、harvest 和矿物标签。|
|E184|1|goo/rockmarrow-goo#自动化与稀有产物 body · links|补齐原料、创造奖励、遗城与发生器导航。|
|E185|4|goo/alloys.intro · shape|对照表放在合金页导言，章节保留机器选材和合成示例。gel_catalysis 中 rockvein_iron、blazegold_block、celestigem_block、eclipsealloy_block 分别 400、520、620、720 刻。原五个链接已放回表格及导语。|
|E186|4|goo/alloys#从矿簇到机器 body · numbers|对照表放在合金页导言，章节保留机器选材和合成示例。gel_catalysis 中 rockvein_iron、blazegold_block、celestigem_block、eclipsealloy_block 分别 400、520、620、720 刻。原五个链接已放回表格及导语。|
|E187|4|goo/alloys#从矿簇到机器 body · links|对照表放在合金页导言，章节保留机器选材和合成示例。gel_catalysis 中 rockvein_iron、blazegold_block、celestigem_block、eclipsealloy_block 分别 400、520、620、720 刻。原五个链接已放回表格及导语。|
|E188|4|goo/alloys#从矿簇到机器 body · markdown|对照表放在合金页导言，章节保留机器选材和合成示例。gel_catalysis 中 rockvein_iron、blazegold_block、celestigem_block、eclipsealloy_block 分别 400、520、620、720 刻。原五个链接已放回表格及导语。|
|E189|1|goo/soil#催化耕地 body · numbers|删除一团凝胶加四泥土的错误合成描述。四种 *_soil.json 要求对应 JDT 耕地，200、260、320、400 刻。表格横纵互换，seven 与 stage two 解释小麦收获。|
|E190|1|goo/soil#催化耕地 body · links|删除一团凝胶加四泥土的错误合成描述。四种 *_soil.json 要求对应 JDT 耕地，200、260、320、400 刻。表格横纵互换，seven 与 stage two 解释小麦收获。|
|E191|1|goo/soil#催化耕地 body · markdown|删除一团凝胶加四泥土的错误合成描述。四种 *_soil.json 要求对应 JDT 耕地，200、260、320、400 刻。表格横纵互换，seven 与 stage two 解释小麦收获。|
|E192|3|goo/catalyzed-coal#原料与产量 body · numbers|原矿簇 3–4 与发生器 three pieces 是两种途径，见 S15。|
|E193|1|goo/catalyzed-coal#原料与产量 body · links|恢复燃液精炼入口。|
|E194|4|goo/fuel#使用方法 body · numbers-extra|见 S16，列表中逐项标注 FE/mB，机器路线补充一桶液体的输入、产出。|
|E195|1|goo/fuel#使用方法 body · links|恢复液体燃料入口。|
|E196|4|goo/fuel#使用方法 body · markdown|见 S16，列表中逐项标注 FE/mB，机器路线补充一桶液体的输入、产出。|
|E197|1|goo/bio-mother-rock.intro · links|恢复生命流体和分身模块读取母岩外观的用法。|
|E198|3|goo/pattern-goo.intro · numbers|eight seconds 即约 8 秒，见 S18。|
|E199|3|goo/morph-goo.intro · numbers|five seconds 对应遮光玻璃催化 100 刻。|
|E200|3|goo/morph-goo#潮幕水闸 body · numbers|eight seconds 是传送流体转为水闸的时长。|
|E201|4|goo/terrain-goo.intro · numbers|eight columns every eight ticks，256 列分 32 次约 12.8 秒。F3 + G 与停止未完成转换的警告移到末段。|
|E202|4|goo/terrain-goo.intro · markdown|eight columns every eight ticks，256 列分 32 次约 12.8 秒。F3 + G 与停止未完成转换的警告移到末段。|
|E203|3|goo/glow-goo.intro · numbers|four steps 表示沿连接面最多四步。|
|E204|3|goo/glow-goo#精确涂刷 body · numbers|Zero also erases 保留亮度为零时擦除。|
|E205|1|goo/fluids#使用方法 body · links|补回矿化与功能流体分类，分两句说明。|
|E206|1|goo/fluids#使用方法 body · markdown|补回矿化与功能流体分类，分两句说明。|
|E207|3|goo/parasitic-goo#寄生加速 body · numbers|four blocks on each axis 指三个轴各自的距离界限。|
|E208|1|goo/parasitic-goo#寄生加速 body · code|补回 jdte:parasite_families/ 方块标签路径。|
|E209|1|goo/parasitic-goo#寄生加速 body · code|补回 jdte:parasite_families/ 方块标签路径。|
|E210|1|goo/network#先连通两个木桶 body · links|补回寄生凝胶刷及涂层链接。|
|E211|3|goo/network#接收设置 body · numbers|Zero uses the device number 明确顺序值 0 的回退语义。|
|E212|1|goo/network#四种线路 body · numbers|补回 8 个汇流对应旧版 8 条通道。|
|E213|3|goo/network#库存与配料 body · numbers-extra|up to 4 item types 为最多四种配料，Stock in 是界面操作名。|
|E214|3|goo/network#库存与配料 body · markdown|up to 4 item types 为最多四种配料，Stock in 是界面操作名。|
|E215|4|items/player-clone-module#部署与接管 body · numbers|部署、打开终端和接管由自然顺序表达，原数字是步骤序号。|
|E216|4|items/player-clone-module#部署与接管 body · markdown|部署、打开终端和接管由自然顺序表达，原数字是步骤序号。|
|E217|4|items/player-clone-module#部署与接管 body · markdown|部署、打开终端和接管由自然顺序表达，原数字是步骤序号。|
|E218|3|items/player-clone-module#录制与播放 body · numbers|five minutes 是单段上限，卸载或交互失败时停止。|
|E219|3|items/player-clone-module#录制与播放 body · markdown|five minutes 是单段上限，卸载或交互失败时停止。|
|E220|1|items/player-clone-module#读取生物外观 body · links|恢复生物母岩取样入口。|
|E221|3|items/player-clone-module#培育和维生 body · numbers|four ingots、eight clones 与 four deployed 分别指材料、总数和部署限制。|
|E222|3|items/player-clone-module#劳工模块 body · numbers|one/two/three 是模块数，eight 为无选区搜索半径及每秒拾取数，选区 32×9×32 不变。|
|E223|4|items/player-clone-module#回收 body · markdown|回收操作使用普通正文强调条件。|
|E224|4|fluids/life#一桶能做什么 body · numbers|普通和高级培育 1 B/2 B 分别为 1000/2000 mB，四锭用 four。维生站 5 mB 与 200 FE 每秒及锚点移到持续供液段，已补回配方与输送链接。|
|E225|4|fluids/life#一桶能做什么 body · links|普通和高级培育 1 B/2 B 分别为 1000/2000 mB，四锭用 four。维生站 5 mB 与 200 FE 每秒及锚点移到持续供液段，已补回配方与输送链接。|
|E226|4|fluids/life#一桶能做什么 body · markdown|普通和高级培育 1 B/2 B 分别为 1000/2000 mB，四锭用 four。维生站 5 mB 与 200 FE 每秒及锚点移到持续供液段，已补回配方与输送链接。|
|E227|4|fluids/life#持续供液 body · numbers-extra|普通和高级培育 1 B/2 B 分别为 1000/2000 mB，四锭用 four。维生站 5 mB 与 200 FE 每秒及锚点移到持续供液段，已补回配方与输送链接。|
|E228|4|fluids/life#持续供液 body · links|普通和高级培育 1 B/2 B 分别为 1000/2000 mB，四锭用 four。维生站 5 mB 与 200 FE 每秒及锚点移到持续供液段，已补回配方与输送链接。|
|E229|3|fluids/goo#制作第一桶 body · numbers|1 B 即 1000 mB，岩髓凝胶流体配方输入输出等量。|
|E230|4|fluids/goo#布置催化槽 body · numbers|操作步骤改为连续说明。见 S20，20 TPS 是换算条件。|
|E231|1|fluids/goo#布置催化槽 body · links|补回材料块与合金簇链接。|
|E232|4|fluids/goo#布置催化槽 body · markdown|操作步骤改为连续说明。见 S20，20 TPS 是换算条件。|
|E233|1|fluids/goo#选对凝胶 body · links|补回不同流体的用途导航、生命凝胶供液与荧光凝胶刷的永久照明选项。|
|E234|1|fluids/special#给生命凝胶流体补液 body · links|补回不同流体的用途导航、生命凝胶供液与荧光凝胶刷的永久照明选项。|
|E235|1|fluids/special#保存样本与控制流向 body · links|补回不同流体的用途导航、生命凝胶供液与荧光凝胶刷的永久照明选项。|
|E236|1|fluids/special#保存样本与控制流向 body · markdown|补回不同流体的用途导航、生命凝胶供液与荧光凝胶刷的永久照明选项。|
|E237|4|fluids/fuel#从原液到发电 body · numbers-extra|见 S21，原料与 FE/mB 表改为四条逐级路线并补写机器换算。|
|E238|1|fluids/fuel#从原液到发电 body · links|恢复扩展燃液发电器、固体燃料、凝胶流体、混合器与发生器入口。|
|E239|4|fluids/fuel#从原液到发电 body · markdown|见 S21，原料与 FE/mB 表改为四条逐级路线并补写机器换算。|
|E240|4|fluids/fuel#从原液到发电 body · markdown|见 S21，原料与 FE/mB 表改为四条逐级路线并补写机器换算。|
|E241|1|fluids/fuel#连续生产 body · links|恢复扩展燃液发电器、固体燃料、凝胶流体、混合器与发生器入口。|
|E242|4|docs#安装与检查 body · numbers|安装步骤保留 Java 21、MC 1.21.1、模组及两端依赖，AE2 加速前提移入正文。步骤序号和强调样式变化。|
|E243|1|docs#安装与检查 body · links|补齐 AE 加速入口与 mods、-sources 字面量。|
|E244|1|docs#安装与检查 body · code|补齐 AE 加速入口与 mods、-sources 字面量。|
|E245|1|docs#安装与检查 body · code|补齐 AE 加速入口与 mods、-sources 字面量。|
|E246|4|docs#安装与检查 body · markdown|安装步骤保留 Java 21、MC 1.21.1、模组及两端依赖，AE2 加速前提移入正文。步骤序号和强调样式变化。|
|E247|4|docs#安装与检查 body · markdown|安装步骤保留 Java 21、MC 1.21.1、模组及两端依赖，AE2 加速前提移入正文。步骤序号和强调样式变化。|
|E248|4|docs#安装与检查 body · markdown|安装步骤保留 Java 21、MC 1.21.1、模组及两端依赖，AE2 加速前提移入正文。步骤序号和强调样式变化。|
|E249|1|docs#升级旧存档 body · links|补回高级能量传输器的合成材料和链接，对照 advanced_energy_transmitter.json。|
|E250|4|docs#从一块矿石开始 body · numbers|矿石入门改用段落，合金簇说明及链接置于下一节生产线概述，标题下不再为空。|
|E251|4|docs#从一块矿石开始 body · links|矿石入门改用段落，合金簇说明及链接置于下一节生产线概述，标题下不再为空。|
|E252|4|docs#从一块矿石开始 body · markdown|矿石入门改用段落，合金簇说明及链接置于下一节生产线概述，标题下不再为空。|
|E253|4|docs#第一条生产线 · shape|矿石入门改用段落，合金簇说明及链接置于下一节生产线概述，标题下不再为空。|
|E254|1|docs#制造时间流体 body · links|恢复时间流体催化剂和稳定器链接。|
|E255|1|docs#加快机器运行 body · numbers|见 S22，补回初级机默认速度与流体分类。|
|E256|1|docs#加快机器运行 body · links|见 S22，补回初级机默认速度与流体分类。|
|E257|1|docs#调整产能 body · links|恢复物品接收器、自动输出与超频的前提顺序。|
|E258|1|docs#连接生产线 body · links|补回连接木桶所需的寄生凝胶入口。|
|E259|1|docs#继续探索 body · links|已补土壤、纹铸与折相建筑示例及旧世界新生成区块提示。额外保留温室导航。|
|E260|1|docs#继续探索 body · markdown|已补土壤、纹铸与折相建筑示例及旧世界新生成区块提示。额外保留温室导航。|
|E261|1|docs#继续探索 body · markdown|已补土壤、纹铸与折相建筑示例及旧世界新生成区块提示。额外保留温室导航。|
|E262|1|docs#找不到配方时 body · markdown|补充可选模组、JEI、EMI 产物滚动条和禁用清单。|
|E263|4|config#修改前先确认文件 body · markdown|COMMON、CLIENT、SERVER 分段说明配置范围，保留内置服启动时间和世界运行期间只读条件。|
|E264|4|config#修改前先确认文件 body · markdown|COMMON、CLIENT、SERVER 分段说明配置范围，保留内置服启动时间和世界运行期间只读条件。|
|E265|1|kubejs#选择修改方式 body · links|恢复 disabledBlocks、disabledRecipes、jdte 默认命名空间、recipeGenerationEnabled、静态配方替换和配置锚点。|
|E266|1|kubejs#选择修改方式 body · code|恢复 disabledBlocks、disabledRecipes、jdte 默认命名空间、recipeGenerationEnabled、静态配方替换和配置锚点。|
|E267|1|kubejs#选择修改方式 body · code|恢复 disabledBlocks、disabledRecipes、jdte 默认命名空间、recipeGenerationEnabled、静态配方替换和配置锚点。|
|E268|1|kubejs#选择修改方式 body · markdown|恢复 disabledBlocks、disabledRecipes、jdte 默认命名空间、recipeGenerationEnabled、静态配方替换和配置锚点。|
|E269|1|kubejs#修改晦潮凝胶的成功率 body · numbers|见 S23，补回脚本字段、锚点及世界催化限制。新增 20 为换算用 TPS。|
|E270|1|kubejs#修改晦潮凝胶的成功率 body · links|见 S23，补回脚本字段、锚点及世界催化限制。新增 20 为换算用 TPS。|
|E271|1|kubejs#修改晦潮凝胶的成功率 body · code|见 S23，补回脚本字段、锚点及世界催化限制。新增 20 为换算用 TPS。|
|E272|1|kubejs#修改晦潮凝胶的成功率 body · code|见 S23，补回脚本字段、锚点及世界催化限制。新增 20 为换算用 TPS。|
|E273|1|kubejs#让温室用水种小麦 body · links|恢复大小温室入口、关闭战利品表后使用 outputs 的条件。|
|E274|1|kubejs#让温室用水种小麦 body · code|恢复大小温室入口、关闭战利品表后使用 outputs 的条件。|
|E275|1|kubejs#让温室用水种小麦 body · code|恢复大小温室入口、关闭战利品表后使用 outputs 的条件。|
|E276|3|kubejs#用标签匹配灌注原料 body · numbers|four iron ingots 与 an echo shard 分别为 4 个铁锭和 1 个回响碎片。|
|E277|1|kubejs#用标签匹配灌注原料 body · links|恢复灌注机链接。|
|E278|1|kubejs#按生物指定提取流体 body · links|恢复生命提取器及 energy 字段，默认 300 FE。|
|E279|1|kubejs#按生物指定提取流体 body · code|恢复生命提取器及 energy 字段，默认 300 FE。|
|E280|1|kubejs#按生物指定提取流体 body · code|恢复生命提取器及 energy 字段，默认 300 FE。|
|E281|1|ruins#宝箱 body · links|恢复创造奖励详情链接。见 S14。|
|E282|3|ruins#母岩与试验田 body · numbers|six、two、eight 对应展厅两类母岩数与高级土壤上限。|
|E283|1|ruins#母岩与试验田 body · links|把土壤引用从矿化凝胶页更正到 goo/soil。|
|E284|1|fluids.intro · links|补回四类流体导航及时间流体催化剂。|
|E285|4|extended.intro · numbers-extra|1.0.0.0 是移除旧卡合成的版本标记，英文导言提前说明。|
|E286|1|items.intro · links|补回 showFumoDolls 配置键、默认隐藏、重进世界及显示位置。|
|E287|1|items.intro · code|补回 showFumoDolls 配置键、默认隐藏、重进世界及显示位置。|
|E288|1|items.intro · code|补回 showFumoDolls 配置键、默认隐藏、重进世界及显示位置。|
|E289|1|common/bioCrusher.bioCrusherOutputSlotsPerCapacityUpgradeMultiplier.desc · numbers|补回 9 个基础输出槽乘以 2，每张增加 18 格。|
|E290|3|common/lootFabricator.baseTimeFluidCost.desc · numbers|sub-mB costs 表示不足 1 mB 的费用跨批次累计。|
|E291|3|common/repairTalisman.energyPerDurability.desc · numbers|per durability point 即每一点，零费用例外保留。|
|E292|3|extended_time_accelerator · numbers|Eight slots 为八个升级槽。|
|E293|1|extended_fluid_generator · numbers|补回扩展燃液发电器 8 个升级槽。|
|E294|1|clone_chamber · numbers|补明普通培育需携带 4 个烬花金锭。|
|E295|1|1.0.0.0 · numbers|补回 12 个模板槽和三项修复，使用 Goo Field Notes 注册译名。|
|E296|3|0.6.4.5 · numbers|fourteen 即 14 项重绘。|
|E297|1|0.6.0 · numbers|恢复 AE2 和顶级传送枪的明确指代。|
|E298|4|time/time-freezer#功能 · rates|见 S05。导言给出每刻 100 mB 供液要求，100 FE 费用在功能段与 100 mB 并列，全页次数和单位一致。|
|E299|3|machines/bio-extractor#常见采集目标 · rates|见 S06，鸡配方举例与表格重复。|
|E300|3|machines/life-extractor#生命流体生成 · rates|见 S09，0.405 是小数，旧通用数字提取器曾将小数点误判为分组符。|
|E301|4|logistics/energy-transmitter#工作方式 · rates|见 S13，按需供能时允许显示 0 FE。|
|E302|3|logistics/creative-energy-cell#生存获取 · rates|见 S14，5% 对应另一个奖励。|
|E303|4|goo/fuel#使用方法 · rates|见 S16，按档列出热值。|
|E304|4|fluids/life#一桶能做什么 · rates|维生消耗移至持续供液，与其克隆站链接同段。|
|E305|4|fluids/life#持续供液 · rates|维生消耗移至持续供液，与其克隆站链接同段。|
|E306|4|fluids/fuel#从原液到发电 · rates|见 S21，热值采用逐行单位。|
|N001|3|kubejs#修改晦潮凝胶的成功率 body · numbers-extra|20 TPS 对应 720 刻 = 36 秒，未改变成功率。|
