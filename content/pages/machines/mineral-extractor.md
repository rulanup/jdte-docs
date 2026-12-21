---
title: 矿物提取机
entries:
  - mineral_extractor
summary: 根据矿物清单记录的群系生成矿石，基础生产只需 FE。
config:
  - common/mineralExtractor
stats:
  - 1 矿物清单
  - 2 可选流体
guide:
  file: mineral-extractor.md
  exclude:
    - 2:换一片群系
    - 2:搭建大型机
---

矿物提取机根据群系的标准矿石世界生成配置，按归一化估算权重直接生产矿石方块。机器只查询服务器在数据包加载时构建的矿物索引，不扫描区块，也不会生成新区块。

## 第一次开机

先只接电，留空清单槽，确认能产出本地群系的矿石。需要其他群系的矿物时，带上[矿物清单](/items/mineral-survey.html)去目标群系记录，再放入左槽。

在每秒 20 刻、供电和输出充足的情况下，普通机基础档每秒结算 64 批，[大型机](/machines/large-mineral-extractor.html)为 256 批。先检查输出仓，再决定是否加速。

## 生产与资源

基础 1x 生产只需 FE，两种流体均为可选加成。不供应时运流体（默认经验流体）时维持普通产率。不供应加速流体（默认时间流体）时仍可按基础 1x 工作。创造升级或零流体消耗配置会免除相应消耗。普通和大型矿物提取机共用这些规则。

| 项目 | 默认行为 |
|------|----------|
| 基础处理 | 基础档每刻累计 64 点工作量，每 20 点完成 1 批 |
| 能量 | 每批 5,000 FE。安装 JDT 原版烧炼升级后为每批 10,000 FE |
| 烧炼 | 最多安装 1 张 JDT 原版烧炼升级。有熔炉配方的矿石直接输出烧炼结果，无配方时保留原矿石 |
| 时运角色流体（默认：JDT 经验流体） | 使该批产率提高 100%。用量仍由 `experienceFluidPerCycle` 配置（默认 25 mB）控制 |
| 加速角色流体（默认：JDT 时间流体） | 仅加速批次消耗。用量仍由 `timeFluidPerAcceleratedCycle` 配置（默认 5 mB）控制，基础 1x 批次不消耗 |
| 速度 | 默认最高 32 倍，超频或创造升级为 64 倍，顶级超频为 640 倍 |
| 输出 | 基础 16 格。每张容量升级增加 16 格，最多 64 格 |
| 单槽上限 | 无升级 64。安装 1/2/3 张容量升级后为 2048/4096/8192 |

机器按当前输出容量部分结算，未能装入的积压工作会保留。输出完全没有空间、能量不足、无候选矿物或清单过期时不会扣除本次资源，也不会丢出物品。高倍率工作使用批量权重结算，耗时随矿物种类数增长，而不是逐批执行生产循环。

## KubeJS 资源流体与重载

普通与大型矿物提取机共用一个固定资源配方：`jdte:mineral_extractor_resources`。使用 KubeJS 替换时，必须移除并以同一固定 ID 重新创建该配方，且使用相同的自定义配方类型：

```js
ServerEvents.recipes(event => {
  event.remove({ id: 'jdte:mineral_extractor_resources' })
  event.custom({
    type: 'jdte:mineral_extractor_resources',
    fortune_fluid: 'minecraft:lava',
    acceleration_fluid: 'minecraft:water'
  }).id('jdte:mineral_extractor_resources')
})
```

- `fortune_fluid` 与 `acceleration_fluid` 必须指定不同的流体。
- 流体用量仍由现有的 `experienceFluidPerCycle` 与 `timeFluidPerAcceleratedCycle` 配置键控制。替换配方只改变角色流体，不改变这些消耗量。
- 必须保留固定配方 ID。缺失时，JDTE 会回退到旧的默认流体，并在日志中警告。
- `/reload` 不会删除机器内已有流体。旧角色流体仍可抽出，但不再参与生产。清空储罐后，机器才会接受新配置的角色流体。

## 过滤与自动化

- 支持容量、流体、过滤、超频、创造、顶级容量、顶级超频、AE 合成读取和两档 AE 输出。每台还可安装 1 张 JDT 烧炼升级。
- 烧炼结果在矿物来源、过滤条件或升级状态变化时统一缓存。生产结算不会逐批查询配方。
- 黑白名单匹配最终矿石方块。过滤后会重新归一化剩余矿物权重。
- 自动 I/O 和管道可输入矿物清单、两种角色流体（默认分别为 JDT 经验流体与 JDT 时间流体）和 FE，并从输出仓提取产物。
- 自定义世界生成 Feature 无法自动识别时，整合包可通过 `data/<namespace>/jdte/mineral_sources/*.json` 提供矿物来源覆盖。

用[矿物清单](/items/mineral-survey.html)记录其他群系的矿物分布。要同时使用多份清单，请查看[大型矿物提取机](/machines/large-mineral-extractor.html)。
