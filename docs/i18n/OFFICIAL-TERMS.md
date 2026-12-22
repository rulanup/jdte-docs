# 1.21.1 外部材料的译名核对

以 JDTE 发布提交 518c20ab 的 dependencies.gradle 与 gradle.properties 指定的依赖为准。直接从本机 Gradle 和 NeoForm 缓存读取对应版本语言文件。原版英文取自 1.21.1 client.jar，其他语言取自该版资源索引 17 的 minecraft/lang 对象。每项按命名空间与物品、方块或流体键匹配，不按相似英文名称推断。

## 材料表

|语言|直接核对|保留项目译名|修正数|
|---|---:|---:|---:|
| en | 118 | 0 | 0 |
| zh-CN | 118 | 0 | 0 |
| zh-TW | 75 | 43 | 0 |
| ja | 117 | 1 | 0 |
| ko | 75 | 43 | 0 |
| de | 75 | 43 | 0 |
| es | 75 | 43 | 0 |
| fr | 75 | 43 | 0 |
| pt-BR | 118 | 0 | 0 |
| ru | 117 | 1 | 0 |

共 1,180 个语言与材料组合，963 个有可核对的资源键。修正 29 个，重跑相同检查后差异为零。其余 217 个沿用项目译名。Just Dire Things 的繁中、韩、德、西、法各缺 42 项。Just Dyna Things 除英文、简中、巴葡以外各缺 1 项。缺项表示发布依赖未提供相应语言资源，不能外推为社区没有译名。

- minecraft 66 个键，ae2 6 个键，mysticalagriculture 3 个键，十语言均可对照。AE2 19.2.17，Mystical Agriculture 文件 8344249。
- Just Dire Things 1.5.7 文件 7463040。Just Dyna Things 文件 7851999。
- 简中源材料在 content/materials.yaml。其他语言在 content/locales 下的 materials.json。英文正文的 ME Pattern Providers、西语的 tolva 与 Perla de ender、法语的 boule de slime 已同步。红石控制等机制描述保留专用语境，不把所有 Redstone 替换成物品名。

## 修正明细

|语言|注册 ID|原标签|核对后|
|---|---|---|---|


## 其他联动模组的取证范围

下列模组未占用上述 118 个显式材料键。核对实际 JAR 中的语言覆盖和代表性资源，作为玩家术语参考。正文中概括类别、动作、兼容性和接口的语句并非一律等于某一个方块名称。

|模组与文件|可用目标语言数|资源样例|
|---|---:|---|
|Mekanism 7904058|10|block.mekanism.osmium_ore，Osmium Ore，锇矿石，オスミウム鉱石|
|Productive Bees 8022994|4|item.productivebees.bee_cage，Bee Cage，Jaula de abeja|
|Draconic Evolution 7584459|4|block.draconicevolution.crafting_core，Fusion Crafting Core，聚合核心|
|Applied Flux 7429565|5|item.appflux.fe_1k_cell，1k ME FE Storage Cell，1k ME能源存储元件|
|Apotheosis 8182695|7|item.apotheosis.gem_dust，Gem Dust，宝石粉|

这是资源文件匹配与定向审阅。未逐句认证全部模组说明，亦未运行安装资源包后的游戏客户端。复测使用 tools/i18n/check-official.cjs。先运行 review.mjs 生成当前源材料表。检查结果保存在 .i18n/audit-current/material-coverage.json。
