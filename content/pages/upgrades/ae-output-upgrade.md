---
title: AE 输出升级
entries:
  - ae_output_upgrade
summary: 把机器产物直接送入绑定的 ME 网络。
config:
  - common/aeOutput
guide:
  file: upgrades.md
  include:
    - 2:AE 输出升级
---

## 绑定与输出

把升级卡放入 AE2 无线访问点的绑定输入槽，从输出槽取回已绑定的卡，再将卡装入兼容机器。机器默认每 5 tick 尝试把产物写入 ME 网络，可用 `jdte.aeOutput.returnInterval` 调整。

无线访问点必须已加载、在线且有频道。网络容量不足或离线时，未写入的产物会留在机器中。需要更快的输出速度时，可换用[高级 AE 输出升级](/upgrades/advanced-ae-output-upgrade.html)。

每台机器最多安装 1 张。生产机器装卡后会停用常规自动输出，产物只走 AE。[高级物品拾取器](/logistics/item-collector.html)可将掉落物直接送入网络。物品和流体接收器只支持常规自动输出。温室矩阵控制器（位于独立的 JDTE-Matrix 模组中）也支持此升级，并会回传所有受管理温室的产物。
