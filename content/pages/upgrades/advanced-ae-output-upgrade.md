---
title: 高级 AE 输出升级
entries:
  - advanced_ae_output_upgrade
summary: 加快物品和流体回传，适合高吞吐量生产线。
guide:
  file: upgrades.md
  include:
    - 2:高级 AE 输出升级
---

## 绑定与安装

先在 AE2 无线访问点中绑定这张卡，再装入支持的机器。每台机器限装一张，和[普通 AE 输出升级](/upgrades/ae-output-upgrade.html)互斥。

## 传输速度

每 tick 最多执行 10 轮回传。物品按类型汇总，按 ME 网络可接收的数量转移。每轮最多抽取 2,147,483,647 mB 流体。与顶级超频配合时，机器在多次生产之间穿插输出。实际回传量还受网络可用空间和设备产量限制。若产物积压，先检查访问点是否在线，再检查 ME 存储剩余空间。
