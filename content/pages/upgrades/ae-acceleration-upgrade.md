---
title: AE 加速升级
entries:
  - ae_acceleration_upgrade
summary: 用时间加速器推动 AE2 设备，装配套附属后可加速整个网络。
guide:
  file: upgrades.md
  include:
    - 2:AE 加速升级
---

仅限初级、高级和扩展高级时间加速器，每台机器最多安装 1 张。主模组 `jdte` 中 AE2 仍是可选依赖。未安装 JDTE-AE 附属时，此卡通过 `IGridTickable` 保留逐设备加速回退。

完整 Grid 加速要求客户端和服务端同时安装版本相互匹配的 JDTE-AE（`jdte-ae`）与 JDTE，以及 AE2 19.2.17+。范围内命中任一在线且已启动的节点即可加速其整个 Grid，同一 Grid 的多个命中节点不会重复计算同一台加速器。标称 `X` 倍包含原生 tick，因此单台贡献 `X - 1`，重叠总倍率为 `1 + Σ(Xᵢ - 1)`。1024x 每个真实 tick 执行 1023 个额外完整 Grid 生命周期。Grid 工作绕过普通 4096 次执行预算，可能显著提高 MSPT。资源不足时整批不执行且不扣费。
