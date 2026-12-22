# de pages-03 — human-review notes

Unit: `pages-03` (13 pages: upgrades/range-upgrade, upgrades/advanced-ae-output-upgrade, upgrades/advanced-essence-conversion-upgrade, machines/bio-crusher, machines/loot-fabricator, logistics/item-receiver, logistics/entity-suppressor, items/eclipsealloy-wrench, items/life-fluid-bucket, goo/bio-mother-rock, fluids/fuel, extended, logistics).
Self-check: `node tools/i18n/checks.mjs de pages-03` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- 经验流体 → **Erfahrungsflüssigkeit** (Experience Fluid); 假玩家 → **Fake-Spieler**; 强制处死 → zwangsweise töten; 击杀 → Kill; 战利品表 → Beutetabelle; 刷怪笼 → Spawner.
- 神化 → **Apotheosis** (mod name; 神化刷怪笼 → Apotheosis-Spawner); 回响 → Echo; 龙之研究 → **Draconic Evolution**; 混沌守卫 → **Chaos-Wächter**; 外层水晶 → äußerer Kristall; 龙心 → Drachenherz; 混沌水晶 → Chaos-Kristall.
- 荚囊 → **Kapseln** (pods); 紫水晶母岩 → **Amethystknospen** (budding amethyst; verify against the targeted vanilla de_de version); 背甲 → Rückenschilde; 翼/鳍/角 → Flügel/Flossen/Hörner.
- 中级 JDT 燃液 not in the glossary: 多态流体 → **Polymorphe Flüssigkeit**; 烈焰燃液 → **Lohenglut-Brennstoff**; 虚炎燃液 → **Leerenflammen-Brennstoff**; 蚀空燃液 → **Eclipse-Glut-Brennstoff** (stems Lohenglut / Leerenflammen-Kohle / Eclipse-Glut taken from the coal and ember names). Refined fuels use the glossary names (Flintader-, Scharlachflammen-, Sternenkronen-, Dämmerfinsternis-Brennstoff).
- 未精炼燃液与发电燃液 title → **Unraffinierter Brennstoff und Generator-Brennstoff**; 原液 → Rohflüssigkeit.
- 框选 → Rahmenauswahl; 扳手范围修饰键 → Modifikatortaste für den Schraubenschlüsselbereich; 通用扳手标签 → allgemeine Schraubenschlüssel-Tags; 高级机器设置复制器 → Fortgeschrittener Maschinen-Einstellungs-Kopierer (glossary).
- 生物粉碎机 → Bio-Zerkleinerer; 战利品制造机 → Beutefabrikator; 灌注机 → Infusionsmaschine; 生命合成舱 → Lebenssynthesekammer; 生命提取器 → Lebensextraktor; 扩展燃液发电器 → Erweiterter Brennstoffgenerator (glossary).

## Numbers / formatting decisions
- The formula span in `machines/bio-crusher` is translated inside backticks: `Erfahrungsflüssigkeit = endgültige Erfahrungspunkte × experienceFluidPerPoint`; `experienceFluidPerPoint`, `1.0`, `1 XP = 1 mB`, `lootingExtraDropChance`, `lootingFluidCostIncreasePercent`, `jdte:bio_growth`, `SpawnData`, `removeExistingEntities`, the `jdte.bioCrusher.*` keys, the two tags and `/reload` are byte-for-byte.
- The `#### Plünderungs-Upgrade` / `#### Schärfe-Upgrade` sub-headings stay level-4 headings; all table rows/columns, lists and link targets (incl. `#extended_fluid_generator`, `#starprism_ingot`, `#培育和维生`) match the source shape.
- Word numerals stay words: 三格 → drei Blöcke, 五秒 → fünf Sekunden, 四个阶段 → vier Phasen, 八个升级槽 → acht Upgrade-Slots.
