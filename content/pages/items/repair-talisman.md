---
title: 修复护符
entries:
  - repair_talisman
summary: 从背包中的储能物品取电，定期修复受损装备。
config:
  - common/repairTalisman
guide:
  file: repair-talisman.md
---

## 随身修复

将护符放入主背包或副手即可持续修复随身受损的工具、武器和盔甲。默认每 4 tick 为每件受损物品恢复 5 点耐久，游戏正常运行时每秒最多恢复 25 点。

每修复 1 点耐久默认消耗 10,000 FE，按槽位顺序从背包中的电池或便携发电机取电。单件物品恢复 5 点耐久需要 50,000 FE。能量不足时修复停止。

配置 `jdte.repairTalisman` 可调整：`amountPerCycle` 控制每个周期每件物品的修复点数，`cycleInterval` 控制周期间隔（设为 0 时护符失效），`energyPerDurability` 控制每点耐久的 FE 费用（设为 0 时免费修复）。带有不可破坏（Unbreakable）组件的物品不会被改动。

护符自身带附魔光效，方便在背包中辨认。
