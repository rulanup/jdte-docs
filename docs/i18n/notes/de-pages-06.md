# de pages-06 — human-review notes

Unit: `pages-06` (13 pages). Self-check: `node tools/i18n/checks.mjs de pages-06` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- 流体混合器 → **Flüssigkeitsmischer** (glossary stems); 物品催化剂 → **Item-Katalysator**; 并行卡上限 → **Parallelkarten-Limit**; 化学灌注机 → **Chemischer Infuser**; 颜料混合机 → **Pigmentmischer**; 原液 → **Rohflüssigkeit**; 精炼燃液 link text → **Brennstoffraffinierung**.
- 生命流体蜜蜂 → **Lebensflüssigkeitsbiene**; 生命流体蜜蜂刷怪蛋 → **Spawn-Ei der Lebensflüssigkeitsbiene**; 生命蜜脾 → **Lebensflüssigkeits-Honigwaben**; 蜂蜡 → **Bienenwachs**; 授粉方块 → **Bestäubungsblock**; 远古守卫者刷怪蛋 → **Großwächter-Spawn-Ei**; 蜂箱 → **Bienenstöcke**.
- 工厂打包机 → **Fabrik-Verpacker**, 工厂包裹 → **Fabrikpaket**; 根实体数 → **Wurzelentitäten**; 搬运适配 → **Verschiebungsadapter**; 计划 Tick → **geplante Ticks**; 分批剪切 → **abschnittsweises Ausschneiden**.
- 范围屏蔽器 → **Reichweiten-Blocker**; 围困/退磁/消音模式 → **Eindämmungs-/Entmagnetisierungs-/Stummschaltungsmodus** (UI mode labels: check against the actual mod); 有界轮询 → **begrenztes Polling**; 窄兼容入口 → **schmaler Kompatibilitäts-Hook**; 碰撞箱 → **Kollisionsbox**.
- 修复护符 → **Reparatur-Talisman**; 耐久点 → **Haltbarkeitspunkte**; 附魔光效 → **Verzauberungsschimmer**; 电池 → **Batterien**; 便携发电机 → **Taschengeneratoren**.
- 纹铸凝胶 → Mustergel, 复原凝胶 → Muster-Wiederherstellungsgel, 纹铸楼梯 → Mustertreppe, 方块取样器 → Blockprobennehmer (glossary); 黏土球 → **Tonklumpen**, 下界疣 → **Netherwarze**, 烈焰粉 → **Lohenrutenstaub**.
- 功能凝胶流体 → **Funktionale Gel-Flüssigkeiten**; 材质样本 → **Materialprobe**; 生物母岩 → Bio-Muttergestein; 荧光凝胶流体 → Leuchtgel-Flüssigkeit; 荧光凝胶刷 → Leuchtgel-Pinsel (glossary).

## Structural / numeric decisions
- Empty heading-only bodies in `machines/fluid-mixer#功能与布局` and `machines/infusion-machine#功能` remain exactly `""`.
- `items/repair-talisman` keeps the source's Arabic `1` in **„Für 1 reparierten Haltbarkeitspunkt“**; all four config keys (`jdte.repairTalisman`, `amountPerCycle`, `cycleInterval`, `energyPerDurability`) and the two `0` values are unchanged.
- `items/large-fuel-canister` keeps bold `**40.000.000**` and both bold `**10-Fache**`; `items/spawn-eggs` keeps `64.000 mB (64 B)` and all upgrade names.
- Word numerals from the source stay words: 两 → zwei (overclock), 八 → acht and 六 → sechs (pattern goo), 四 → vier (gel fluids/four tiers); no extra digits were introduced.
- `machines/fluid-mixer#升级效果` uses **3-Fache** to preserve the source's Arabic `3` instead of the word “verdreifacht”; `items/repair-talisman` uses `1`, `5`, `4`, `25`, `10.000`, `50.000` exactly as the source values.
- Code spans preserved: `jdte:fluid_mixer`, `spawnEggModBlacklist`, `occultism`, `PreventRemoteMovement`, `AllowMachineRemoteMovement`, `jdte.repairTalisman`, `amountPerCycle`, `cycleInterval`, `energyPerDurability`.
- Tip block in `machines/infusion-machine#槽位` keeps `::: tip` / closing `:::`; all links, tables, lists and bold markers pass the checker.
