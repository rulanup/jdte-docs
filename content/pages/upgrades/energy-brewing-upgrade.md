---
title: 能量酿造升级
entries:
  - energy_brewing_upgrade
summary: 用 FE 代替烈焰粉为高级炼药机充能。
config:
  - common/advancedPotionBrewer
guide:
  file: upgrades.md
  include:
    - 2:能量酿造升级
---

高级炼药机专用，最多安装 1 张。安装后酿造燃料改由 FE 支付：每次消耗 `energyPerBlazePowder` 配置的 FE（默认 5,000）获得相当于一个烈焰粉的 20 次酿造充能，烈焰粉槽随之停用，无需再外接烈焰粉。创造升级会豁免该费用。
