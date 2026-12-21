---
title: 生物提取机
entries:
  - advanced_bio_extractor
  - extended_bio_extractor
summary: 从活体生物身上采集牛奶、羊毛和鸡蛋等资源。
stats:
  - "{{AdvancedBioExtractor.OUTPUT_SLOTS}} / {{ExtendedBioExtractor.OUTPUT_SLOTS}} 物品输出槽"
  - "20 tick 默认扫描间隔"
---

## 采集流程

接入 FE，设置工作范围，把目标生物放到范围内。用刷怪蛋设置白名单或黑名单，避免采集不需要的生物。液体进入内部储罐，物品进入输出槽，两条输出都要留出空间。

例如牛提供牛奶，剪羊毛会保留毛色，鸡可以提供蛋，鱿鱼可以提供墨囊。机器分别记录每只生物的冷却时间，连续扫描同一个目标不会绕过冷却。具体产品、冷却和伤害取决于已加载的配方。

## 选择机型

| 机型 | 升级槽 | 输出槽 | 储能 | 储罐 | 初始半径 |
|---|---|---|---|---|---|
| 高级 | 4 | {{AdvancedBioExtractor.OUTPUT_SLOTS}} | {{AdvancedBioExtractor.BASE_ENERGY_CAPACITY}} FE | {{AdvancedBioExtractor.BASE_FLUID_CAPACITY}} mB | {{AdvancedBioExtractor.BASE_RADIUS}} 格 |
| 扩展 | 8 | {{ExtendedBioExtractor.OUTPUT_SLOTS}} | {{ExtendedBioExtractor.BASE_ENERGY_CAPACITY}} FE | {{ExtendedBioExtractor.BASE_FLUID_CAPACITY}} mB | {{ExtendedBioExtractor.BASE_RADIUS}} 格 |

初始半径还受[范围上限](/config.html#common-upgrades-baseAreaRadius)约束。默认上限为 5 格，扩展版要使用更大的范围时请安装[范围升级](/upgrades/range-upgrade.html)并核对选区。

扩展机型可用高级机型按下方配方合成。需要直接获得生命流体时，使用[生命提取器](/machines/life-extractor.html)。

## 常见采集目标

| 目标 | 默认配方产物 | 能耗 | 单个目标冷却 |
|---|---|---|---|
| 牛 | 1,000 mB 牛奶 | 5,000 FE | 600 tick |
| 羊 | 2 个对应颜色的羊毛 | 3,000 FE | 1,200 tick |
| 鸡 | 75% 概率获得 2 根羽毛，50% 概率获得 1 个鸡蛋 | 2,000 FE | 1,200 tick |

鸡的两种产物独立判定，有 12.5% 的概率两项都落空。此时目标仍会进入冷却，机器不会扣电或造成伤害。成功获得的物品会进入内部输出槽。

超频或创造升级将扫描间隔缩短到 5 tick，降频升级会延长到 40 tick。需要持续产出时，可以在选区中增加符合条件的生物。
