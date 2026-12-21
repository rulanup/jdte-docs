---
title: 流体稳定器
entries:
  - basic_fluid_stabilizer
  - advanced_fluid_stabilizer
  - extended_fluid_stabilizer
summary: 借助催化剂转换世界中的流体源方块。
stats:
  - 40 tick 初级间隔
  - 20 tick 高级间隔
guide:
  file: fluid-stabilizer.md
---

流体稳定器会扫描配置范围内的源流体方块，并按催化剂槽内物品匹配 JDT 的 FluidDrop 配方。

- 每次运行最多转换 1 个源流体方块。
- 每次成功转换消耗 1 个催化剂。
- 创造升级可免除 FE 和催化剂消耗。
- 过滤槽使用流体桶作为过滤物品。
- 支持红石控制、范围升级、过滤升级、超频、降频和容量升级。

例如放入 JDT 的多态催化剂时，源水可转换为多态流体。放入 JDTE 的时间流体催化剂时，源水可转换为时间流体。

## 初级流体稳定器

无需 FE，仅消耗催化剂。运行间隔较长（40 tick）。

## 高级流体稳定器

需要 FE 和催化剂。运行间隔 20 tick，FE 消耗随配置范围增加。

## 扩展流体稳定器

高级流体稳定器的扩展版本，拥有 8 个升级槽。可通过扩展升级右键高级流体稳定器获得。
