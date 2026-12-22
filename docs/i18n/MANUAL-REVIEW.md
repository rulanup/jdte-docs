# 待人工复核清单 / Human review register

> 自动汇总各语言的术语与逐单元复核笔记；每条记录由对应翻译/术语子代理生成。


---

## de-config-01

# de config-01 — human-review notes

Unit `config-01`; output `.i18n/out/de/config-01.json`. Self-check `node tools/i18n/checks.mjs de config-01` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- `common/advancedPotionBrewer`: 烈焰粉 is rendered **Lohenrutenstaub**, aligned with existing German pages and terminology notes; confirm against the intended game language data (the shorter form Lohenstaub is not used).
- `common/aeOutput`: the Chinese title/description say literally “AE 返回升级”; it is rendered with the glossary/existing-page name **AE-Ausgabe-Upgrade** (with “Rückgabeintervall” for the interval). Confirm the desired in-game label.
- Non-glossary prose choices: **Beutegegenstand/Beuteherstellung** for loot fabrication, **Glücks-Ertragszuschlag** for the fortune yield bonus, **Vermehrungs-Abklingzeit** for breeding cooldown, **Haltezustand** in the multitool tooltip.
- Numbers use German decimal commas and spaced percent signs (0,2 = 20 %, 1,0, 1/2/5); all source values, FE/mB/TPS, keys and placeholders are preserved.

---

## de-config-02

# de config-02 — human-review notes

Unit `config-02`; output `.i18n/out/de/config-02.json`. Self-check `node tools/i18n/checks.mjs de config-02` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Chinese was treated as authoritative where the English reference differs: `disabledBlocks` keeps only the Chinese rule (no extra example); `showFumoDolls` uses the glossary names **Xingye-Fumo, Yunyouwan-Fumo, Maiqilin-Fumo**; `disabledRecipes` keeps `greenhouse` and `greenhouse/wheat` verbatim.
- `transferBudgetPerTick` and `meExtractionLimitPerTick` are labelled **pro Vorgang**, following the Chinese “每次操作” and existing page wording, although the keys contain `PerTick`. Confirm that the labels match the actual in-game behavior.
- Technical prose choices not in the glossary: **Wurzelentitäten / Bäume ihrer Passagiere**, **Verschiebe-Hooks**, **ME-Entnahmelimit**, **Scheduler-Lauf**, **Nicht-Luft-Block**. Check these against the author's preferred UI wording.
- In-source English descriptions (e.g. `blocksPerTick`, `maxAxis`, `maxVolume`, `timeFluidPerBatch`, `playerChargeMaxCallsPerItem`) were translated in full; word numerals such as “four times” became **Vierfache**, without adding digits.

---

## de-config-03

# de config-03 — human-review notes

Unit `config-03`; output `.i18n/out/de/config-03.json`. Self-check `node tools/i18n/checks.mjs de config-03` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Range Blocker modes follow existing German page wording: **Eindämmungsmodus** (围困), **Entmagnetisierungsmodus** (退磁), **Stummschaltungsmodus** (消音). Confirm these match the in-game mode names.
- `maxPendingWork` (greenhouse): the English in-source description “work debt” is rendered literally as **Arbeitsschuld** (“Maximal gespeicherte Arbeitsschuld pro Pflanzslot”). If a more idiomatic term is preferred, **Arbeitsrückstand** would be the alternative.
- `regularGrowthAcceleratorsAt8x`: “ordinary budding blocks” is rendered **gewöhnliche knospende Blöcke**; existing pages use **Muttergestein** for the mod's own blocks. Confirm the generic wording covers vanilla and modded budding blocks.
- **8x / 10 Ticks**, **100 / 100 / 10 %**, **0,1 / 5-fach**, **1 / 0**, **1-60** and all FE/mB values were preserved. In-source English descriptions were translated; `randomTick` is kept as written.

---

## de-meta

# de meta — human-review notes

Unit `meta`; outputs `.i18n/out/de/releases.json` (31 keys) and `.i18n/out/de/summaries.json` (22 keys). Self-check `node tools/i18n/checks.mjs de releases summaries` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Release notes follow the Chinese source completely, including details absent or abridged in the English reference (e.g. the three bug fixes in 1.0.0.0, the features in 0.6.6.0, 14 redrawn item textures in 0.6.4.5, three hidden dolls in 0.6.4.1, and the specific mixer/greenhouse fixes).
- `memory_chip`: the summary includes **die vier Aufnahmen** (“the four recordings”) as required by the task instruction and supported by existing German pages-07 (four recording slots), although the Chinese summary itself does not state the count explicitly. Confirm whether to keep this detail.
- Names in release/summary prose follow existing names/pages: **Gel-Ingenieurhandbuch**, **Gel-Ingenieurruinen**, **Gedächtnischip**, **Arbeitsmodule**, **Kreativ-Energiezelle**, **Großer Taschengenerator**, **Großer Brennstoffkanister**, **Aschblütengoldbarren**, **Klon-Lebenserhaltungsstation**, **Gel-Netzwerk-Controller**, **Tragbares Gelterminal**. These are proposed renderings (JDTE has no official German localization).
- Digit policy: `12 Vorlagenslots` and `14 Item-Texturen` preserve the source digits; word numerals use German words (**drei Dimensionen**, **vier Gelstufen/Stufen**, **drei große Strukturen**, **beide Gewächshäuser**, **vier Aufnahmen**). Summary values keep 16/32, 64/128, 8/1024, 20/64, 36 and 4 as digits.

---

## de-pages-01

# de pages-01 — human-review notes

Unit: `pages-01` (12 pages: upgrades/ae-crafting-read-upgrade, upgrades/looting-upgrade, upgrades/sharpness-upgrade, upgrades/upgrade-storage, time/solar-panels, machines/potion-brewer, machines/charged-lightning-rod, logistics/item-collector, items/time-multitool, items/time-fluid-catalyst, items/guide, goo/catalyzed-coal).
Self-check: `node tools/i18n/checks.mjs de pages-01` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- 烈焰粉 → **Lohenrutenstaub** (vanilla German blaze powder; Lohenrute is in the official list, the powder is not).
- 精准采集 → **Behutsamkeit**, 时运 → **Glück** (vanilla enchantment names, used as nouns); 力量药水 → **Trank der Stärke**; 粗制药水/强化药水/延长药水 → Seltsamer Trank / Verstärkter Trank / Verlängerter Trank (generic chain labels, not item names).
- 无线访问点 → **Drahtloser Zugangspunkt**; 活动合成任务 → aktiver **Fertigungsauftrag**; 合成样板 → Fertigungsschablone; 配方锁定 → Rezept-Sperre; 幽灵图标 → Geister-Symbol; 物品流动粒子 → Partikel für den Gegenstandsfluss.
- Base machines without a glossary entry: 生物粉碎机 → **Bio-Zerkleinerer**, 战利品制造机 → **Beutefabrikator** (glossary forms), 流体混合器 → **Flüssigkeitsmischer**, 流体稳定器 → **Flüssigkeitsstabilisator**.
- 原初煤炭 → **ursprüngliche Kohle** (Block: „Block aus ursprünglicher Kohle“); 蚀空烬质 → **Eclipse-Glut** (Block: Eclipse-Glutblock). Neither JDT tier is in the glossary; the same renderings are reused in pages-02 (`gel-generator`, where the Chinese source writes 原始煤炭 for the same tier).
- 扩展凝胶发生器 → Erweiterter Gelgenerator, 初级煤炭发电器 → Einfacher Kohlegenerator (glossary).
- 燃液精炼 (link to /fluids/fuel.html) → **Brennstoffraffination**; 矿化凝胶 → mineralisiertes Gel.
- 分级太阳能板 title → **Gestufte Solarpanels**; 节能/发电 headings rendered as short noun phrases (Stufenvergleich, Erzeugungsbedingungen und Arrays).
- 催化煤炭 title → **Katalysierte Kohle**; 喂醒 → „füttere das Gel“.
- 精准/时运 in items/time-multitool: **Glück** / **Behutsamkeit** inside bold.

## Markdown / numbers decisions
- The three human-readable formulas in `machines/potion-brewer` are translated inside the backticks (e.g. `Kosten = Kosten für volle 400 Ticks × eingesparte Ticks ÷ 400`); the technical span `1 tick` is kept byte-for-byte, as are `PotionBrewing`, `Integer.MAX_VALUE`, `jdte.advancedItemCollector`, `ME_STORAGE`, `meDirectTransferEnabled`, `jdte/time-accelerator-local.toml`, `jdte.timeMultitool.continuousMiningHoldDelayMillis`, `200`, `300`, `0`.
- German thousands separators use dots (46.080 FE/t, 153.600, 2.147.483.647); the checker normalises them to the source values. Source word numerals (四档, 四倍, 七个, 八个, 九个, 十份) stay words.
- `machines/potion-brewer` 机器定位 uses the digit „3 Produktslots“ because the source has „3 个“; no digits were added anywhere else.

---

## de-pages-02

# de pages-02 — human-review notes

Unit: `pages-02` (13 pages: upgrades/underclock-upgrade, upgrades/fortune-upgrade, upgrades/ae-extraction-upgrade, upgrades/essence-conversion-upgrade, upgrades/seed-conversion-upgrade, upgrades/energy-overload-upgrade, machines/bio-extractor, machines/gel-generator, machines/large-mineral-extractor, logistics/fluid-sender, items/ultimate-time-wand, goo/soil, docs).
Self-check: `node tools/i18n/checks.mjs de pages-02` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- 矿化凝胶 → **mineralisiertes Gel** (link to /goo/rockmarrow-goo.html); 凝胶土壤 → **Gel-Erde** (matches the glossary soil names Felsmark-Gel-Erde …).
- 神秘农业作物 → **Mystical-Agriculture-Pflanze** (mod name kept).
- 核源铁 → Eisenkern (glossary stem); 核源铁块 → **Eisenkernblock**; 炽金 → **Lohengold**; 苍穹晶 → Himmelskristall; 原始煤炭 → **ursprüngliche Kohle** (same tier as 原初煤炭 in pages-01).
- 原始/原初浆凝胶 → Primogel-Gel (glossary `justdirethings:gooblock_tier1`); 多态催化剂 → Polymorpher Katalysator (glossary).
- 刷怪笼/生成 → Spawner; 精英/Boss → Boss; 扫描间隔 → Scanintervall; 选区 → Auswahlbereich; 降频升级 → Untertaktungs-Upgrade.
- 流体稳定器 → Flüssigkeitsstabilisator, 流体混合器 → Flüssigkeitsmischer, 物品接收器 → Item-Empfänger, 克隆体 → Klonkörper, 遗城试验田 → Ruinen-Testfelder, 凝胶工程遗城 → Gel-Ingenieurruinen, 纹铸凝胶 → Mustergel, 折相方块 → Wandelgel, 寄生凝胶刷 → Parasiten-Gel-Pinsel.
- 超大堆叠 → übergroßer Stapel; 长整型操作 → Long-Vorgang; ME 直传 → ME-Direktübertragung; 圆形轮询 → Round-Robin-Scan.
- 超级/终极 naming follows the glossary: Übertaktungs-Upgrade, Ultimatives Übertaktungs-Upgrade, Kreativ-Upgrade, Kapazitäts-Upgrade.

## Numbers / formatting decisions
- Decimals use the German comma (12,5 %, 0,2 mB where applicable); thousands use dots. Checker normalises both.
- Word numerals in the source stay words: 一至四阶 → erste bis vierte Stufe, 三个 → drei, 一个 → einen, 八个升级槽 → acht Upgrade-Slots, 四档 → vier Stufen.
- Placeholders `{{AdvancedBioExtractor.*}}` / `{{ExtendedBioExtractor.*}}` and all links (incl. `#生产与资源`, `#common-upgrades-baseAreaRadius`, `#common-content`) are byte-for-byte.
- `docs` page has only `sections` in the source and only `sections` in the output; `第一条生产线` keeps an empty body.

---

## de-pages-03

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

---

## de-pages-04

# de pages-04 — human-review notes

Unit: `pages-04` (13 pages). Self-check: `node tools/i18n/checks.mjs de pages-04` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- 分子装配室 → **Molekularer Assembler**; 合成 CPU → **Fertigungs-CPU**; AE2 Grid lifecycle names (`Server Start`, `Level Start`, `Level End`, `Server End`) and `MSPT` kept as technical terms.
- 时间流体 → **Zeitflüssigkeit** (established in earlier units; not a separate glossary row); 源水 → **Quellwasser**; 源流体方块 → **Quellflüssigkeitsblock**.
- 凝胶工程遗城 → **Gel-Ingenieurruinen**; 隐藏箱 → **versteckte Truhen**; 合金矿簇 → **Legierungs-Cluster**; 核源铁块 → **Eisenkernblock** (stems from glossary).
- 折相门 → **Phasentür**, 水闸 → **Gezeitenschleuse** (glossary stem), 荧光涂层 → **Leuchtbeschichtung**.
- 回响碎片 → **Echosplitter** (vanilla item, not in supplied glossary); 铁锭 → Eisenbarren, 煤炭 → Kohle, 木板 → Holzbretter, 锯末 → Sägespäne, 木桶 → Fass/Fässer.
- 原料箱/成品箱 → **Rohstofftruhe / Fertigwarentruhe**; 原木仓 → **Stammholztruhe**; 熔炉 → Öfen; 高速锯木工厂 → **Schnelles Sägewerk**; MEK kept as in source.

## Goo-network UI labels (proposed German strings; check against the actual mod UI)
- 汇流节点 → **Hub-Knoten**; 同类继承 → **Vererbung gleicher Typen**; 定位 → **Verorten**; 物品 row → **Items**.
- 轮询/均分/最近优先/库存均衡 → **Reihum / Gleichmäßig aufteilen / Nächste zuerst / Bestandsausgleich**.
- 顺序输出/优先级输出 → **Ausgabe nach Reihenfolge / Ausgabe nach Priorität**; 输入配料 → **Eingangszutaten**; 自动 → **Automatisch**; 自动探测 → **Automatische Erkennung**.
- Key names in the node editor remain `Ctrl+F`, `Ctrl`, `Shift`, `Ctrl+A`, `Ctrl+C`, `Ctrl+V`, `Delete`, `Alt` as in the source (not localized to Strg/Umschalt).

## Numbers / formatting decisions
- German decimal comma and thousands dot are used (0,1 %, 2.147.483.647, 10.000, 3.335.000 FE); the checker normalizes them and confirms all source values are present.
- Percent signs follow German spacing (`**1 %**`, `+0,01 %`), with bold delimiters kept outside punctuation so they render as bold.
- `Vorlage: Eclipse-Legierung` is the exact glossary target for 模板：蚀空合金 (source wording 蚀空合金模板); `Vorlage` is treated as the official item-name string.
- All 15 `goo/network` anchor keys, both overview pages without titles, the heading-only `kubejs` code examples, and the empty `sections` objects are preserved exactly.

---

## de-pages-05

# de pages-05 — human-review notes

Unit: `pages-05` (13 pages). Self-check: `node tools/i18n/checks.mjs de pages-05` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- 传送流体 → **Portalflüssigkeit**, 传送弹 → **Portalgeschosse**, 传送点 → **Teleportpunkte**, 径向菜单 → **Radialmenü** (Ultimate Portal Gun page).
- 高级能量传输器 → Fortgeschrittener Energie-Transmitter (glossary); the danger callout names the resulting Creative Energy Cell and the ruin chests as in the source.
- 液体处理器 → **Flüssigkeits-Handler**; 培养材料/培养基 → **Kulturmedium**; 养分流体 → **Nährflüssigkeit**; 培养进度 → Kulturfortschritt; 待蒸馏队列 → Warteschlange vor der Destillation.
- 时运角色流体 → **Glücksflüssigkeit**, 加速角色流体 → **Beschleunigungsflüssigkeit**, JDT 经验流体 → **JDT-Erfahrungsflüssigkeit**, JDT 时间流体 → **JDT-Zeitflüssigkeit** (aligned with the earlier `large-mineral-extractor` translation).
- 原版烧炼升级 → original JDT upgrade **„Upgrade: Schmelzen“** (official glossary target `justdirethings:upgrade_smelter` kept in quotes); 烧炼 in the table → Schmelzen.
- 粘胶激活器 → **Kleber-Aktivator**; 寄生宿主 → **Parasitenwirt**; 一团凝胶 → **Gelansammlung**; 矿化凝胶 → **mineralisiertes Gel**; 合金矿簇 → **Legierungs-Cluster**; 凝胶土壤 → **Gel-Erde**.
- 涂层模式 区域/连续/自动连接 → **Bereich / Fortlaufend / Automatische Verbindung** (UI labels are proposals; check against the actual mod).

## Vanilla / JDT names used in prose (not all present in the supplied glossary)
- JDT blocks: Eisenkernblock, Lohengoldblock, Himmelskristallblock, Eclipse-Legierungsblock (built from glossary stems).
- Vanilla German: Verrottetes Fleisch, Netherwarze, Chorusfrucht, Nethergolderz, Netherquarzerz, Netherstern, Verzauberter goldener Apfel, Wither-Skelett-Schädel, Sculk, Sculk-Katalysator, Antiker Schutt, Tiefenschiefer-Eisenerz, Steinspitzhacke, Milcheimer, Honigflasche, Melonenscheiben, Rote Bete, Setzlinge; Glück and Behutsamkeit for Fortune / Silk Touch.
- These vanilla renderings were not all present in `.i18n/glossary/de.md`; please spot-check Sculk-Katalysator, Antiker Schutt, Wither-Skelett-Schädel and Tiefenschiefer-Eisenerz against the targeted Java Edition language data.

## Structural / numeric decisions
- `extended/extended-upgrade` lists the eight JDT T2 machines as their exact glossary names plus `(T2)`, e.g. **Fortgeschrittener Klicker (T2)**, to preserve both the official target name and the source tier marker.
- `machines/life-synthesis-vat` converts the Chinese 2000 万 FE to **20.000.000 FE**; other values keep German thousands dots / decimal commas and are normalised by the checker.
- `machines/life-synthesis-vat` keeps **3×3×2**, **3×3×2** headings and all table rows; the `::: tip`, `::: warning` and `::: danger` blocks keep their opening keyword and closing `:::`.
- `machines/mineral-extractor` preserves `{{example0}}`, all inline code keys/path, and the closing mineral-survey / large-extractor paragraph with both links.
- `goo/terrain-goo` keeps `F3 + G`, `16×16`, `8` ticks/columns, `13` seconds, the one-in-four wording and `jdte:terrain_materials`.

---

## de-pages-06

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

---

## de-pages-07

# de pages-07 — human-review notes

Unit: `pages-07` (12 pages). Self-check: `node tools/i18n/checks.mjs de pages-07` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- Clone feature UI/prose: **Einstiegskörper** (入门身体), **Klonterminal** (克隆终端), **Aufnahme-Panel** (录制面板), **Gedächtnischip**, **Klonkörper**, **Klon-Inventar**. Proposed UI labels: **Übernehmen** (接管), **Zurück zum Originalkörper** (回本体), **Aufnahme** (录制), **Zurückrufen** (回收), **Arbeitsmodule starten** (运行劳工模块). Check against the actual mod UI.
- Greenhouse/add-on terms: **Gewächshausmatrix** and **Gewächshausmatrix-Controller** (JDTE-Matrix), **Pflanzenvorlagen**, **Sporenblüten**, **Topfpflanzen**. `Gel-Flüssigkeits-Eimer` was avoided in the page title in favour of **Eimer für Gel-Flüssigkeiten**; individual bucket names follow the glossary.
- Creative Energy Cell toggles: **Sekundentransfer**, **Transferlimit ignorieren**; **Integer-Obergrenze** for the integer cap. **JDT-Portalflüssigkeit** follows the earlier Portalflüssigkeit decision; **Polymorphe Flüssigkeit**, **Wandelgel-Flüssigkeit** and **Felsmark-Gel-Flüssigkeit** follow the glossary/earlier units.
- Vanilla/modded terms not all present in the supplied glossary: **Sculk-Katalysator**, **Kakaobohnen**, **Rote Bete**, **Netherwarze**, **Sporenblüten**, **Behutsamkeit**, **Schmelzofen**, **Ofen**, **Werkbank**, **Amboss**, **Werfer**. Please spot-check the vanilla strings against the target Java Edition language data.

## Numbers / formatting decisions
- German thousands dots and decimal commas are used throughout (8.000 mB, 400.000 mB, 6.400.000, 0,1 %, 0,5 mB). Percent signs have a space; all `**...**` pairs were verified to render as `<strong>` with `marked`.
- Source code spans, URLs, anchor fragments, table separators, lists and the `{{example0}}` placeholder are unchanged. The four Han-containing formula spans are not in this unit.
- `config#修改前先确认文件` mentions a table below, although the source body only provides a bullet list of scopes. The German retains the source's reference to the table below; no table was added.

---

## de-pages-08

# de pages-08 — human-review notes

Unit: `pages-08` (13 pages). Self-check: `node tools/i18n/checks.mjs de pages-08` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- AE/Glue terms: **Bindungs-Eingabeslot**, **AE2 Drahtloser Zugangspunkt** (aligned with earlier units), **Kleberblöcke** for 粘胶方块. The activator variants use the glossary names Einfacher/Fortgeschrittener/Erweiterter Kleber-Aktivator.
- Crystal Incubator: **AE2-Kristallwachstumsbeschleuniger** for AE2 crystal growth accelerators, **Muttergesteins-Cache**, **Lastspitzen**, **Operationsbudget**, **Aktivierungskosten**. These are technical renderings, not official AE2 strings.
- Crafting Pattern: **Probenfeld**, **Ergebnisfeld**, **Neuner-Raster**, **Rezept aufzeichnen**, **Schablone leeren**, **Ausgabepuffer**. The source table shorthand 时运/精准 was rendered with the glossary upgrade names **Glücks-Upgrade** / **Präzisions-Upgrade**.
- Misc: **Kleber-Aktivator** page title (glossary supplies the three tier names), **Brennstoff-Eimer**, **Raffinierverfahren**, **Blocklichtstärke**; **Fertig** and **Esc** are the proposed UI labels for the Warm Light Torch. **Mineralisiertes Gel** is used for 矿化凝胶, matching the earlier title Mineralisiertes Gel und Mineralien-Muttergestein.
- Vanilla/modded terms not all present in the supplied glossary: **Netherwarze**, **Kakaobohnen**, **Rote Bete**, **Sporenblüten**, **Vanilla-Glück**, **Vanilla-Behutsamkeit**, **Schmiedetisch**, **Werkbank**, **Amboss**, **Schmelzofen**, **Werfer**. Please spot-check these against the target language data.

## Numbers / formatting decisions
- German thousands dots and decimal commas are used (50.000 FE, 64.000 mB, 6.400.000, 0,5 mB, 1,5-Fache). All `**...**` pairs were verified to render as `<strong>` with `marked`.
- All placeholders (`{{LargeGreenhouse.INPUT_SLOTS}}` twice, `{{LargeGreenhouse.STRUCTURE_WORK_MULTIPLIER}}`, `{{example0}}`), code spans, links/anchors and table separators are preserved. No formula spans occur in this unit.
- `machines/life-extractor#功能`, `items/boss-essences#精华类型` remain heading-only empty bodies as in the source.

---

## de-pages-09

# de pages-09 — human-review notes

Unit: `pages-09` (13 pages). Self-check: `node tools/i18n/checks.mjs de pages-09` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- Entity Accelerator: **Geister-Spawn-Eier** for ghost spawn eggs; **KI- und Bewegungsunterdrückung**, **Kollisionsschub**, **Vermehrungs-Abklingzeit**, **Trankeffekte**. Upgrade names follow the glossary.
- Bio Factory: **Kulturflüssigkeit** for 培养流体, **Blütenflüssigkeit** for Productive Bees flowering fluid, **Produktivitätsgen**, **Fortgeschrittene Bienenstöcke** for Advanced Beehives, **Honigwabenblöcke**, **Panda-Schleimbälle**, **Katzengeschenke**, **Froschlichter**, **Ziegenhörner**, **Verdächtige Suppe**, **Lebensflüssigkeits-Honigwaben**. Please check the vanilla item names and the Productive Bees terms against the actual game/mod strings.
- Energy Transmitter: **Fusionsinjektor** for 聚合注入器 (Draconic Evolution), **Energie-Disks**, **NBT abgleichen** and **Spieler-Schaltfläche** as proposed UI labels, **Integer-Obergrenze**, **Kreativmodus-Administrator**. `IFusionInjector`, `jdte.advancedEnergyTransmitter` and all numeric budgets are unchanged.
- Glow Goo / goo fluid: **Leuchtbeschichtung**, **Gelansammlung**, **Leuchtgel-Versuchstisch**, **Leuchtgelschichten**, **Katalysatorrinne**. The `fluids/goo` title is **Mineralisierung und JDT-Gel-Flüssigkeiten**, consistent with the visible links in pages-07/pages-08.
- Ruin proper names are own renderings: **Zersplittertes Konservatorium** (破穹培养院), **Gel-Schmelzwerk** (熔胶铸炉), **Phasen-Orrery** (折相星仪). Other ruin terms: **Absetzbecken**, **Wartungstruhe**, **Musterwerkstatt**, **Anzuchtregale**, **Begrenzungsbox**, **Gelstropfen**, **Rauchtürme**, **Vorheizöfen**, **Test-Gezeitenschleusen**, **Sternringe**, **Gelkern**, **Kristallpodeste**, **Aussichtsplattformen**. Please confirm the names with the author or in-game language data.
- Vanilla terms used in prose: **Antiker Schutt**, **Steinziegel**, **Netherwarze**, **Lava**, **Phasentüren**, **Gezeitenschleusen**, **Froschlichter**, **Ziegenhörner**, **Verdächtige Suppe**, **Schneebälle**, **Honigwaben**.

## Numbers / formatting decisions
- German thousands dots and decimal commas are used (2.000.000.000 FE, 268.435.456 FE, 1.000.000 mB, 12.000 Spielticks, 55 %, 0,5 mB). All `**...**` pairs were verified to render as `<strong>` with `marked`.
- All code spans (including `X`, `X - 1`, `1 + Σ(Xᵢ - 1)`, `IGridTickable`, `LivingEntity`, `IFusionInjector`, tags, loot/structure paths and commands), links/anchors and table separators are preserved exactly.
- The ruins intro says both ruins (两座遗城) have the long stairs, while three dimensional variants are described; German follows the source wording **In beiden Ruinen**. The source percentages and the order vollständig / teilweise / unbesetzt are preserved.

---

## de-terms

# German (de) terminology notes — JDT Extras documentation

Scope: `.i18n/out/de/names.json` (238 JDTE item/block/fluid names) and `.i18n/out/de/materials.json` (118 external material names). Simplified Chinese was the semantic source of truth; the official English names were used only to disambiguate. Registered IDs are unchanged; no digits or tier labels were added; no value contains Han characters.

## 1. Official sources used

### Minecraft: Java Edition — vanilla `de_de` (66 of 66 `minecraft:*` materials)

- All 66 vanilla materials are the official in-game German item/block strings from the vanilla language data `assets/minecraft/lang/de_de.json`, Java Edition **1.21.4** assets, fetched from the `misode/mcmeta` mirror at ref `1.21.4-assets` (`https://raw.githubusercontent.com/misode/mcmeta/1.21.4-assets/assets/minecraft/lang/de_de.json`). Each value was read from `item.minecraft.<id>` where that string exists, otherwise from `block.minecraft.<id>` (e.g. `wheat` → item string `Weizen`, not the crop block string). These are in-game names, not dictionary translations.
- Non-literal or easily mistranslated strings verified in that file include: `redstone` → **Redstone-Staub**; `experience_bottle` → **Erfahrungsfläschchen**; `ender_eye` → **Enderauge**; `glow_ink_sac` → **Leuchttintenbeutel**; `glowstone_dust` → **Leuchtsteinstaub**; `quartz` → **Netherquarz**; `lodestone` → **Leitstein**; `lead` → **Leine**; `clay_ball` → **Tonklumpen**; `hay_block` → **Strohballen**; `grindstone` → **Schleifstein**; `rooted_dirt` → **Wurzelerde**; `tinted_glass` → **Getöntes Glas**; `red_stained_glass` → **Rotes Glas**; `polished_andesite` → **Polierter Andesit**; `golden_apple` → **Goldener Apfel**; `golden_carrot` → **Goldene Karotte**; `water_bucket` → **Wassereimer**; `blue_ice` → **Blaueis**; `slime_ball` → **Schleimball**; `prismarine_crystals` → **Prismarinkristalle**; `amethyst_cluster` → **Amethysthaufen**; `amethyst_shard` → **Amethystscherbe**; `glass_pane` → **Glasscheibe**; `iron_bars` → **Eisengitter**; `iron_hoe` → **Eisenhacke**; `diamond_pickaxe` → **Diamantspitzhacke**; `shears` → **Schere**; `stick` → **Stock**.
- Direction-sensitive pairs were taken exactly as the data gives them: `dispenser` → **Werfer**, `dropper` → **Spender**; `sticky_piston` → **Klebriger Kolben** (the 1.21.4 vanilla string; the shorthand “Klebkolben” does not appear in this data), `piston` → **Kolben**.
- Other official vanilla strings reused as building blocks inside JDTE renderings (the JDTE items themselves are not officially localized): entities Wither **Wither**, Ender Dragon **Enderdrache**, Elder Guardian **Großwächter**; spawn eggs **Wither-Spawn-Ei**, **Enderdrachen-Spawn-Ei**; enchantments Fortune **Glück**, Looting **Plünderung**, Sharpness **Schärfe** (→ `Glücks-Upgrade`, `Plünderungs-Upgrade`, `Schärfe-Upgrade`); **Blitzableiter** (lightning rod → `Geladener Blitzableiter`); **Fackel** (torch → `Warmlichtfackel`); **Braustand** (brewing stand).

### Applied Energistics 2 — official German values (6 of 6 `ae2:*` materials)

- Source: `.i18n/official/de.json` (the official AE2 German strings already extracted for this task). Used verbatim, including spacing and hyphenation:
  - `ae2:calculation_processor` → **Kalkulationsprozessor**
  - `ae2:export_bus` → **ME-Exportbus**
  - `ae2:import_bus` → **ME-Importbus**
  - `ae2:pattern_provider` → **ME Schablonen-Provider**
  - `ae2:speed_card` → **Beschleunigungskarte**
  - `ae2:wireless_receiver` → **Drahtlosempfänger**
- Upstream AE2 German (`AppliedEnergistics/Applied-Energistics-2`, branch `main`, `src/main/resources/assets/ae2/lang/de_de.json`) was read for terminology only. It uses **Fertigung** for crafting and **Schablone** for pattern (e.g. `item.ae2.crafting_pattern` = “Fertigungsschablone”, `gui.ae2.CraftingStatus` = “Fertigungsstatus”). This informed the JDTE renderings `crafting_pattern` → **Fertigungsschablone** and `ae_crafting_read_upgrade` → **AE-Fertigungs-Lese-Upgrade**; those two are not official AE2 or JDTE item names.

### Mystical Agriculture — official repository German file (3 of 3 `mysticalagriculture:*` materials)

- Not present in the supplied `.i18n/official/de.json`; fetched from the official upstream repository `BlakeBr0/MysticalAgriculture`, branch `26.1`, `src/main/resources/assets/mysticalagriculture/lang/de_de.json` (`https://raw.githubusercontent.com/BlakeBr0/MysticalAgriculture/26.1/src/main/resources/assets/mysticalagriculture/lang/de_de.json`). Item strings used verbatim:
  - `mysticalagriculture:inferium_essence` → **Inferiumessenz**
  - `mysticalagriculture:prosperity_seed_base` → **Prosperiumsamenbasis**
  - `mysticalagriculture:prosperity_shard` → **Prosperiumsplitter**
- If the project accepts only values from the supplied `.i18n/official/` extracts, these three should be re-confirmed; they are official upstream strings, not inventions.

### Just Dire Things, Just Dyna Things and JDT Extras

- No official German language file was supplied for JDT, JDT Dyna Things or JDTE. **All 238 values in `names.json` are own renderings**, not official in-game strings. **The 42 `justdirethings:*` and the single `justdynathings:*` material names are also own renderings**, based on the official English JDT names and natural German Minecraft-mod terminology. No source citation is claimed for them.

## 2. Own-rendering conventions

### Tiers and upgrades

- **Tier adjectives:** 初级 → **Einfach-** (Einfacher/Einfache/Einfaches); 高级 → **Fortgeschritten-**; 扩展 → **Erweitert-**; 顶级 → **Ultimativ-**; 大型 → **Groß-** (Großer/Großes); 创造 → **Kreativ-**; 未精炼的 → **unraffiniert** (dative `unraffiniertem` after `mit`). In JDT material names 初级 (Simple/T1) → Einfacher and 高级 (T2) → Fortgeschrittener.
- **Stacked 扩展高级:** the Chinese source explicitly says 扩展高级 in `extended_time_accelerator`, `extended_clicker`, `extended_block_breaker`, `extended_block_placer`, `extended_block_swapper`, `extended_dropper`, `extended_sensor`, `extended_fluid_collector` and `extended_fluid_placer`; these are rendered literally as **Erweiterter fortgeschrittener …**. Extended names without 高级 in Chinese are simply **Erweiterter/Erweiterte/Erweitertes …** (e.g. `extended_bio_crusher`, `extended_generator`, `extended_infusion_machine`, `extended_time_freezer`, `extended_upgrade`).
- **升级 → Upgrade** (neuter). Card names are hyphenated compounds: `Kapazitäts-Upgrade`, `Übertaktungs-Upgrade`, `Untertaktungs-Upgrade`, `Flüssigkeits-Upgrade`, `Flüssigkeitsspeicher-Upgrade`, `Generator-Upgrade`, `Reichweiten-Upgrade`, `Filter-Upgrade`, `Kreativ-Upgrade`, `Glücks-Upgrade`, `Präzisions-Upgrade`, `AE-Beschleunigungs-Upgrade`, `AE-Fertigungs-Lese-Upgrade`, `AE-Ausgabe-Upgrade`, `AE-Extraktions-Upgrade`, `Entitäten-Beschleunigungs-Upgrade`, `Essenz-Umwandlungs-Upgrade`, `Samen-Umwandlungs-Upgrade`, `Plünderungs-Upgrade`, `Schärfe-Upgrade`, `Energie-Brau-Upgrade`, `Energie-Überlastungs-Upgrade`, `Gewitter-Upgrade`, `Parallel-Misch-Upgrade`. 顶级 cards take neuter **Ultimatives …-Upgrade**; 高级 cards **Fortgeschrittenes …-Upgrade**; `extended_upgrade` → **Erweitertes Upgrade**. `upgrade_storage` → **Upgrade-Speicher** (advanced: **Fortgeschrittener Upgrade-Speicher**).
- `mixing_upgrade` / `ultimate_mixing_parallel_upgrade` (混合并行) are reordered to natural German **Parallel-Misch-Upgrade** / **Ultimatives Parallel-Misch-Upgrade**. `fortune_upgrade` uses linking -s: **Glücks-Upgrade**.

### Fluids, goo, buckets and soil

- **流体 → Flüssigkeit** everywhere (Flüssigkeits- in compounds: `Flüssigkeitsstabilisator`, `Flüssigkeitsmischer`, `Flüssigkeitssammler`, `Flüssigkeitsplatzierer`, `Flüssigkeitssender`, `Flüssigkeitsempfänger`, `Flüssigkeitskanister`, `Flüssigkeitstank`, `Zeitflüssigkeit`, `Lebensflüssigkeit`).
- **燃液 → Brennstoff** and **燃料 → Brennstoff** (so `extended_fluid_generator` 扩展燃液发电器 → **Erweiterter Brennstoffgenerator**, `generatorfluidt1` → **Einfacher Brennstoffgenerator**; `fuel_canister` → **Brennstoffkanister**, `large_fuel_canister` → **Großer Brennstoffkanister**). 煤炭发电器 → **Kohlegenerator**. 煤炭 → **Kohle**; 烬质 → **Glut**.
- **凝胶 → Gel** everywhere. JDT's four official-English goo blocks are rendered **Primogel-Gel**, **Lohenknospe-Gel**, **Leerenschimmer-Gel**, **Schattenpuls-Gel**; the same stems are reused in JDTE's goo fluids. JDTE's own goo items: **Felsmark-Gel**, **Glutkelch-Gel**, **Sternanhänger-Gel**, **Dämmerflut-Gel**, **Lebensgel**, **Parasiten-Gel**, **Gelände-Gel**, **Leuchtgel**, **Wandelgel**, **Mustergel**, **Muster-Wiederherstellungsgel**.
- **凝胶流体 → [goo name]-Flüssigkeit** (e.g. `rockmarrow_goo_fluid_source` → **Felsmark-Gel-Flüssigkeit**, `glow_goo_fluid_source` → **Leuchtgel-Flüssigkeit**). **土壤 → …-Gel-Erde** (`rockmarrow_soil` → **Felsmark-Gel-Erde**). 刷 → **Pinsel** (`glow_goo_brush` → **Leuchtgel-Pinsel**, `goo_brush` 寄生凝胶刷 → **Parasiten-Gel-Pinsel**).
- **Buckets:** all fluid buckets use the natural German pattern **Eimer mit …** (nominative fluid name; `unraffiniertem` in the dative after `mit`), e.g. `life_fluid_bucket` → **Eimer mit Lebensflüssigkeit**, `flintvein_fuel_bucket` → **Eimer mit Flintader-Brennstoff**, `unrefined_scarlet_fuel_bucket` → **Eimer mit unraffiniertem Scharlachflammen-Brennstoff**, `primogel_goo_fluid_bucket` → **Eimer mit Primogel-Gel-Flüssigkeit**. `life_fluid_source` 生命流体 is **Lebensflüssigkeit**.

### Coined stems (proper-name-like material names)

- **JDTE gels:** rockmarrow → **Felsmark**; embercalyx → **Glutkelch**; starpendant → **Sternanhänger**; dusktide → **Dämmerflut**; life → **Lebens-**; parasitic → **Parasiten-**; terrain → **Gelände-**; glow → **Leucht-** (Leuchtgel); morph → **Wandel-** (Wandelgel); pattern → **Muster-** (Mustergel), pattern restore → **Muster-Wiederherstellungs-** (Muster-Wiederherstellungsgel); `sampled_stairs` 纹铸楼梯 → **Mustertreppe**.
- **JDT official-English stems:** Primogel → **Primogel** (kept); Blazebloom → **Lohenknospe**; VoidShimmer → **Leerenschimmer**; Shadowpulse → **Schattenpuls**; Blazegold → **Lohengold**; Ferricore → **Eisenkern**; Celestigem → **Himmelskristall**; Eclipse Alloy → **Eclipse-Legierung**; Blaze Ember → **Lohenglut**; Voidflame Coal → **Leerenflammen-Kohle**; Paxel kept as the modded loanword **Paxel**; Template → **Vorlage:**; JDT's `Upgrade: …` colon pattern is kept (**Upgrade: Leer**, **Upgrade: Sofortabbau**, **Upgrade: Rasenmäher**, **Upgrade: Erzabbau**, **Upgrade: Schmelzen**).
- **JDTE metals/ores:** rockvein iron → **Felsadereisen**; ashbloom gold → **Aschblütengold**; starprism → **Sternprisma**; tide-etched alloy → **Gezeitenätzlegierung**. 粗 for raw metals → **Roh-** prefix (`Roh-Felsadereisen`, `Roh-Aschblütengold`, `Roh-Sternprisma`, `Roh-Gezeitenätzlegierung`); 矿簇 → **-Cluster** only where Chinese has 矿簇 (`Roh-Felsadereisen-Cluster`, `Roh-Aschblütengold-Cluster`, `Roh-Sternprisma-Cluster`, `Roh-Gezeitenätzlegierungs-Cluster`). 锭 → **Barren** (`Felsadereisenbarren`, `Aschblütengoldbarren`, `Sternprisma-Barren`, `Gezeitenätzlegierungsbarren`); 块 → **Block/block** (`Felsadereisenblock`, `Aschblütengoldblock`, `Sternprisma-Block`, `Gezeitenätzlegierungsblock`).
- **JDTE coals, embers and fuels:** flintvein → **Flintader**; scarlet (绯焰) → **Scharlachflammen-**; starcrown → **Sternenkronen-**; dusk eclipse (晦蚀) → **Dämmerfinsternis-**. Coals/embers: **Flintader-Kohle**, **Scharlachflammen-Glut**, **Sternenkronen-Kohle**, **Dämmerfinsternis-Glut**; raw forms prefix **Roh-**; blocks append **-Kohleblock** / **-Glutblock**. Fuels are **[stem]-Brennstoff** (unrefined: **Unraffinierter [stem]-Brennstoff**). The raw coal/ember keys (`raw_flintvein_coal_cluster`, `raw_scarlet_ember_cluster`, `raw_starcrown_coal_cluster`, `raw_dusk_eclipse_ember_cluster`) have no 簇/Cluster in the Chinese source, so no “Cluster” was added even though the English reference says “Cluster”.

### Core vocabulary and devices

- **物品 → Item** (common loanword in the German Minecraft community): **Item-Sender**, **Item-Empfänger**, **Item-Sammler**. The Chinese names `basic/advanced/extended_item_sender` use 物品放置器, but the official English names (Sender) and their function disambiguate them from real placers (方块放置器/流体放置器 → **Blockplatzierer** / **Flüssigkeitsplatzierer**); the senders are therefore rendered **Item-Sender**, not “Platzierer”. 发送器 → **Sender** (`Flüssigkeitssender`); 接收器 → **Empfänger** (`Item-Empfänger`, `Flüssigkeitsempfänger`); 拾取器/收集器 → **Sammler**; 传输器 → **Transmitter**; 提取器 → **Extraktor** (Bio-Extraktor, Lebensextraktor, Mineralienextraktor); 破坏器 → **Brecher**; 粉碎机 → **Zerkleinerer** (Bio-Zerkleinerer); 发生器/发电机 → **Generator** (Gelgenerator, Kohlegenerator, Brennstoffgenerator); 激活器 → **Aktivator** (Kleber-Aktivator); 稳定器 → **Stabilisator**; 混合器 → **Mischer**; 灌注机 → **Infusionsmaschine**; 炼药机 → **Trankbrauer**; 繁育器 → **Lebenszuchtgerät**; 合成舱 → **Lebenssynthesekammer**; 培育机 → **Kristallinkubator**; 打包机 → **Fabrik-Verpacker**; 抑制器 → **Unterdrücker**; 屏蔽器 → **Reichweiten-Blocker**; 能量单元 → **Energiezelle**; 护符 → **Talisman**; 手记 → **Ingenieurhandbuch**.
- **升级/替换/触发词:** 替换器 → **Austauscher** (`blockswappert2` 高级替换器 → **Fortgeschrittener Austauscher**; `extended_block_swapper` → **Erweiterter fortgeschrittener Blockaustauscher**); 投掷器/投物器 (Dropper) → official vanilla **Spender**; 点击器 → **Klicker**; 传感器 → **Sensor**; 闪电/引雷针 → official **Blitzableiter** (`Geladener Blitzableiter`); 时间定格器 → **Zeitstopp-Gerät**; 传送枪 → **Portalwaffe**; 多功能时间工具 → **Zeit-Multitool**; 便携 → **tragbar/Taschen-** (`Tragbares Gelterminal`, `Taschengenerator`, `Großer Taschengenerator`); 凝胶网络控制器 → **Gel-Netzwerk-Controller**; 分身模块 → **Klonmodul**; 克隆培育舱 → **Klonzuchtkammer**; 意识核心 → **Bewusstseinskern**; 维生站/维生模块 → **Klon-Lebenserhaltungsstation** / **Klon-Lebenserhaltungsmodul**; 记忆芯片 → **Gedächtnischip**; 采集模块 → **Klon-Erntemodul**; 回收模块 → **Klon-Bergungsmodul**; 矿物清单 → **Mineralienübersicht**; 母岩 → **Muttergestein** (`Mineralien-Muttergestein`, `Bio-Muttergestein`); 方块取样器 → **Blockprobennehmer**; 折相方块 → **Phasenblock**; 潮幕水闸 → **Gezeitenschleuse**; 暖光火把 → **Warmlichtfackel**; 合成样板 → **Fertigungsschablone**; 时间流体催化剂 → **Zeitflüssigkeits-Katalysator**; 修复护符 → **Reparatur-Talisman**; 工厂包裹 → **Fabrikpaket**.
- **Fumo dolls:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` are treated as personal names taken from the official English reference (**Xingye**, **Yunyouwan**, **Maiqilin**); 玩偶 is rendered with the community loanword **Fumo** → **Xingye-Fumo**, **Yunyouwan-Fumo**, **Maiqilin-Fumo**. Note that the Chinese key `cainiaoyo_fumo` and its value 云游玩玩偶 point to Yunyouwan, matching the English name.
- **Solar panels:** 太阳能板 → **Solarpanel**; `concentrated` → **Konzentriertes**, `singularity` → **Singularitäts-**, `stellar fusion` → **Sternenfusions-**, `dimensional collapse` → **Dimensionskollaps-**, `creative` → **Kreativ-**, JDT Dyna **Eclipse-Legierungs-Solarpanel**. 聚能 is understood as concentrated energy.

### Orthography and style

- German nouns are capitalized. Adjectives are capitalized only when they are the first word of the item name; following adjectives are lowercase, following the official vanilla pattern “Verzauberter goldener Apfel”. Hence **Erweiterter fortgeschrittener Klicker**, **Fortgeschrittener Zeitbeschleuniger**, **Einfacher Zeitbeschleuniger**. In the `Eimer mit …` pattern the adjective after `mit` is lowercase (`unraffiniertem`).
- Hyphens are used to segment acronyms (AE-, ME- only where official), coined stems, and long compounds so they stay readable (**Eclipse-Legierungs-Schraubenschlüssel**, **Klon-Lebenserhaltungsstation**, **Zeitflüssigkeits-Katalysator**, **Roh-Gezeitenätzlegierungs-Cluster**). Official values keep their original spacing exactly (`ME Schablonen-Provider` has a space; `ME-Exportbus` and `ME-Importbus` do not).
- Acronyms are untouched: only **AE** appears in `names.json`; AE2/ME occur only in official material strings. No English tier digits (T1/T2) were introduced; 扩展高级 is expressed with words, not a numeral.
- For German prose using this base: neutral or informal **du**-form consistently (lowercase `du`, `dein`); keep **FE, mB, FE/t, TPS, AE, AE2, ME, JDT, JDTE, JEI, EMI, GUI** unchanged; compound nouns as in this glossary, with hyphenation for long forms. Terms such as “Gel”, “Flüssigkeit” and “Brennstoff” are used consistently as nouns in running text too.

## 3. Official name not verified — human review

### 3.1 `materials.json`: 43 of 118 entries have no official German name

Verified official: 66 vanilla + 6 AE2 + 3 Mystical Agriculture = 75. The remaining 43 entries below are own renderings. Listed in full:

- `justdirethings:blazegold_ingot` → **Lohengoldbarren**
- `justdirethings:blockbreakert2` → **Fortgeschrittener Blockbrecher**
- `justdirethings:blockplacert2` → **Fortgeschrittener Blockplatzierer**
- `justdirethings:blockswappert2` → **Fortgeschrittener Austauscher**
- `justdirethings:celestigem` → **Himmelskristall**
- `justdirethings:celestigem_block` → **Himmelskristallblock**
- `justdirethings:clickert2` → **Fortgeschrittener Klicker**
- `justdirethings:coal_t2` → **Lohenglut**
- `justdirethings:coal_t3` → **Leerenflammen-Kohle**
- `justdirethings:droppert2` → **Fortgeschrittener Spender**
- `justdirethings:eclipsealloy_ingot` → **Eclipse-Legierungsbarren**
- `justdirethings:eclipsealloy_paxel` → **Eclipse-Legierungs-Paxel**
- `justdirethings:energytransmitter` → **Energie-Transmitter**
- `justdirethings:experienceholder` → **Erfahrungsspeicher**
- `justdirethings:ferricore_ingot` → **Eisenkernbarren**
- `justdirethings:fluid_canister` → **Flüssigkeitskanister**
- `justdirethings:fluidcollectort2` → **Fortgeschrittener Flüssigkeitssammler**
- `justdirethings:fluidplacert2` → **Fortgeschrittener Flüssigkeitsplatzierer**
- `justdirethings:fuel_canister` → **Brennstoffkanister**
- `justdirethings:generatorfluidt1` → **Einfacher Brennstoffgenerator**
- `justdirethings:generatort1` → **Einfacher Kohlegenerator**
- `justdirethings:gooblock_tier1` → **Primogel-Gel**
- `justdirethings:gooblock_tier2` → **Lohenknospe-Gel**
- `justdirethings:gooblock_tier3` → **Leerenschimmer-Gel**
- `justdirethings:gooblock_tier4` → **Schattenpuls-Gel**
- `justdirethings:itemcollector` → **Item-Sammler**
- `justdirethings:machinesettingscopier` → **Maschinen-Einstellungs-Kopierer**
- `justdirethings:pocket_generator` → **Taschengenerator**
- `justdirethings:polymorphic_catalyst` → **Polymorpher Katalysator**
- `justdirethings:portalgun_v2` → **Fortgeschrittene Portalwaffe**
- `justdirethings:potion_canister` → **Trankkanister**
- `justdirethings:sensort2` → **Fortgeschrittener Sensor**
- `justdirethings:template_celestigem` → **Vorlage: Himmelskristall**
- `justdirethings:template_eclipsealloy` → **Vorlage: Eclipse-Legierung**
- `justdirethings:time_crystal` → **Zeitkristall**
- `justdirethings:time_crystal_block` → **Zeitkristallblock**
- `justdirethings:time_wand` → **Zeitstab**
- `justdirethings:upgrade_blank` → **Upgrade: Leer**
- `justdirethings:upgrade_instabreak` → **Upgrade: Sofortabbau**
- `justdirethings:upgrade_lawnmower` → **Upgrade: Rasenmäher**
- `justdirethings:upgrade_oreminer` → **Upgrade: Erzabbau**
- `justdirethings:upgrade_smelter` → **Upgrade: Schmelzen**
- `justdynathings:eclipse_alloy_solar_panel` → **Eclipse-Legierungs-Solarpanel**

Highest-risk items in this group: the invented JDT metal/ember/goo names (`Ferricore` → Eisenkern, `Celestigem` → Himmelskristall, `Blazegold` → Lohengold, `Eclipse Alloy` → Eclipse-Legierung, `Blaze Ember` → Lohenglut, `Voidflame Coal` → Leerenflammen-Kohle, the four gooblock names); the kept loanword **Paxel**; and the five JDT `Upgrade: …` strings (`Upgrade: Leer`, `Upgrade: Sofortabbau`, `Upgrade: Erzabbau`, `Upgrade: Schmelzen`, `Upgrade: Rasenmäher`).

### 3.2 `names.json`: all 238 of 238 entries have no official German name

No official JDTE German localization was supplied (or is claimed to exist); every value is a proposal. The complete review register follows, in source order.


**Upgrade cards and upgrade storage** (32)

- `capacity_upgrade` → **Kapazitäts-Upgrade**
- `ultimate_capacity_upgrade` → **Ultimatives Kapazitäts-Upgrade**
- `overclock_upgrade` → **Übertaktungs-Upgrade**
- `ultimate_overclock_upgrade` → **Ultimatives Übertaktungs-Upgrade**
- `underclock_upgrade` → **Untertaktungs-Upgrade**
- `fluid_upgrade` → **Flüssigkeits-Upgrade**
- `fluid_storage_upgrade` → **Flüssigkeitsspeicher-Upgrade**
- `generator_upgrade` → **Generator-Upgrade**
- `range_upgrade` → **Reichweiten-Upgrade**
- `filter_upgrade` → **Filter-Upgrade**
- `creative_upgrade` → **Kreativ-Upgrade**
- `fortune_upgrade` → **Glücks-Upgrade**
- `precision_upgrade` → **Präzisions-Upgrade**
- `ae_acceleration_upgrade` → **AE-Beschleunigungs-Upgrade**
- `ae_crafting_read_upgrade` → **AE-Fertigungs-Lese-Upgrade**
- `ae_output_upgrade` → **AE-Ausgabe-Upgrade**
- `advanced_ae_output_upgrade` → **Fortgeschrittenes AE-Ausgabe-Upgrade**
- `ae_extraction_upgrade` → **AE-Extraktions-Upgrade**
- `entity_acceleration_upgrade` → **Entitäten-Beschleunigungs-Upgrade**
- `essence_conversion_upgrade` → **Essenz-Umwandlungs-Upgrade**
- `seed_conversion_upgrade` → **Samen-Umwandlungs-Upgrade**
- `looting_upgrade` → **Plünderungs-Upgrade**
- `sharpness_upgrade` → **Schärfe-Upgrade**
- `energy_brewing_upgrade` → **Energie-Brau-Upgrade**
- `energy_overload_upgrade` → **Energie-Überlastungs-Upgrade**
- `upgrade_storage` → **Upgrade-Speicher**
- `advanced_upgrade_storage` → **Fortgeschrittener Upgrade-Speicher**
- `thunderstorm_upgrade` → **Gewitter-Upgrade**
- `mixing_upgrade` → **Parallel-Misch-Upgrade**
- `ultimate_mixing_parallel_upgrade` → **Ultimatives Parallel-Misch-Upgrade**
- `advanced_essence_conversion_upgrade` → **Fortgeschrittenes Essenz-Umwandlungs-Upgrade**
- `ultimate_essence_conversion_upgrade` → **Ultimatives Essenz-Umwandlungs-Upgrade**

**Time devices, solar panels** (12)

- `basic_time_accelerator` → **Einfacher Zeitbeschleuniger**
- `advanced_time_accelerator` → **Fortgeschrittener Zeitbeschleuniger**
- `extended_time_accelerator` → **Erweiterter fortgeschrittener Zeitbeschleuniger**
- `advanced_entity_accelerator` → **Fortgeschrittener Entitätenbeschleuniger**
- `extended_entity_accelerator` → **Erweiterter Entitätenbeschleuniger**
- `time_freezer` → **Zeitstopp-Gerät**
- `extended_time_freezer` → **Erweitertes Zeitstopp-Gerät**
- `concentrated_solar_panel` → **Konzentriertes Solarpanel**
- `singularity_solar_panel` → **Singularitäts-Solarpanel**
- `stellar_fusion_solar_panel` → **Sternenfusions-Solarpanel**
- `dimensional_collapse_solar_panel` → **Dimensionskollaps-Solarpanel**
- `creative_solar_panel` → **Kreativ-Solarpanel**

**Machines and devices** (29)

- `advanced_bio_crusher` → **Fortgeschrittener Bio-Zerkleinerer**
- `extended_bio_crusher` → **Erweiterter Bio-Zerkleinerer**
- `advanced_bio_extractor` → **Fortgeschrittener Bio-Extraktor**
- `extended_bio_extractor` → **Erweiterter Bio-Extraktor**
- `advanced_gel_generator` → **Fortgeschrittener Gelgenerator**
- `extended_gel_generator` → **Erweiterter Gelgenerator**
- `basic_glue_activator` → **Einfacher Kleber-Aktivator**
- `advanced_glue_activator` → **Fortgeschrittener Kleber-Aktivator**
- `extended_glue_activator` → **Erweiterter Kleber-Aktivator**
- `basic_fluid_stabilizer` → **Einfacher Flüssigkeitsstabilisator**
- `advanced_fluid_stabilizer` → **Fortgeschrittener Flüssigkeitsstabilisator**
- `extended_fluid_stabilizer` → **Erweiterter Flüssigkeitsstabilisator**
- `advanced_fluid_mixer` → **Fortgeschrittener Flüssigkeitsmischer**
- `extended_fluid_mixer` → **Erweiterter Flüssigkeitsmischer**
- `advanced_infusion_machine` → **Fortgeschrittene Infusionsmaschine**
- `extended_infusion_machine` → **Erweiterte Infusionsmaschine**
- `advanced_potion_brewer` → **Fortgeschrittener Trankbrauer**
- `loot_fabricator` → **Beutefabrikator**
- `advanced_life_extractor` → **Fortgeschrittener Lebensextraktor**
- `extended_life_extractor` → **Erweiterter Lebensextraktor**
- `life_breeder` → **Lebenszuchtgerät**
- `life_synthesis_vat` → **Lebenssynthesekammer**
- `greenhouse` → **Gewächshaus**
- `large_greenhouse` → **Großes Gewächshaus**
- `mineral_extractor` → **Mineralienextraktor**
- `large_mineral_extractor` → **Großer Mineralienextraktor**
- `bio_factory` → **Biofabrik**
- `crystal_incubator` → **Kristallinkubator**
- `charged_lightning_rod` → **Geladener Blitzableiter**

**Extended machines and Extended Upgrade** (12)

- `extended_clicker` → **Erweiterter fortgeschrittener Klicker**
- `extended_generator` → **Erweiterter Kohlegenerator**
- `extended_experience_holder` → **Erweiterter Erfahrungsspeicher**
- `extended_fluid_generator` → **Erweiterter Brennstoffgenerator**
- `extended_block_breaker` → **Erweiterter fortgeschrittener Blockbrecher**
- `extended_block_placer` → **Erweiterter fortgeschrittener Blockplatzierer**
- `extended_block_swapper` → **Erweiterter fortgeschrittener Blockaustauscher**
- `extended_dropper` → **Erweiterter fortgeschrittener Spender**
- `extended_sensor` → **Erweiterter fortgeschrittener Sensor**
- `extended_fluid_collector` → **Erweiterter fortgeschrittener Flüssigkeitssammler**
- `extended_fluid_placer` → **Erweiterter fortgeschrittener Flüssigkeitsplatzierer**
- `extended_upgrade` → **Erweitertes Upgrade**

**Logistics, devices and tools** (20)

- `basic_item_sender` → **Einfacher Item-Sender**
- `advanced_item_sender` → **Fortgeschrittener Item-Sender**
- `extended_item_sender` → **Erweiterter Item-Sender**
- `basic_item_receiver` → **Einfacher Item-Empfänger**
- `advanced_item_receiver` → **Fortgeschrittener Item-Empfänger**
- `extended_item_receiver` → **Erweiterter Item-Empfänger**
- `basic_fluid_sender` → **Einfacher Flüssigkeitssender**
- `advanced_fluid_sender` → **Fortgeschrittener Flüssigkeitssender**
- `extended_fluid_sender` → **Erweiterter Flüssigkeitssender**
- `basic_fluid_receiver` → **Einfacher Flüssigkeitsempfänger**
- `advanced_fluid_receiver` → **Fortgeschrittener Flüssigkeitsempfänger**
- `extended_fluid_receiver` → **Erweiterter Flüssigkeitsempfänger**
- `advanced_item_collector` → **Fortgeschrittener Item-Sammler**
- `advanced_energy_transmitter` → **Fortgeschrittener Energie-Transmitter**
- `factory_packer` → **Fabrik-Verpacker**
- `entity_suppressor` → **Entitäten-Unterdrücker**
- `range_blocker` → **Reichweiten-Blocker**
- `creative_energy_cell` → **Kreativ-Energiezelle**
- `eclipsealloy_wrench` → **Eclipse-Legierungs-Schraubenschlüssel**
- `advanced_machine_settings_copier` → **Fortgeschrittener Maschinen-Einstellungs-Kopierer**

**Tools, items, boss drops and decorative items** (23)

- `ultimate_time_wand` → **Ultimativer Zeitstab**
- `time_multitool` → **Zeit-Multitool**
- `ultimate_portal_gun` → **Ultimative Portalwaffe**
- `big_fluid_tank` → **Großer Flüssigkeitstank**
- `large_fuel_canister` → **Großer Brennstoffkanister**
- `large_pocket_generator` → **Großer Taschengenerator**
- `large_potion_canister` → **Großer Trankkanister**
- `mineral_survey` → **Mineralienübersicht**
- `crafting_pattern` → **Fertigungsschablone**
- `time_fluid_catalyst` → **Zeitflüssigkeits-Katalysator**
- `life_apple` → **Lebensapfel**
- `life_fluid_bucket` → **Eimer mit Lebensflüssigkeit**
- `wither_essence` → **Wither-Essenz**
- `ender_dragon_essence` → **Enderdrachen-Essenz**
- `elder_guardian_essence` → **Großwächter-Essenz**
- `wither_spawn_egg` → **Wither-Spawn-Ei**
- `ender_dragon_spawn_egg` → **Enderdrachen-Spawn-Ei**
- `repair_talisman` → **Reparatur-Talisman**
- `factory_package` → **Fabrikpaket**
- `xingye_fumo` → **Xingye-Fumo**
- `cainiaoyo_fumo` → **Yunyouwan-Fumo**
- `maiqilin_fumo` → **Maiqilin-Fumo**
- `engineering_journal` → **Gel-Ingenieurhandbuch**

**JDTE goo items** (4)

- `rockmarrow_goo` → **Felsmark-Gel**
- `embercalyx_goo` → **Glutkelch-Gel**
- `starpendant_goo` → **Sternanhänger-Gel**
- `dusktide_goo` → **Dämmerflut-Gel**

**Mother rocks, metals, raw clusters and soils** (21)

- `mineral_mother_rock` → **Mineralien-Muttergestein**
- `raw_rockvein_iron_cluster` → **Roh-Felsadereisen-Cluster**
- `raw_rockvein_iron` → **Roh-Felsadereisen**
- `rockvein_iron_ingot` → **Felsadereisenbarren**
- `rockvein_iron_block` → **Felsadereisenblock**
- `raw_ashbloom_gold_cluster` → **Roh-Aschblütengold-Cluster**
- `raw_ashbloom_gold` → **Roh-Aschblütengold**
- `ashbloom_gold_ingot` → **Aschblütengoldbarren**
- `ashbloom_gold_block` → **Aschblütengoldblock**
- `raw_starprism_cluster` → **Roh-Sternprisma-Cluster**
- `raw_starprism` → **Roh-Sternprisma**
- `starprism_ingot` → **Sternprisma-Barren**
- `starprism_block` → **Sternprisma-Block**
- `raw_tide_etched_alloy_cluster` → **Roh-Gezeitenätzlegierungs-Cluster**
- `raw_tide_etched_alloy` → **Roh-Gezeitenätzlegierung**
- `tide_etched_alloy_ingot` → **Gezeitenätzlegierungsbarren**
- `tide_etched_alloy_block` → **Gezeitenätzlegierungsblock**
- `rockmarrow_soil` → **Felsmark-Gel-Erde**
- `embercalyx_soil` → **Glutkelch-Gel-Erde**
- `starpendant_soil` → **Sternanhänger-Gel-Erde**
- `dusktide_soil` → **Dämmerflut-Gel-Erde**

**Coals, embers and fuel buckets** (20)

- `flintvein_coal` → **Flintader-Kohle**
- `raw_flintvein_coal_cluster` → **Roh-Flintader-Kohle**
- `flintvein_coal_block` → **Flintader-Kohleblock**
- `scarlet_ember` → **Scharlachflammen-Glut**
- `raw_scarlet_ember_cluster` → **Roh-Scharlachflammen-Glut**
- `scarlet_ember_block` → **Scharlachflammen-Glutblock**
- `starcrown_coal` → **Sternenkronen-Kohle**
- `raw_starcrown_coal_cluster` → **Roh-Sternenkronen-Kohle**
- `starcrown_coal_block` → **Sternenkronen-Kohleblock**
- `dusk_eclipse_ember` → **Dämmerfinsternis-Glut**
- `raw_dusk_eclipse_ember_cluster` → **Roh-Dämmerfinsternis-Glut**
- `dusk_eclipse_ember_block` → **Dämmerfinsternis-Glutblock**
- `dusk_eclipse_fuel_bucket` → **Eimer mit Dämmerfinsternis-Brennstoff**
- `flintvein_fuel_bucket` → **Eimer mit Flintader-Brennstoff**
- `scarlet_fuel_bucket` → **Eimer mit Scharlachflammen-Brennstoff**
- `starcrown_fuel_bucket` → **Eimer mit Sternenkronen-Brennstoff**
- `unrefined_dusk_eclipse_fuel_bucket` → **Eimer mit unraffiniertem Dämmerfinsternis-Brennstoff**
- `unrefined_flintvein_fuel_bucket` → **Eimer mit unraffiniertem Flintader-Brennstoff**
- `unrefined_scarlet_fuel_bucket` → **Eimer mit unraffiniertem Scharlachflammen-Brennstoff**
- `unrefined_starcrown_fuel_bucket` → **Eimer mit unraffiniertem Sternenkronen-Brennstoff**

**Mother rock, goo and special blocks** (13)

- `bio_mother_rock` → **Bio-Muttergestein**
- `life_goo` → **Lebensgel**
- `block_sampler` → **Blockprobennehmer**
- `pattern_goo` → **Mustergel**
- `pattern_restore_goo` → **Muster-Wiederherstellungsgel**
- `sampled_stairs` → **Mustertreppe**
- `morph_goo` → **Wandelgel**
- `phase_block` → **Phasenblock**
- `tide_gate` → **Gezeitenschleuse**
- `terrain_goo` → **Gelände-Gel**
- `glow_goo` → **Leuchtgel**
- `glow_goo_brush` → **Leuchtgel-Pinsel**
- `warm_light_torch` → **Warmlichtfackel**

**Goo fluid buckets, brushes and network items** (19)

- `blazebloom_goo_fluid_bucket` → **Eimer mit Lohenknospe-Gel-Flüssigkeit**
- `dusktide_goo_fluid_bucket` → **Eimer mit Dämmerflut-Gel-Flüssigkeit**
- `embercalyx_goo_fluid_bucket` → **Eimer mit Glutkelch-Gel-Flüssigkeit**
- `glow_goo_fluid_bucket` → **Eimer mit Leuchtgel-Flüssigkeit**
- `life_goo_fluid_bucket` → **Eimer mit Lebensgel-Flüssigkeit**
- `morph_goo_fluid_bucket` → **Eimer mit Wandelgel-Flüssigkeit**
- `parasitic_goo_fluid_bucket` → **Eimer mit Parasiten-Gel-Flüssigkeit**
- `pattern_goo_fluid_bucket` → **Eimer mit Mustergel-Flüssigkeit**
- `pattern_restore_goo_fluid_bucket` → **Eimer mit Muster-Wiederherstellungsgel-Flüssigkeit**
- `primogel_goo_fluid_bucket` → **Eimer mit Primogel-Gel-Flüssigkeit**
- `rockmarrow_goo_fluid_bucket` → **Eimer mit Felsmark-Gel-Flüssigkeit**
- `shadowpulse_goo_fluid_bucket` → **Eimer mit Schattenpuls-Gel-Flüssigkeit**
- `starpendant_goo_fluid_bucket` → **Eimer mit Sternanhänger-Gel-Flüssigkeit**
- `terrain_goo_fluid_bucket` → **Eimer mit Gelände-Gel-Flüssigkeit**
- `voidshimmer_goo_fluid_bucket` → **Eimer mit Leerenschimmer-Gel-Flüssigkeit**
- `parasitic_goo` → **Parasiten-Gel**
- `goo_brush` → **Parasiten-Gel-Pinsel**
- `goo_controller` → **Gel-Netzwerk-Controller**
- `goo_terminal` → **Tragbares Gelterminal**

**Clone modules and cores** (9)

- `player_clone_module` → **Klonmodul**
- `clone_chamber` → **Klonzuchtkammer**
- `consciousness_core` → **Bewusstseinskern**
- `advanced_consciousness_core` → **Fortgeschrittener Bewusstseinskern**
- `clone_life_support` → **Klon-Lebenserhaltungsstation**
- `memory_chip` → **Gedächtnischip**
- `life_support_module` → **Klon-Lebenserhaltungsmodul**
- `harvest_module` → **Klon-Erntemodul**
- `recovery_module` → **Klon-Bergungsmodul**

**Fluids, goo fluids and fuels** (24)

- `life_fluid_source` → **Lebensflüssigkeit**
- `rockmarrow_goo_fluid_source` → **Felsmark-Gel-Flüssigkeit**
- `embercalyx_goo_fluid_source` → **Glutkelch-Gel-Flüssigkeit**
- `starpendant_goo_fluid_source` → **Sternanhänger-Gel-Flüssigkeit**
- `dusktide_goo_fluid_source` → **Dämmerflut-Gel-Flüssigkeit**
- `primogel_goo_fluid_source` → **Primogel-Gel-Flüssigkeit**
- `blazebloom_goo_fluid_source` → **Lohenknospe-Gel-Flüssigkeit**
- `voidshimmer_goo_fluid_source` → **Leerenschimmer-Gel-Flüssigkeit**
- `shadowpulse_goo_fluid_source` → **Schattenpuls-Gel-Flüssigkeit**
- `life_goo_fluid_source` → **Lebensgel-Flüssigkeit**
- `parasitic_goo_fluid_source` → **Parasiten-Gel-Flüssigkeit**
- `terrain_goo_fluid_source` → **Gelände-Gel-Flüssigkeit**
- `pattern_goo_fluid_source` → **Mustergel-Flüssigkeit**
- `pattern_restore_goo_fluid_source` → **Muster-Wiederherstellungsgel-Flüssigkeit**
- `glow_goo_fluid_source` → **Leuchtgel-Flüssigkeit**
- `morph_goo_fluid_source` → **Wandelgel-Flüssigkeit**
- `unrefined_flintvein_fuel_source` → **Unraffinierter Flintader-Brennstoff**
- `flintvein_fuel_source` → **Flintader-Brennstoff**
- `unrefined_scarlet_fuel_source` → **Unraffinierter Scharlachflammen-Brennstoff**
- `scarlet_fuel_source` → **Scharlachflammen-Brennstoff**
- `unrefined_starcrown_fuel_source` → **Unraffinierter Sternenkronen-Brennstoff**
- `starcrown_fuel_source` → **Sternenkronen-Brennstoff**
- `unrefined_dusk_eclipse_fuel_source` → **Unraffinierter Dämmerfinsternis-Brennstoff**
- `dusk_eclipse_fuel_source` → **Dämmerfinsternis-Brennstoff**

### 3.3 Top uncertainties for a native-speaker / terminology review

1. **Fumo personal names:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` → Xingye-Fumo, Yunyouwan-Fumo, Maiqilin-Fumo. The Chinese key `cainiaoyo_fumo` does not match its value 云游玩玩偶; the English name Yunyouwan was followed. Whether to keep “Fumo” or use “Puppe/Plüschpuppe” is a project style decision.
2. **Coined material stems and their whole families:** Felsmark, Glutkelch, Sternanhänger, Dämmerflut (goo, soil, fluid); Aschblütengold, Sternprisma, Felsadereisen, Gezeitenätzlegierung (raw/cluster/ingot/block); Flintader, Scharlachflammen, Sternenkronen, Dämmerfinsternis (coal/ember/fuel). These are invented German fantasy names; spelling, linking elements and hyphenation (e.g. `Roh-Gezeitenätzlegierungs-Cluster`, `Sternprisma-Barren`, `Sternenkronen-Kohle`) deserve review.
3. **JDT names without official German:** Lohengold, Eisenkern, Himmelskristall, Eclipse-Legierung, Lohenglut, Leerenflammen-Kohle, Lohenknospe, Leerenschimmer, Schattenpuls, and `Vorlage: …`/`Upgrade: …` strings. They are plausible but not official.
4. **New machine/device coinages:** Zeitstopp-Gerät, Beutefabrikator, Trankbrauer, Lebenszuchtgerät, Lebenssynthesekammer, Kleber-Aktivator, Reichweiten-Blocker, Fabrik-Verpacker, Fabrikpaket, Zeit-Multitool, Portalwaffe, Mineralienübersicht, Phasenblock, Gezeitenschleuse, Warmlichtfackel, Blockprobennehmer, Mustergel, Muster-Wiederherstellungsgel, Mustertreppe, Wandelgel, Gelände-Gel, Parasiten-Gel, Leuchtgel, Lebensgel, Gel-Netzwerk-Controller, Tragbares Gelterminal, Klonzuchtkammer, Gedächtnischip, Klon-Bergungsmodul, Klon-Lebenserhaltungsstation/-modul, Klon-Erntemodul.
5. **Upgrade-card coinages:** Energie-Brau-Upgrade (brewing), AE-Fertigungs-Lese-Upgrade (crafting read), Entitäten-Beschleunigungs-Upgrade, Parallel-Misch-Upgrade, Energie-Überlastungs-Upgrade, Glücks-Upgrade. `Fertigung` follows official AE2 German; a JDTE-only glossary might prefer Herstellung.
6. **Deliberate convention choices:** 流体 → Flüssigkeit rather than the loanword Fluid; 凝胶 → Gel rather than Schleim/Glibber; 燃液 and 燃料 both → Brennstoff (context distinguishes fluid fuel from canisters); buckets use “Eimer mit …” rather than fused compounds; 物品 → Item as a loanword; stacked “Erweiterter fortgeschrittener …” for 扩展高级. Any of these can be changed globally if the project prefers another convention, but should then be changed consistently across all names.
7. **Vanilla version:** the 66 vanilla strings are those of Java Edition 1.21.4 `de_de` (e.g. Klebriger Kolben, Leuchtsteinstaub, Leuchtintenbeutel, Rotes Glas, Getöntes Glas, Redstone-Staub). If the documentation targets a different Minecraft version, re-check them against that version’s language file. The three Mystical Agriculture strings come from upstream branch 26.1 and may differ in other versions.

---

## de-ui

# de ui — human-review notes

Unit `ui`; output `.i18n/out/de/ui.json`. Self-check `node tools/i18n/checks.mjs de ui` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Counted fragments were chosen to stay grammatical after any number: `档` → **Level** (1 Level, 4 Level), `项` / `{n} 项` → **Treffer** (invariant singular/plural), `步` → **Schritte**, `个物品` → **Items**, `种流体` → **Flüssigkeiten**, `个相关条目` → **zugehörige Einträge**. Confirm the tone is acceptable for the site UI.
- `查看` → **"Anleitung für "** and `使用说明` → **" ansehen"** intentionally have edge spaces to fit the generator's fixed order `查看 + title + 使用说明` → “↑ Anleitung für [Titel] ansehen”. These are the only two values with leading/trailing whitespace; no raw HTML was added.
- Standalone `凝胶工程` is rendered **Gel-Ingenieurwesen**, aligned with the existing **Gel-Ingenieurhandbuch** and **Gel-Ingenieurruinen**. Confirm this coined term.
- `装饰玩偶` is rendered **Dekorative Fumos** as a short label/fallback summary. If it is displayed as a full item summary instead of a label, a full sentence may be preferable.
- `中文文档` is localized as **Dokumentation** in the German page title/meta; the long meta description is a full German sentence. `1.000 mB` uses German thousands punctuation and passed the number check.

---

## es-config-01

# es config-01 — review notes

- Output: `.i18n/out/es/config-01.json`. Self-check: `node tools/i18n/checks.mjs es config-01` → PASS, 0 errors, 0 warnings.

## Item for human confirmation

- **`common/timeAccelerator.ultimateTimeWandBaseCostMultiplier.desc`** is English-only in the source: “Ultimate Time Wand base multiplier cost multiplier”. It is rendered as “Multiplicador de coste del multiplicador base del Bastón temporal supremo”. Confirm the intended UI wording, since the English comment is terse and could also be read as a cost multiplier applied to a base multiplier. The other English-only Ultimate Time Wand comments are unambiguous and were translated directly (mB, FE, ticks and fractional-cost settlement).

## Consistency choices (no action requested unless terminology changes)

- `overclock` / `underclock` remain gaming loanwords, matching the existing Spanish docs and `es-terms.md`.
- The three extended-tier Ultimate Time Wand names use the glossary item `Bastón temporal supremo`; `Mejora de overclock`, `Mejora creativa`, `Mejora de aceleración AE` and `Mejora de elaboración energética` use their exact glossary forms.
- Spanish decimal comma is used in prose (`0,2`, `1,0`) while the numeric values and units remain unchanged.

---

## es-config-02

# es config-02 — review notes

- Output: `.i18n/out/es/config-02.json`. Self-check: `node tools/i18n/checks.mjs es config-02` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **`common/entitySuppressor.removeExistingEntities.desc`** is English-only in the source: “Periodically remove matching existing entities while Block Entities mode is active”. It is translated literally as “Elimina periódicamente las entidades existentes que coincidan mientras el modo de entidades de bloque esté activo”. This conflicts with the existing Spanish `logistics/entity-suppressor` page, which says `removeExistingEntities` acts in the “Impedir entidades” mode. Confirm the intended mode in the source; the translation follows the assigned config source.
- **`common/factoryPacker.maxUncompressedBytes.name`**: Chinese source says `包裹最大加载字节数`; rendered as `Bytes máximos del paquete al cargarse`. The key name suggests an uncompressed-size limit. Confirm whether the UI label should instead say `sin comprimir`; no desc was supplied.
- **`protectTamed`** is rendered `Proteger entidades domadas`, matching the existing `Supresor de entidades` docs. The existing `Bloqueador de alcance` page uses `domesticadas` for the same idea. Consider unifying the two page translations if a single term is preferred.

## Source-driven details retained

- `bioCrusherOutputSlotsPerCapacityUpgradeMultiplier.desc` keeps all Chinese figures: base 9 slots, default multiplier 2, and `+18` slots per upgrade. The English auxiliary omitted the `+18`.
- `blocksPerTick.desc` uses the word `cuatro` for the source word “four”; `maxAxis` and `maxVolume` keep `65` and `65536`; the server range keeps `1` to `60`.
- Item sender names use the glossary forms `Colocador de objetos avanzado/ampliado`; fluid senders use `Emisor de fluidos avanzado/ampliado`.

---

## es-config-03

# es config-03 — review notes

- Output: `.i18n/out/es/config-03.json`. Self-check: `node tools/i18n/checks.mjs es config-03` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **Item sender wording in `common/senderReceiver`**: the source labels are `物品发送器` (item sender), but the authoritative glossary and existing Spanish item pages render that family as `Colocador de objetos` (`Colocador de objetos avanzado`, `Colocador de objetos ampliado`). Those exact forms are used here. Fluid devices use `Emisor de fluidos avanzado/ampliado` and `Receptor de fluidos`. This follows the glossary but is worth a UI terminology check because `es-terms.md` already flags the `Colocador` versus `Emisor` choice.
- **`protectTamed`** is rendered `Proteger entidades domadas`, matching the existing `Supresor de entidades` docs; the existing `Bloqueador de alcance` page uses `domesticadas`. Consider unifying if desired.

## Source-driven details retained

- `repairTalisman.energyPerDurability.desc` keeps the source digit in `por cada 1 punto de durabilidad reparado` (Chinese `每修复 1 点耐久`), even though ordinary Spanish prose could omit it.
- `lifeExtractor.fluidPerHealth.desc` keeps `0,1` and the final `5`-times multiplier; `highHealthLossPercent.desc` keeps both `100` thresholds and default `10`.
- `crystalIncubator.regularGrowthAcceleratorsAt8x` keeps `8x`, `randomTick`, and `10 ticks`; the greenhouse tier percentage keeps `nivel 1`.
- The local singleplayer tooltips keep the `1` to `60` second range and explicitly state that they never modify dedicated or remote multiplayer servers.

---

## es-meta

# es meta — notes

- Outputs: `.i18n/out/es/releases.json` (31 version keys) and `.i18n/out/es/summaries.json` (22 entry keys).
- Self-check: `node tools/i18n/checks.mjs es releases summaries` → PASS releases, PASS summaries, 0 errors, 0 warnings.
- **Missing declared inputs:** `.i18n/units/zh/meta.json` and `.i18n/units/en/meta.json` do not exist in the repository, and `.i18n/units.json` defines no `meta` unit. The `meta` assignment is materialised as the separate `releases` and `summaries` units; both were translated from their Chinese sources with the English files used only as auxiliary references.
- The Chinese release notes are substantially fuller than the English auxiliary, so every feature, fix and number in the Chinese entries was preserved rather than following the abridged English wording (for example: three dimensions, twelve template slots, three redrawn structures, 14 item textures and three decorative dolls).
- Multipliers in the summary overrides are written with `×` and all numeric values from the Chinese source are retained (`16×`, `32×`, `64×`, `128×`, `8` slots, `1024×`, `20` slots, `64` cards, `36` slots and `4` ingots).

---

## es-pages-01

# es pages-01 — review notes

Output: `.i18n/out/es/pages-01.json` (12 pages). Self-check: `node tools/i18n/checks.mjs es pages-01` → PASS, 0 errors, 0 warnings.

## Non-glossary terms and choices for human confirmation

- **矿化凝胶** → `gel mineralizado` (generic category in link text; individual tier names follow the glossary).
- **原初煤炭** / **原始煤炭** → `carbón primigenio` (same JDT coal tier; the same rendering is reused in pages-02 and pages-03). The block is `Bloque de carbón primigenio`.
- **蚀空烬质** → `Ascua de Eclipse`; derived block `Bloque de ascua de Eclipse`. The non-glossary fuel blocks were composed from the glossary material names: `Bloque de ascua de blaze`, `Bloque de carbón de llama del vacío`, `Bloque de ascua escarlata`, `Bloque de carbón de corona estelar`, `Bloque de ascua de eclipse crepuscular`.
- **时间流体** → `fluido temporal` (base name taken from the glossary entry `Catalizador de fluido temporal`); used consistently across the three units. **经验流体** is handled in pages-03 as `fluido de experiencia`.
- **催化煤炭** → `Carbón catalizado`; link text **燃液精炼** → `Refinado de carburante`; **粗煤簇** → `cúmulo de carbón en bruto`.
- **锤击** / **连锁砍树** → `Martillo` / `Tala en cadena` (ability names; confirm against the Spanish in-game tooltips).
- Example potion chain **水瓶 -> 粗制药水 -> 强化药水 -> 延长药水** → `frasco de agua -> poción rudimentaria -> poción reforzada -> poción prolongada`. The three potion names are functional renderings, not verified official es_ES strings.
- Vanilla enchantment names use `Fortuna` and `Toque de seda`; `Botín` and `Filo` are used in later units.
- **Modes of the lightning rod**: `Overclock` / `Overclock supremo` are kept as gaming loanwords, matching the glossary's `Mejora de overclock suprema`.

---

## es-pages-02

# es pages-02 — review notes

Output: `.i18n/out/es/pages-02.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-02` → PASS, 0 errors, 0 warnings.

## Non-glossary terms and choices for human confirmation

- **矿化凝胶** → `gel mineralizado` (generic category in link text, matching pages-01). **原始煤炭** → `carbón primigenio`, the same JDT tier written 原初煤炭 in pages-01.
- **神秘农业** → `Mystical Agriculture`; **Applied Flux**, `AE2`, `NeoForge`, `EMI`, `JEI` and `FTB Ultimine` are kept as proper names.
- **凝胶工程遗城** → `ruinas de ingeniería del gel`; **遗城试验田** → `parcelas de prueba de las ruinas`; **克隆体** → `clon`.
- **源水** → `agua fuente`; `FluidDrop` is retained as the mechanic name. **自动 I/O** → `E/S automática`.
- **时间流体** → `fluido temporal`; **生命流体** → glossary `Fluido vital`.
- **Módulo de cosecha para clones** for **采集模块** follows the glossary `harvest_module`; **Cámara de clonación** for **克隆培育舱** follows `clone_chamber`.
- **普通温室** → `Invernadero normal`; **大型温室** → `Gran invernadero`; **高级版/顶级版** of conversion cards → `avanzada` / `suprema`.
- Vanilla mob/product names follow standard es_ES forms (`Vaca`, `Oveja`, `Gallina`, `verruga del Nether`, `bayas dulces`, `caña de azúcar`, `bambú`).
- Note: `machines/gel-generator` uses **carbón primigenio** in the Fortune list; if JDT's official Spanish raw-coal name differs, update it here and in pages-01/03 together.

---

## es-pages-03

# es pages-03 — review notes

Output: `.i18n/out/es/pages-03.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-03` → PASS, 0 errors, 0 warnings.

## JDT-origin fluid names (not in the supplied glossary)

- **多态流体** → `Fluido polimórfico` (derived from `Catalizador polimórfico`).
- **烈焰燃液** → `carburante de ascua de blaze`; **虚炎燃液** → `carburante de llama del vacío`; **蚀空燃液** → `carburante de ascua de Eclipse`. These are coinages by analogy with the glossary material stems `Ascua de blaze`, `Carbón de llama del vacío` and `Ascua de Eclipse`; confirm against JDT's official es_ES fluid names if available.
- **原液** → `fluido base`; **未精炼燃液** → `carburante sin refinar`; **发电燃液** → `carburante para generación de energía`. Refined fuels and buckets use the glossary targets exactly.

## Modded mechanics and compatibility terms

- **经验流体** → `fluido de experiencia`; **假玩家** → `jugador falso` (also described as `jugador simulado` in the summary); **强制处死** → `muerte forzada`; **刷怪笼** → `generador de criaturas`.
- **神化** → `Apotheosis`; **回响** → `Eco`; **幼年** → `estado juvenil`. `Eco` is an unverified rendering of the Apotheosis attribute; confirm the mod's preferred Spanish wording.
- **龙之研究** → `Draconic Evolution`; **混沌守卫** → `Guardián del Caos`; **龙心** → `Corazón de dragón`; **混沌水晶** → `Cristal del Caos`; **同步掉落捕获器** → `capturador síncrono de botín`.
- **荚囊** → `cápsulas`; **紫水晶母岩** → `bloque de amatista en brote` (assumed vanilla es_ES block name); **背甲** → `placas dorsales`.
- **盔甲架** → `soportes para armaduras`; **下界之星** → `Estrella del Nether`.
- **扳手范围修饰键** → `tecla modificadora del alcance de la llave`; **FTB Ultimine 连锁按键** → `tecla de activación de FTB Ultimine`. Confirm these UI/key-binding labels against the mod.
- **能量过载升级** scope is rendered `Transmisor de energía`, matching the source's generic wording and the glossary's `justdirethings:energytransmitter`; confirm whether this card applies only to the JDTE advanced transmitter in the Spanish UI.
- `Plantilla: celestigema` (including the colon) is the glossary target for `template_celestigem`; `Celestigema` is used for the material.
- **抢夺升级 / 锋利升级** → glossary `Mejora de botín` / `Mejora de filo`; `Botín`, `Filo`, `Fortuna` and `Toque de seda` follow the vanilla enchantment names.

---

## es-pages-04

# es pages-04 — review notes

Output: `.i18n/out/es/pages-04.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-04` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **AE2 Molecular Assembler** → `Ensamblador molecular` (used in the Grid acceleration section). It is not in the supplied glossary or official names file; the choice follows the common Spanish AE2 rendering.
- **Goo network interface labels** are functional translations and should be checked against the in-game es_ES UI: `nodo de convergencia` for 汇流节点; «Acelerar», «Heredar del mismo tipo», «Localizar», «Ingredientes de entrada», «Detección automática», «Por turnos», «Reparto equitativo», «Más cercano primero» and «Equilibrar existencias».
- **Ore blocks** use vanilla es_ES `mena` where the source names an ore: `mena de hierro` in the goo introduction. Some earlier Spanish units use `mineral de hierro` in running prose; harmonise across units if desired.
- **Derived names not in the glossary**: `bloque de ferricor`, `fluido polimórfico`, `fluido temporal` and `catalizador polimórfico` follow the glossary stems and decisions recorded in `es-pages-02.md` / `es-pages-03.md`.
- **Recipe/UI wording**: `cofres ocultos de las ruinas` for 遗城隐藏箱; `Mejora de overclock normal` for 普通超频; `plantilla` for 模板 in the creative-upgrade caveat.

---

## es-pages-05

# es pages-05 — review notes

Output: `.i18n/out/es/pages-05.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-05` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **Portal gun family**: `puntos de portal` for 传送点, `fluido de portal` for 传送流体 and `proyectiles de portal` for 传送弹 are own renderings, consistent with the glossary name `Pistola de portales suprema`. Confirm against JDT's Spanish tooltip if one exists.
- **Smelter upgrade**: `Mejora: fundición de JDT` uses the external-material glossary target `Mejora: fundición` for `justdirethings:upgrade_smelter`; the Chinese source calls it JDT's original smelting upgrade.
- **Ore blocks**: `mena de hierro`, `mena de hierro de pizarra profunda`, `mena de oro del Nether` and `mena de cuarzo del Nether` use vanilla es_ES ore terminology (`mena`), not the supplied glossary (which has no ore entries). Align with earlier units if they use `mineral` in prose.
- **Derived names**: `bloque de ferricor`, `bloque de oro de blaze`, `bloque de celestigema`, `bloque de aleación Eclipse` and `Activador de pegamento` are composed from the glossary material stems and prior unit decisions.
- **Life Synthesis Vat**: `medios de cultivo` for 培养基, `fluido nutriente` for 养分流体 and `E/S automática` for 自动 I/O follow the register of earlier units. The tier labels keep the source's parenthetical English (`Planta (Plant)`, `Proteína (Protein)`, `Enriquecido (Enriched)`).
- **Mekanism integration**: `infusor químico` for Chemical Infuser and `mezclador de pigmentos` for Pigment Mixer are own renderings; confirm against the installed Mekanism es_ES language file.
- **Gel network cross-reference**: `conexiones del controlador` / `cableado` wording refers to the goo network controller; the detailed UI labels are in `es-pages-04.md`.

---

## es-pages-06

# es pages-06 — review notes

Output: `.i18n/out/es/pages-06.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-06` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **Productive Bees**: the mod proper name is kept as `Productive Bees`. `Huevo de invocación de abeja de fluido vital`, `panales de fluido vital`, `cera de abeja`, `centrifugadora` and `bloque de polinización` are own renderings for its items/mechanics; confirm against Productive Bees es_ES.
- **Mekanism integration**: `infusor químico` and `mezclador de pigmentos` are own renderings of Chemical Infuser and Pigment Mixer; confirm against the installed Mekanism es_ES language file.
- **Range Blocker terminology**: mode names `Modo de contención`, `Modo de desmagnetización` and `Modo de silencio`; `filtros de objeto exactos`, `marcas genéricas de bloqueo de movimiento remoto`, `unidad de atracción magnética de Mekanism` and `ticket de chunk entre dimensiones` are descriptive translations. Confirm in-game UI wording.
- **Repair Talisman**: `Irrompible (Unbreakable)` keeps the English component name in parentheses as in the source; config keys `jdte.repairTalisman`, `amountPerCycle`, `cycleInterval` and `energyPerDurability` are byte-for-byte.
- **Pattern goo and goo fluids**: `Gel de restauración de patrones` and `Escaleras con patrón` follow the glossary; `fluido de gel`, `fluido de gel luminiscente` and `Masa de gel` are generic/derived renderings. `Muestreador de bloques` and `Pincel de gel luminiscente` follow the glossary.
- **Upgrade labels in tables**: short labels (`Overclock`, `Underclock`, `Creativa`, `Capacidad`, `Fluidos`, `Mezcla en paralelo`, etc.) mirror the source's abbreviated column; the full glossary names are used in prose.

---

## es-pages-07

# es-pages-07 — notas de revisión

- Unidad: `pages-07` (12 páginas). Salida: `.i18n/out/es/pages-07.json`.
- Autochequeo: `node tools/i18n/checks.mjs es pages-07` → PASS, 0 errores y 0 advertencias.
- Se aplicaron los nombres exactos del glosario `es.md`; no se añadieron notas de revisión sobre términos ya inventariados allí (por ejemplo, `Criador de vida` o los nombres propios de geles y aleaciones).

## Puntos para confirmación humana

- **Matriz de invernaderos**: traducción propia de 温室矩阵 / Greenhouse Matrix, nombre que no está en el glosario. Confirmar el nombre público preferido para el mod independiente JDTE-Matrix.
- **Etiquetas de interfaz del módulo de clonación**: `Tomar control`, `Volver al cuerpo original`, `Grabar`, `Recuperar`, `Ejecutar módulos de trabajo` y `Bucle de chip de memoria` son renderings funcionales; conviene alinearlos con los textos reales de la interfaz del mod si existe una localización oficial.
- **Gran frasco de pociones** y **Gran invernadero**: se usaron las formas exactas del glosario, aunque el original chino use 大型 en ambos casos; no requieren cambio salvo que el proyecto revise el glosario.

---

## es-pages-08

# es-pages-08 — notas de revisión

- Unidad: `pages-08` (13 páginas). Salida: `.i18n/out/es/pages-08.json`.
- Autochequeo: `node tools/i18n/checks.mjs es pages-08` → PASS, 0 errores y 0 advertencias.
- Se aplicaron los nombres exactos del glosario `es.md`; las fórmulas, IDs, marcadores y placeholders se conservaron.

## Puntos para confirmación humana

- **Acelerador de crecimiento de cristales de AE2**: rendering descriptivo de 晶体催生器 / AE2 Crystal Growth Accelerator. No se suministró el nombre oficial de AE2 en español; confirmarlo con el paquete de idioma que use el servidor.
- **Matriz de invernaderos**: traducción propia de 温室矩阵 / Greenhouse Matrix (también usada en pages-07).
- **Términos de bloques y cultivos sin nombre oficial en el glosario**: `luces de rana` para 蛙明灯 / Froglights; `fluido de cultivo` para 培养流体 / culture fluid; `Colmena avanzada`, `fluido de floración` y `bloques de panal de miel` en el contexto de Productive Bees. Son renderings propios y comprensibles, pero conviene cotejarlos con la localización del mod correspondiente.
- **Etiqueta de interfaz «Hecho»**: rendering de 完成 / Done en la antorcha de luz cálida; confirmar si la interfaz en español muestra otra cadena.

---

## es-pages-09

# es-pages-09 — notas de revisión

- Unidad: `pages-09` (13 páginas). Salida: `.i18n/out/es/pages-09.json`.
- Autochequeo: `node tools/i18n/checks.mjs es pages-09` → PASS, 0 errores y 0 advertencias.
- Se aplicaron los nombres exactos del glosario `es.md`; los IDs, comandos, rutas, fórmulas, marcadores y placeholders se conservaron.

## Puntos para confirmación humana

- **Nombres propios de las ruinas**: `Conservatorio de la Cúpula Rota` para 破穹培养院 / Shattered Conservatory; `Fundición de Gel` para 熔胶铸炉 / Nether Gel Foundry; `Planetario de Fase` para 折相星仪 / End Phase Orrery. Son renderings propios; confirmar si el proyecto prefiere otros nombres de lugar.
- **Acelerador de crecimiento de cristales de AE2**: rendering descriptivo de 晶体催生器 / AE2 Crystal Growth Accelerator; no se suministró el nombre oficial de AE2 en español.
- **Términos de compatibilidad con mods**: `inyector de fusión` para 聚合注入器 / Draconic Evolution Fusion Injector; `discos de energía` para 能源磁盘; `Colmena avanzada`, `fluido de floración`, `fluido de cultivo` y `bloques de panal de miel` para Productive Bees; `luces de rana` para 蛙明灯 / Froglights. Confirmar con las traducciones de los mods si están disponibles.
- **Botón «Coincidir NBT»**: rendering funcional de 匹配 NBT / Match NBT en el transmisor de energía avanzado; alinear con la cadena real de la interfaz si procede.

---

## es-terms

# Spanish (es-ES) terminology notes

Scope: `.i18n/out/es/names.json` (238 entries) and `.i18n/out/es/materials.json` (118 entries). Target: Minecraft Java Edition 1.21.1, Spanish (Spain) reference, neutral peninsular wording understandable across the Spanish-speaking community. Item names are noun phrases in sentence case; acronyms and registered IDs are unchanged; no digits or tier labels were added.

## Official sources used

- **AE2, 6 material entries:** copied verbatim from the supplied `.i18n/official/es.json` (official AE2 es_ES names). The unaccented spelling `Procesador de Calculo` is retained exactly as supplied; `ME Bus de Exportación`, `ME Bus de Importación`, `Proveedor de Patrones ME`, `Tarjeta de Aceleración` and `Receptor Inalámbrico` are likewise official forms.
- **Vanilla Minecraft Java Edition 1.21.1 es_ES, 66 material entries:** the item/block names were checked against the vanilla `assets/minecraft/lang/es_es.json` strings in the `InventivetalentDev/minecraft-assets` repository, branch `1.21.1` (raw.githubusercontent.com). This is a community mirror of the game assets, not a Mojang-hosted citation. Mojang's piston-meta version/asset metadata was used only to confirm the 1.21.1 version and asset pointer; the text values below were read from the mirror. The mirror spellings are not silently presented as directly retrieved from a Mojang URL.
- **Just Dire Things / Just Dyna Things:** no official Spanish localization was supplied. English official JDT names were used only to disambiguate the Simplified Chinese source; the Spanish forms are our own renderings. **Just Dyna Things** has one entry here, sharing the JDT `Eclipse Alloy` stem.
- **Mystical Agriculture:** no official Spanish localization was supplied or consulted; its three entries are our own renderings from the Chinese semantic source.

## House forms required by the brief versus the consulted vanilla mirror

These four vanilla entries follow the forms explicitly requested for this site; they are the first items to confirm against the runtime version, because the consulted 1.21.1 mirror uses different spelling/capitalization. The other 62 vanilla entries match the mirror verbatim.

| Material ID | Form used here | Consulted mirror showed |
|---|---|---|
| `minecraft:blaze_rod` | Varilla de blaze | Vara de blaze |
| `minecraft:hopper` | Embudo | Tolva |
| `minecraft:ender_pearl` | Perla de Ender | Perla de ender |
| `minecraft:ender_eye` | Ojo de Ender | Ojo de ender |

The first three follow the brief's examples directly. `Ojo de Ender` is aligned by analogy with the brief's `Perla de Ender` capitalization; the brief did not name that item explicitly. `minecraft:wheat` uses the item string `Trigo`, not the crop-block string.

## Own-rendering conventions

- **Upgrade** (upgrade morpheme) -> `Mejora`; `Upgrade Storage` -> `Almacén de mejoras` (a portable case; alternative review term: `Estuche de mejoras`). `Extended Upgrade` is the legacy conversion card: `Mejora de ampliación`.
- **Tiers:** basic -> `básico/a`; advanced -> `avanzado/a`; extended -> `ampliado/a`; ultimate -> `supremo/a`; large -> `gran`. Where the Chinese source names both extended and advanced, both are kept postnominally: `avanzado/a ampliado/a` (for example `Acelerador temporal avanzado ampliado`, `Clicador avanzado ampliado`). `extended_entity_accelerator`, `extended_generator`, etc. have only the extended modifier in the source and therefore only `ampliado/a`.
- **Modifier order:** `[head noun] + [de complement] + [avanzado/a] + [ampliado/a]`; ultimate is `supremo/a` at the end of the upgrade name. Gender and number agree with the head noun.
- **Upgrade names:** `overclock` and `underclock` are kept as established gaming loanwords (`Mejora de overclock`, `Mejora de underclock`); alternatives are `sobrefrecuencia` / `subfrecuencia`. `Looting`, `Sharpness` and `Fortune` use the official enchantment words shown by the vanilla language data: `botín`, `filo`, `fortuna`. `Energy Brewing Upgrade` is rendered functionally as `Mejora de elaboración energética`; `Mixing Parallel Upgrade` as `Mejora de mezcla en paralelo`.
- **Machines:** `Trituradora biológica`, `Extractor biológico`, `Generador de gel`, `Activador de pegamento`, `Estabilizador de fluidos`, `Mezclador de fluidos`, `Máquina de infusión`, `Elaborador de pociones`, `Fabricador de botín`, `Extractor de vida`, `Criador de vida`, `Cuba de síntesis de vida`, `Incubadora de cristales`, `Fábrica biológica`, `Empaquetadora de fábrica`, `Pararrayos cargado`, `Acelerador temporal`, `Congelador temporal`, `Multiherramienta temporal`, `Bastón temporal`, `Pistola de portales`.
- **Goo family:** goo -> `gel`. Named varieties: Rockmarrow -> `médula rocosa`; Embercalyx -> `cáliz de ascuas`; Starpendant -> `estrella colgante`; Dusktide -> `marea crepuscular`; Primogel -> `gel primigenio`; Blazebloom -> `flor de blaze`; VoidShimmer -> `resplandor del vacío`; Shadowpulse -> `pulso sombrío`. Special varieties: Life -> `gel vital`; Pattern -> `gel de patrones`; Pattern Restore -> `gel de restauración de patrones`; Morph -> `gel de formas`; Terrain -> `gel de terreno`; Glow -> `gel luminiscente`; Parasitic -> `gel parasitario`. Soil -> `Tierra de gel de ...`; fluid -> `Fluido de gel de ...`; bucket -> `Cubo de fluido de gel de ...`. `Gel Generator` is `Generador de gel`; the overlap with goo is intentional and follows the Chinese source.
- **Metals and fuels:** Rockvein Iron -> `hierro de veta rocosa`; Ashbloom Gold -> `oro de flor de ceniza`; Starprism -> `prisma estelar`; Tide-Etched Alloy -> `aleación grabada por la marea`; Flintvein Coal -> `carbón de veta de pedernal`; Scarlet Ember -> `ascua escarlata`; Starcrown Coal -> `carbón de corona estelar`; Dusk Eclipse Ember -> `ascua de eclipse crepuscular`. Liquid fuel -> `carburante`; raw -> `en bruto`; ingot -> `Lingote de ...`; block -> `Bloque de ...`. Metallic raw clusters named as clusters in the Chinese source use `Cúmulo de ... en bruto`; raw coal/ember names do not add a cluster noun because the Chinese values do not name one. Unrefined liquid fuel names put `sin refinar` after the fuel name.
- **JDT coinages:** Ferricore -> `ferricor` (adapted coined metal, `Lingote de ferricor`); Celestigem -> `celestigema` (`Bloque de celestigema`, `Plantilla: celestigema`); Blazegold -> `oro de blaze`; Eclipse Alloy -> `aleación Eclipse`; Blaze Ember -> `ascua de blaze`; Voidflame Coal -> `carbón de llama del vacío`. `Paxel` is retained as the established modded-tool loanword. `Clicador` is the agent noun for the Clicker machines.
- **Life and clones:** Life Fluid -> `fluido vital`; Life Apple -> `Manzana vital`; Life Goo -> `gel vital`. Clone terms use `clonación` / `clones`: `Módulo de clonación`, `Cámara de clonación`, `Estación de soporte vital para clones`, and `Módulo de ... para clones`.
- **Source-language discipline:** where Chinese and English titles differ, the Chinese value controlled. For example the item-sender entries literally use the Chinese 'item placer' noun, hence `Colocador de objetos`; see the review note below. The JDT official `Dropper` is mapped to vanilla `Soltador`; `Dyna` is represented only by its solar-panel entry.

## Top uncertainties for human review

1. **Vanilla house forms (4):** `Varilla de blaze`, `Embudo`, `Perla de Ender`, `Ojo de Ender` differ from the consulted mirror; see the table above. Decide whether the site wants the brief's forms or the exact strings of the runtime jar.
2. **Item senders versus item placers:** `basic/advanced/extended_item_sender` are rendered `Colocador de objetos ...` from the Chinese source's placer wording. The English official names and documented function are *Item Sender*, and the fluid siblings are `Emisor de fluidos`. A player-facing terminology review should decide whether to keep the literal Chinese-based `Colocador` or switch the whole item family to `Emisor de objetos`.
3. **Stacked tier modifiers:** `avanzado/a ampliado/a` is transparent and consistent but long in UI (especially `Acelerador temporal avanzado ampliado`, `Recolector de fluidos avanzado ampliado`, `Intercambiador de bloques avanzado ampliado`). Confirm readability or choose a shorter extended-tier convention across all items.
4. **Invented goo names:** `médula rocosa`, `cáliz de ascuas`, `estrella colgante`, `marea crepuscular`, `primigenio`, `flor de blaze`, `resplandor del vacío`, `pulso sombrío`, `gel de formas`, `gel de patrones` are evocative own translations with no official Spanish precedent. In particular `flor de blaze` (Blazebloom), `gel de formas` (Morph Goo) and `gel de restauración de patrones` (Pattern Restore Goo) are the most likely to receive alternative proposals.
5. **Invented metal/alloy names:** `ferricor`, `celestigema`, `oro de blaze`, `aleación Eclipse`, `hierro de veta rocosa`, `oro de flor de ceniza`, `prisma estelar`, `aleación grabada por la marea`, `ascua escarlata`, `ascua de blaze`, `ascua de eclipse crepuscular`, `carbón de corona estelar`, `carbón de llama del vacío`. Confirm whether to adapt/translate the JDT coinages or retain more English proper-name forms such as Ferricore/Celestigem/Blazegold in running prose.
6. **Fuel and fluid vocabulary:** `carburante` for the liquid-fuel family (alternatives: `combustible líquido`, `combustible`) and `Cubo de fluido de gel de ...` for the bucket family (correct but long). `Cristal temporal` for Time Crystal versus gem words `celestigema` / `prisma estelar` follows the distinct source words.
7. **Function-sensitive names:** `Cuba de síntesis de vida` (Life Synthesis Vat; a vat/tank, not a literal cabin), `Criador de vida` (Life Breeder), `Almacén de mejoras` (portable upgrade case), `Estudio mineral` (Mineral Survey document), `Elaborador de pociones` (Advanced Potion Brewer), `Multiherramienta temporal` (Time Multitool), `Terminal de gel portátil` (Goo Terminal; portable is explicit in Chinese), `Fabricador de botín` (Loot Fabricator) and `Empaquetadora de fábrica` (Factory Packer) are plausible but have no official Spanish confirmation.
8. **Boss spawn eggs and collectibles:** `Huevo de invocación de Wither` / `Huevo de invocación de Enderdragón` are noun phrases built for these JDTE items; vanilla es_ES displays spawn eggs as verb phrases (`Generar Wither`, `Generar Enderdragón`). `Fumo de Xingye`, `Fumo de Yunyouwan`, `Fumo de Maiqilin` keep romanized proper names from the official English auxiliary; confirm preferred capitalization/transliteration of the creator names.
9. **Mystical Agriculture (3):** `Esencia inferior`, `Base de semilla de prosperidad`, `Fragmento de cristal de prosperidad` are unverified own renderings; check against the Spanish pack localization preferred by the project. `Paxel`, `Clicador`, `overclock` and `underclock` are deliberate modded/gaming loanwords.

## Human-review list: every entry without a verified official Spanish name

All 238 `names.json` entries are original JDTE item names with no official localization. The following inventory records the current rendering of each for review.

### Names: upgrades (32)

| Key | Current Spanish rendering |
|---|---|
| `capacity_upgrade` | Mejora de capacidad |
| `ultimate_capacity_upgrade` | Mejora de capacidad suprema |
| `overclock_upgrade` | Mejora de overclock |
| `ultimate_overclock_upgrade` | Mejora de overclock suprema |
| `underclock_upgrade` | Mejora de underclock |
| `fluid_upgrade` | Mejora de fluidos |
| `fluid_storage_upgrade` | Mejora de almacenamiento de fluidos |
| `generator_upgrade` | Mejora de generador |
| `range_upgrade` | Mejora de alcance |
| `filter_upgrade` | Mejora de filtro |
| `creative_upgrade` | Mejora creativa |
| `fortune_upgrade` | Mejora de fortuna |
| `precision_upgrade` | Mejora de precisión |
| `ae_acceleration_upgrade` | Mejora de aceleración AE |
| `ae_crafting_read_upgrade` | Mejora de lectura de fabricación AE |
| `ae_output_upgrade` | Mejora de salida AE |
| `advanced_ae_output_upgrade` | Mejora de salida AE avanzada |
| `ae_extraction_upgrade` | Mejora de extracción AE |
| `entity_acceleration_upgrade` | Mejora de aceleración de entidades |
| `essence_conversion_upgrade` | Mejora de conversión de esencia |
| `seed_conversion_upgrade` | Mejora de conversión de semillas |
| `looting_upgrade` | Mejora de botín |
| `sharpness_upgrade` | Mejora de filo |
| `energy_brewing_upgrade` | Mejora de elaboración energética |
| `energy_overload_upgrade` | Mejora de sobrecarga de energía |
| `upgrade_storage` | Almacén de mejoras |
| `advanced_upgrade_storage` | Almacén de mejoras avanzado |
| `thunderstorm_upgrade` | Mejora de tormenta eléctrica |
| `mixing_upgrade` | Mejora de mezcla en paralelo |
| `ultimate_mixing_parallel_upgrade` | Mejora de mezcla en paralelo suprema |
| `advanced_essence_conversion_upgrade` | Mejora de conversión de esencia avanzada |
| `ultimate_essence_conversion_upgrade` | Mejora de conversión de esencia suprema |

### Names: accelerators, solar panels and production machines (41)

| Key | Current Spanish rendering |
|---|---|
| `basic_time_accelerator` | Acelerador temporal básico |
| `advanced_time_accelerator` | Acelerador temporal avanzado |
| `extended_time_accelerator` | Acelerador temporal avanzado ampliado |
| `advanced_entity_accelerator` | Acelerador de entidades avanzado |
| `extended_entity_accelerator` | Acelerador de entidades ampliado |
| `time_freezer` | Congelador temporal |
| `extended_time_freezer` | Congelador temporal ampliado |
| `concentrated_solar_panel` | Panel solar concentrado |
| `singularity_solar_panel` | Panel solar de singularidad |
| `stellar_fusion_solar_panel` | Panel solar de fusión estelar |
| `dimensional_collapse_solar_panel` | Panel solar de colapso dimensional |
| `creative_solar_panel` | Panel solar creativo |
| `advanced_bio_crusher` | Trituradora biológica avanzada |
| `extended_bio_crusher` | Trituradora biológica ampliada |
| `advanced_bio_extractor` | Extractor biológico avanzado |
| `extended_bio_extractor` | Extractor biológico ampliado |
| `advanced_gel_generator` | Generador de gel avanzado |
| `extended_gel_generator` | Generador de gel ampliado |
| `basic_glue_activator` | Activador de pegamento básico |
| `advanced_glue_activator` | Activador de pegamento avanzado |
| `extended_glue_activator` | Activador de pegamento ampliado |
| `basic_fluid_stabilizer` | Estabilizador de fluidos básico |
| `advanced_fluid_stabilizer` | Estabilizador de fluidos avanzado |
| `extended_fluid_stabilizer` | Estabilizador de fluidos ampliado |
| `advanced_fluid_mixer` | Mezclador de fluidos avanzado |
| `extended_fluid_mixer` | Mezclador de fluidos ampliado |
| `advanced_infusion_machine` | Máquina de infusión avanzada |
| `extended_infusion_machine` | Máquina de infusión ampliada |
| `advanced_potion_brewer` | Elaborador de pociones avanzado |
| `loot_fabricator` | Fabricador de botín |
| `advanced_life_extractor` | Extractor de vida avanzado |
| `extended_life_extractor` | Extractor de vida ampliado |
| `life_breeder` | Criador de vida |
| `life_synthesis_vat` | Cuba de síntesis de vida |
| `greenhouse` | Invernadero |
| `large_greenhouse` | Gran invernadero |
| `mineral_extractor` | Extractor de minerales |
| `large_mineral_extractor` | Gran extractor de minerales |
| `bio_factory` | Fábrica biológica |
| `crystal_incubator` | Incubadora de cristales |
| `charged_lightning_rod` | Pararrayos cargado |

### Names: extended and legacy items (12)

| Key | Current Spanish rendering |
|---|---|
| `extended_clicker` | Clicador avanzado ampliado |
| `extended_generator` | Generador de carbón ampliado |
| `extended_experience_holder` | Almacén de experiencia ampliado |
| `extended_fluid_generator` | Generador de carburante ampliado |
| `extended_block_breaker` | Rompebloques avanzado ampliado |
| `extended_block_placer` | Colocador de bloques avanzado ampliado |
| `extended_block_swapper` | Intercambiador de bloques avanzado ampliado |
| `extended_dropper` | Soltador avanzado ampliado |
| `extended_sensor` | Sensor avanzado ampliado |
| `extended_fluid_collector` | Recolector de fluidos avanzado ampliado |
| `extended_fluid_placer` | Colocador de fluidos avanzado ampliado |
| `extended_upgrade` | Mejora de ampliación |

### Names: logistics, tools and portable containers (29)

| Key | Current Spanish rendering |
|---|---|
| `basic_item_sender` | Colocador de objetos básico |
| `advanced_item_sender` | Colocador de objetos avanzado |
| `extended_item_sender` | Colocador de objetos ampliado |
| `basic_item_receiver` | Receptor de objetos básico |
| `advanced_item_receiver` | Receptor de objetos avanzado |
| `extended_item_receiver` | Receptor de objetos ampliado |
| `basic_fluid_sender` | Emisor de fluidos básico |
| `advanced_fluid_sender` | Emisor de fluidos avanzado |
| `extended_fluid_sender` | Emisor de fluidos ampliado |
| `basic_fluid_receiver` | Receptor de fluidos básico |
| `advanced_fluid_receiver` | Receptor de fluidos avanzado |
| `extended_fluid_receiver` | Receptor de fluidos ampliado |
| `advanced_item_collector` | Recolector de objetos avanzado |
| `advanced_energy_transmitter` | Transmisor de energía avanzado |
| `factory_packer` | Empaquetadora de fábrica |
| `entity_suppressor` | Supresor de entidades |
| `range_blocker` | Bloqueador de alcance |
| `creative_energy_cell` | Celda de energía creativa |
| `eclipsealloy_wrench` | Llave inglesa de aleación Eclipse |
| `advanced_machine_settings_copier` | Copiador de configuración de máquinas avanzado |
| `ultimate_time_wand` | Bastón temporal supremo |
| `time_multitool` | Multiherramienta temporal |
| `ultimate_portal_gun` | Pistola de portales suprema |
| `big_fluid_tank` | Gran tanque de fluidos |
| `large_fuel_canister` | Gran bidón de combustible |
| `large_pocket_generator` | Gran generador portátil |
| `large_potion_canister` | Gran frasco de pociones |
| `mineral_survey` | Estudio mineral |
| `crafting_pattern` | Patrón de fabricación |

### Names: catalysts, essences, collectibles and journal (14)

| Key | Current Spanish rendering |
|---|---|
| `time_fluid_catalyst` | Catalizador de fluido temporal |
| `life_apple` | Manzana vital |
| `life_fluid_bucket` | Cubo de fluido vital |
| `wither_essence` | Esencia de Wither |
| `ender_dragon_essence` | Esencia de Enderdragón |
| `elder_guardian_essence` | Esencia de guardián anciano |
| `wither_spawn_egg` | Huevo de invocación de Wither |
| `ender_dragon_spawn_egg` | Huevo de invocación de Enderdragón |
| `repair_talisman` | Talismán de reparación |
| `factory_package` | Paquete de fábrica |
| `xingye_fumo` | Fumo de Xingye |
| `cainiaoyo_fumo` | Fumo de Yunyouwan |
| `maiqilin_fumo` | Fumo de Maiqilin |
| `engineering_journal` | Cuaderno de ingeniería del gel |

### Names: goo, ores, alloys and fuels (45)

| Key | Current Spanish rendering |
|---|---|
| `rockmarrow_goo` | Gel de médula rocosa |
| `embercalyx_goo` | Gel de cáliz de ascuas |
| `starpendant_goo` | Gel de estrella colgante |
| `dusktide_goo` | Gel de marea crepuscular |
| `mineral_mother_rock` | Roca madre mineral |
| `raw_rockvein_iron_cluster` | Cúmulo de hierro de veta rocosa en bruto |
| `raw_rockvein_iron` | Hierro de veta rocosa en bruto |
| `rockvein_iron_ingot` | Lingote de hierro de veta rocosa |
| `rockvein_iron_block` | Bloque de hierro de veta rocosa |
| `raw_ashbloom_gold_cluster` | Cúmulo de oro de flor de ceniza en bruto |
| `raw_ashbloom_gold` | Oro de flor de ceniza en bruto |
| `ashbloom_gold_ingot` | Lingote de oro de flor de ceniza |
| `ashbloom_gold_block` | Bloque de oro de flor de ceniza |
| `raw_starprism_cluster` | Cúmulo de prisma estelar en bruto |
| `raw_starprism` | Prisma estelar en bruto |
| `starprism_ingot` | Lingote de prisma estelar |
| `starprism_block` | Bloque de prisma estelar |
| `raw_tide_etched_alloy_cluster` | Cúmulo de aleación grabada por la marea en bruto |
| `raw_tide_etched_alloy` | Aleación grabada por la marea en bruto |
| `tide_etched_alloy_ingot` | Lingote de aleación grabada por la marea |
| `tide_etched_alloy_block` | Bloque de aleación grabada por la marea |
| `rockmarrow_soil` | Tierra de gel de médula rocosa |
| `embercalyx_soil` | Tierra de gel de cáliz de ascuas |
| `starpendant_soil` | Tierra de gel de estrella colgante |
| `dusktide_soil` | Tierra de gel de marea crepuscular |
| `flintvein_coal` | Carbón de veta de pedernal |
| `raw_flintvein_coal_cluster` | Carbón de veta de pedernal en bruto |
| `flintvein_coal_block` | Bloque de carbón de veta de pedernal |
| `scarlet_ember` | Ascua escarlata |
| `raw_scarlet_ember_cluster` | Ascua escarlata en bruto |
| `scarlet_ember_block` | Bloque de ascua escarlata |
| `starcrown_coal` | Carbón de corona estelar |
| `raw_starcrown_coal_cluster` | Carbón de corona estelar en bruto |
| `starcrown_coal_block` | Bloque de carbón de corona estelar |
| `dusk_eclipse_ember` | Ascua de eclipse crepuscular |
| `raw_dusk_eclipse_ember_cluster` | Ascua de eclipse crepuscular en bruto |
| `dusk_eclipse_ember_block` | Bloque de ascua de eclipse crepuscular |
| `dusk_eclipse_fuel_bucket` | Cubo de carburante de eclipse crepuscular |
| `flintvein_fuel_bucket` | Cubo de carburante de veta de pedernal |
| `scarlet_fuel_bucket` | Cubo de carburante escarlata |
| `starcrown_fuel_bucket` | Cubo de carburante de corona estelar |
| `unrefined_dusk_eclipse_fuel_bucket` | Cubo de carburante de eclipse crepuscular sin refinar |
| `unrefined_flintvein_fuel_bucket` | Cubo de carburante de veta de pedernal sin refinar |
| `unrefined_scarlet_fuel_bucket` | Cubo de carburante escarlata sin refinar |
| `unrefined_starcrown_fuel_bucket` | Cubo de carburante de corona estelar sin refinar |

### Names: special goo, networks, clones and modules (41)

| Key | Current Spanish rendering |
|---|---|
| `bio_mother_rock` | Roca madre biológica |
| `life_goo` | Gel vital |
| `block_sampler` | Muestreador de bloques |
| `pattern_goo` | Gel de patrones |
| `pattern_restore_goo` | Gel de restauración de patrones |
| `sampled_stairs` | Escaleras con patrón |
| `morph_goo` | Gel de formas |
| `phase_block` | Bloque de fase |
| `tide_gate` | Compuerta de marea |
| `terrain_goo` | Gel de terreno |
| `glow_goo` | Gel luminiscente |
| `glow_goo_brush` | Pincel de gel luminiscente |
| `warm_light_torch` | Antorcha de luz cálida |
| `blazebloom_goo_fluid_bucket` | Cubo de fluido de gel de flor de blaze |
| `dusktide_goo_fluid_bucket` | Cubo de fluido de gel de marea crepuscular |
| `embercalyx_goo_fluid_bucket` | Cubo de fluido de gel de cáliz de ascuas |
| `glow_goo_fluid_bucket` | Cubo de fluido de gel luminiscente |
| `life_goo_fluid_bucket` | Cubo de fluido de gel vital |
| `morph_goo_fluid_bucket` | Cubo de fluido de gel de formas |
| `parasitic_goo_fluid_bucket` | Cubo de fluido de gel parasitario |
| `pattern_goo_fluid_bucket` | Cubo de fluido de gel de patrones |
| `pattern_restore_goo_fluid_bucket` | Cubo de fluido de gel de restauración de patrones |
| `primogel_goo_fluid_bucket` | Cubo de fluido de gel primigenio |
| `rockmarrow_goo_fluid_bucket` | Cubo de fluido de gel de médula rocosa |
| `shadowpulse_goo_fluid_bucket` | Cubo de fluido de gel de pulso sombrío |
| `starpendant_goo_fluid_bucket` | Cubo de fluido de gel de estrella colgante |
| `terrain_goo_fluid_bucket` | Cubo de fluido de gel de terreno |
| `voidshimmer_goo_fluid_bucket` | Cubo de fluido de gel de resplandor del vacío |
| `parasitic_goo` | Gel parasitario |
| `goo_brush` | Pincel de gel parasitario |
| `goo_controller` | Controlador de red de gel |
| `goo_terminal` | Terminal de gel portátil |
| `player_clone_module` | Módulo de clonación |
| `clone_chamber` | Cámara de clonación |
| `consciousness_core` | Núcleo de conciencia |
| `advanced_consciousness_core` | Núcleo de conciencia avanzado |
| `clone_life_support` | Estación de soporte vital para clones |
| `memory_chip` | Chip de memoria |
| `life_support_module` | Módulo de soporte vital para clones |
| `harvest_module` | Módulo de cosecha para clones |
| `recovery_module` | Módulo de recuperación para clones |

### Names: fluids and liquid fuels (24)

| Key | Current Spanish rendering |
|---|---|
| `life_fluid_source` | Fluido vital |
| `rockmarrow_goo_fluid_source` | Fluido de gel de médula rocosa |
| `embercalyx_goo_fluid_source` | Fluido de gel de cáliz de ascuas |
| `starpendant_goo_fluid_source` | Fluido de gel de estrella colgante |
| `dusktide_goo_fluid_source` | Fluido de gel de marea crepuscular |
| `primogel_goo_fluid_source` | Fluido de gel primigenio |
| `blazebloom_goo_fluid_source` | Fluido de gel de flor de blaze |
| `voidshimmer_goo_fluid_source` | Fluido de gel de resplandor del vacío |
| `shadowpulse_goo_fluid_source` | Fluido de gel de pulso sombrío |
| `life_goo_fluid_source` | Fluido de gel vital |
| `parasitic_goo_fluid_source` | Fluido de gel parasitario |
| `terrain_goo_fluid_source` | Fluido de gel de terreno |
| `pattern_goo_fluid_source` | Fluido de gel de patrones |
| `pattern_restore_goo_fluid_source` | Fluido de gel de restauración de patrones |
| `glow_goo_fluid_source` | Fluido de gel luminiscente |
| `morph_goo_fluid_source` | Fluido de gel de formas |
| `unrefined_flintvein_fuel_source` | Carburante de veta de pedernal sin refinar |
| `flintvein_fuel_source` | Carburante de veta de pedernal |
| `unrefined_scarlet_fuel_source` | Carburante escarlata sin refinar |
| `scarlet_fuel_source` | Carburante escarlata |
| `unrefined_starcrown_fuel_source` | Carburante de corona estelar sin refinar |
| `starcrown_fuel_source` | Carburante de corona estelar |
| `unrefined_dusk_eclipse_fuel_source` | Carburante de eclipse crepuscular sin refinar |
| `dusk_eclipse_fuel_source` | Carburante de eclipse crepuscular |

### Materials: Just Dire Things and Just Dyna Things (43 entries, own renderings)

| Material ID | Current Spanish rendering |
|---|---|
| `justdirethings:blazegold_ingot` | Lingote de oro de blaze |
| `justdirethings:blockbreakert2` | Rompebloques avanzado |
| `justdirethings:blockplacert2` | Colocador de bloques avanzado |
| `justdirethings:blockswappert2` | Intercambiador avanzado |
| `justdirethings:celestigem` | Celestigema |
| `justdirethings:celestigem_block` | Bloque de celestigema |
| `justdirethings:clickert2` | Clicador avanzado |
| `justdirethings:coal_t2` | Ascua de blaze |
| `justdirethings:coal_t3` | Carbón de llama del vacío |
| `justdirethings:droppert2` | Soltador avanzado |
| `justdirethings:eclipsealloy_ingot` | Lingote de aleación Eclipse |
| `justdirethings:eclipsealloy_paxel` | Paxel de aleación Eclipse |
| `justdirethings:energytransmitter` | Transmisor de energía |
| `justdirethings:experienceholder` | Almacén de experiencia |
| `justdirethings:ferricore_ingot` | Lingote de ferricor |
| `justdirethings:fluid_canister` | Bidón de fluidos |
| `justdirethings:fluidcollectort2` | Recolector de fluidos avanzado |
| `justdirethings:fluidplacert2` | Colocador de fluidos avanzado |
| `justdirethings:fuel_canister` | Bidón de combustible |
| `justdirethings:generatorfluidt1` | Generador de carburante básico |
| `justdirethings:generatort1` | Generador de carbón básico |
| `justdirethings:gooblock_tier1` | Gel primigenio |
| `justdirethings:gooblock_tier2` | Gel de flor de blaze |
| `justdirethings:gooblock_tier3` | Gel de resplandor del vacío |
| `justdirethings:gooblock_tier4` | Gel de pulso sombrío |
| `justdirethings:itemcollector` | Recolector de objetos |
| `justdirethings:machinesettingscopier` | Copiador de configuración de máquinas |
| `justdirethings:pocket_generator` | Generador portátil |
| `justdirethings:polymorphic_catalyst` | Catalizador polimórfico |
| `justdirethings:portalgun_v2` | Pistola de portales avanzada |
| `justdirethings:potion_canister` | Frasco de pociones |
| `justdirethings:sensort2` | Sensor avanzado |
| `justdirethings:template_celestigem` | Plantilla: celestigema |
| `justdirethings:template_eclipsealloy` | Plantilla: aleación Eclipse |
| `justdirethings:time_crystal` | Cristal temporal |
| `justdirethings:time_crystal_block` | Bloque de cristal temporal |
| `justdirethings:time_wand` | Bastón temporal |
| `justdirethings:upgrade_blank` | Mejora: en blanco |
| `justdirethings:upgrade_instabreak` | Mejora: ruptura instantánea |
| `justdirethings:upgrade_lawnmower` | Mejora: cortacésped |
| `justdirethings:upgrade_oreminer` | Mejora: minería de minerales |
| `justdirethings:upgrade_smelter` | Mejora: fundición |
| `justdynathings:eclipse_alloy_solar_panel` | Panel solar de aleación Eclipse |

### Materials: Mystical Agriculture (3 entries, own renderings)

| Material ID | Current Spanish rendering |
|---|---|
| `mysticalagriculture:inferium_essence` | Esencia inferior |
| `mysticalagriculture:prosperity_seed_base` | Base de semilla de prosperidad |
| `mysticalagriculture:prosperity_shard` | Fragmento de cristal de prosperidad |

## Verification

Self-check executed from the repository root: `node tools/i18n/checks.mjs es names materials`. Result: `PASS names` and `PASS materials`, with 0 errors and 0 warnings for both units. Checker and tests were not modified.

---

## fr-config-01

# fr — config-01 : points à confirmer

- `common/aeOutput` : la source chinoise dit « AE 返回升级 » ; le titre et la description utilisent le nom normalisé du glossaire et des pages françaises « Amélioration de sortie AE » (retour de produits vers AE). À confirmer si le libellé doit rester « Amélioration de retour AE ».
- `common/mineralExtractor.experienceFluidPerCycle` : « fluide de Fortune » suit les pages françaises existantes ; ce terme n’est pas dans le glossaire.
- Commentaires anglais présents dans la source traduits fidèlement : descriptions `ultimateTimeWand*`, `advancedPotionBrewer.rejectPatternProviderFuelInput`, `bioFactory.settlementInterval` et `lifeBreeder` (plusieurs `desc`). La formulation de `ultimateTimeWandBaseCostMultiplier` (« multiplicateur de coût appliqué au multiplicateur de base ») reste volontairement littérale.

---

## fr-config-02

# fr — config-02 : points à confirmer

- Les commentaires anglais de la source (principalement `entitySuppressor.removeExistingEntities`, `factoryPacker`, `lifeSynthesisVat`) ont été traduits ; « mode Entités de blocs » est une interprétation de « Block Entities mode », et « hooks de déplacement » conserve le terme technique anglais.
- Draconic Evolution : « Gardien du chaos » et « cristaux extérieurs » reprennent les pages françaises existantes (termes non fournis dans le glossaire).
- `common/factoryPacker.blocksPerTick` : « l’Amélioration d’overclocking et l’Amélioration créative portent chacune ce budget à quatre fois sa valeur » explicite le « four times » du commentaire anglais, conformément à la page française de l’Emballeur d’usine.

---

## fr-config-03

# fr — config-03 : points à confirmer

- Les commentaires anglais de la source (Bloc `rangeBlocker`, `crystalIncubator`, `greenhouse`, etc.) ont été traduits ; aucune note anglaise n’a été omise.
- `common/crystalIncubator.regularGrowthAcceleratorsAt8x` : « Accélérateurs de croissance de cristaux AE2 » reprend les pages françaises existantes pour les « AE2 Growth Accelerators » ; « roches mères ordinaires » traduit « ordinary budding blocks » et `randomTick` est conservé tel quel.
- « MekaSuit » (Mekanism) est conservé sans traduction ; « hooks » n’apparaît pas dans cette unité.
- Les libellés `common/greenhouse.maxPendingWork` utilisent « emplacement de culture », aligné sur les pages françaises de la Serre.

---

## fr-meta

# fr — meta : points à confirmer

- `.i18n/units/zh/meta.json` n’existe pas dans ce dépôt ; l’unité `meta` ne contient que `releases` et `summaries`, tous deux traduits.
- `summaries.memory_chip` : le résumé chinois ne précise pas le nombre de séquences, tandis que la référence anglaise et la consigne de l’unité mentionnent « four recordings ». Le français indique « quatre séquences d’actions » (numéral en lettres, sans chiffre supplémentaire). À confirmer si le décompte doit être omis pour suivre strictement le chinois.
- Les notes de version conservent les noms propres tels que Sunwell, Eternal Starlight, Curios et JEI ; « modules de travail » suit la page française existante des clones et « patterns AE » conserve le terme AE2 habituel.

---

## fr-pages-01

# fr — pages-01 review notes

- Output: `.i18n/out/fr/pages-01.json` (12 pages). Required check: PASS pages-01, 0 errors, 0 warnings.
- Terminology authority: followed `.i18n/glossary/fr.md` and the verified vanilla names recorded in `fr-terms.md` (for example `Alambic`, `Fourneau`, `Établi`, `Toucher de soie`, `Fortune`, `Butin`, `Tranchant`) rather than the illustrative forms in the translation brief.
- Recurring own rendering: JDT Time Fluid → `Fluide temporel` (capitalized as a named fluid), used consistently with later units. Human review may confirm the preferred in-game French capitalization.
- `linking` in the AE crafting read upgrade intro is kept as the literal slot label from the source; confirm it matches the French AE2 UI if that slot name is localized.
- Non-glossary JDT fuel-block names in `goo/catalyzed-coal`: `Bloc de charbon primordial` (原初煤炭块), `Bloc de braise de Blaze` (烈焰烬质块), `Bloc de charbon de flamme du vide` (虚炎煤炭块), `Bloc de braise d'éclipse` (蚀空烬质块). These are composed from the glossary stems for the JDT items; only the JDTE fuel-block names themselves are listed in the glossary.
- Potion-brewer formula spans were localized inside the backticks as `coût en fluide de la Baguette temporelle JDT × 2 ÷ 3`, `coût = coût complet de 400 ticks × ticks économisés ÷ 400`, and `256 × coût en fluide de la Baguette temporelle JDT ÷ 384`. Operators, numbers and the variable-free wording were preserved; `1 tick` and all technical spans are byte-for-byte unchanged.

---

## fr-pages-02

# fr — pages-02 review notes

- Output: `.i18n/out/fr/pages-02.json` (13 pages). Required check: PASS pages-02, 0 errors, 0 warnings.
- Recurring own renderings: JDT Fortune Fluid → `Fluide de Fortune`; JDT acceleration fluid → `Fluide d'accélération` (in `machines/large-mineral-extractor`). `Fluide temporel` follows pages-01; `Fluide de vie` follows the glossary.
- JDT raw-material wording in `machines/gel-generator` and `docs`: `ferronoyau`, `or de Blaze`, `Gemme céleste` and `alliage d'éclipse` follow the material stems in `fr-terms.md` / the glossary. `charbon brut` for 原始煤炭 is an own rendering; confirm whether the JDT item has a preferred French name. `Bloc de ferronoyau` for 核源铁块 and `or de fleur de braise` for 烬花金 are composed from those same stems.
- `Gel minéralisé` (矿化凝胶) is a generic umbrella rendering, not a standalone glossary item; specific goos and soils use the exact glossary names.
- `Établi` is used for the crafting table in the essence-conversion intro, following the official vanilla table in `fr-terms.md`; the brief's illustrative `Table de fabrication` was not used.
- The proper mod name `Mystical Agriculture` is retained in `upgrades/seed-conversion-upgrade`. `Relevé minéral` is used as the glossary item name, with regular French plural where required.

---

## fr-pages-03

# fr — pages-03 review notes

- Output: `.i18n/out/fr/pages-03.json` (13 pages). Required check: PASS pages-03, 0 errors, 0 warnings.
- Own fluid renderings in `fluids/fuel`: `Fluide polymorphe` (多态流体), `Carburant liquide de braise de Blaze` (烈焰燃液), `Carburant liquide de flamme du vide` (虚炎燃液), `Carburant liquide de braise d'éclipse` (蚀空燃液). They are built from the JDT material stems already used in `fr-terms.md` / earlier units, but are not official French strings. All four JDTE refined fuels and unrefined names use the glossary targets exactly.
- Own JDT fluid rendering: `Fluide d'expérience` for Experience Fluid throughout `machines/bio-crusher`. The human-readable formula span was localized as `fluide d'expérience = points d'expérience finaux × experienceFluidPerPoint`, keeping the backticks, `=`, `×` and the config key unchanged.
- Cross-mod proper terms needing a native/terminology check: `Gardien du chaos`, `Cœur du dragon`, `Cristal du chaos central` for Draconic Evolution; `Apotheosis` retained for 神化 and `Écho` used for its echoing attribute. `porte-armure` follows the official vanilla French item name for armor stand.
- `Améthyste à bourgeons` is used for 紫水晶母岩 (budding amethyst), and `Toucher de soie`, `Butin`, `Tranchant`, `Étoile du Nether`, `Wither`, `Grand gardien`, `Ender Dragon` follow official vanilla French names recorded in `fr-terms.md` or standard fr_fr terminology.
- Generic family titles `Broyeur biologique`, `Générateur de gel`, `Récepteur d'objets`, `Émetteur de fluides` and `Suppresseur d'entités` are used alongside the exact glossary names for every advanced/extended/basic variant. The `Apotheosis` / `Écho` and Draconic Evolution wordings are the highest-risk items for review in this unit.

---

## fr-pages-04

# fr — pages-04 review notes

- Output: `.i18n/out/fr/pages-04.json` (13 pages). Required check: PASS pages-04, 0 errors, 0 warnings.
- AE2: `Grid` is kept as a technical noun and the lifecycle event names `Server Start`, `Level Start`, `Level End` and `Server End` remain in English. `Assembleur moléculaire` and `CPU de fabrication` are conventional renderings, not entries from the supplied glossary.
- Goo Network: the controller, terminal, strategy and editor labels are contextual French UI renderings and may differ from actual in-game strings. Key choices include « Accélération », « Héritage par type », « Localiser », « Ingrédients d'entrée », `Zone / Continu / Connexion automatique`, `rotation`, `répartition égale`, `priorité au plus proche` and `équilibrage des stocks`.
- Own JDTE/JDT vocabulary reused or introduced here: `Fluide temporel`, `Fluide polymorphe`, `ruines d'ingénierie des gels`, `portes de phase`, `revêtements luisants`. All glossary-listed items, blocks, fluids and materials use the supplied target names.
- Vanilla wording not present in the supplied glossary: `Éclat d'écho` for 回响碎片, `Toucher de soie`, `Fortune`, `résistance d'armure`. These should be checked against the official fr_FR language data.

---

## fr-pages-05

# fr — pages-05 review notes

- Output: `.i18n/out/fr/pages-05.json` (13 pages). Required check: PASS pages-05, 0 errors, 0 warnings.
- Own JDTE/JDT renderings needing terminology review: `Fluide de portail` (传送流体), `Fluide nutritif` / `nutriment` (养分流体), `abeille Fluide de vie` and `Oeuf d'apparition d'abeille Fluide de vie`, `rayons de miel au Fluide de vie`, `bloc de pollinisation`, `liquide brut correspondant`.
- Vanilla names absent from the supplied glossary were rendered from standard French Minecraft vocabulary and need confirmation against official fr_FR strings: `Betterave`, `Pomme de terre`, `Tranche de pastèque`, `Pousses d'arbre`, `Citrouille`, `Pastèque`, `Seau de lait`, `Fiole de miel`, `Pomme dorée enchantée`, `Étoile du Nether`, `Tête de squelette Wither`, `Verrues du Nether`, `Fruit chorus`, `Minerai d'or du Nether`, `Minerai de quartz du Nether`, `Débris antiques`, `Sculk`, `Catalyseur de sculk`, `minerai de fer des abîmes`, `Poudre de Blaze`, `Toucher de soie` and `Fortune`. The highest-risk forms are `Fruit chorus`, `Sculk`, `Catalyseur de sculk`, `Débris antiques` and `Tête de squelette Wither`.
- Glossary-listed names were applied exactly, including `Amélioration : fonte de JDT`, `Générateur de gel étendu`, `Charbon catalysé`, `Gel de moelle-roche`, `Gel de marée sombre`, `Catalyseur de fluide temporel`, `Baguette temporelle ultime` and `Pinceau à gel parasite`. `MEK` is retained as an abbreviation in the sawmill setup.
- The KubeJS heading and prose use `data packs` as in earlier French units; `Feature de génération mondiale` keeps the technical loanword `Feature`.

---

## fr-pages-06

# fr — pages-06 review notes

- Output: `.i18n/out/fr/pages-06.json` (13 pages). Required check: PASS pages-06, 0 errors, 0 warnings.
- Mekanism names are contextual renderings not present in the supplied glossary: `infuseur chimique` (Chemical Infuser), `mélangeur de pigments` (Pigment Mixer), `réacteur à fission` and `unité d'attraction magnétique`. Confirm against official Mekanism fr_FR strings.
- Productive Bees wording is an own rendering: `abeille Fluide de vie`, `Oeuf d'apparition d'abeille Fluide de vie`, `rayons de miel au Fluide de vie`, `bloc de pollinisation`, `ruches`, `cire d'abeille`, `centrifugeuse`. The mod name `Productive Bees` is retained.
- Range Blocker: interface and state labels are contextual French renderings that should be checked if the mod exposes official translations: `Mode confinement`, `Mode démagnétisation`, `Mode silence`, `Non vivant`, `Tous les types`, `crânes de Wither`, `boules de feu de l'Ender Dragon`, `chaînes de véhicules`, `entités racines`, `ticks planifiés`, `découpage par lots` and `retour arrière`. `Unbreakable` is retained as the component name.
- Other recurring choices: `Fluide polymorphe` follows earlier units; `Gel de restauration de motif`, `Escaliers à motif`, `Échantillonneur de blocs`, `Motte d'argile`, `Pinceau à gel luisant`, `Gel de relief`, `Gel de motif` and the upgrade names follow the glossary exactly. `Grand générateur de poche` and `Générateur de poche` are also glossary targets.

---

## fr-pages-07

# fr — pages-07 review notes

- Output: `.i18n/out/fr/pages-07.json` (12 pages). Required check: PASS pages-07, exit 0, no errors or warnings.
- `goo/alloys`: `Bloc de ferronoyau` and `Bloc d'or de Blaze` are constructed from the glossary ingot names and prior French pages; `Bloc d'alliage d'éclipse` and `Bloc de gemme céleste` follow prior output. The short gel names in the table (`Moelle-roche`, `Calice de braise`, `Étoile pendante`, `Marée sombre`) follow the shorthand already used in earlier French goo pages.
- `machines/greenhouse`: `Matrice de serres` (Greenhouse Matrix) and `Fleurs de spores` are contextual renderings not present in the supplied glossary. `Croissance`/`récolte` wording for the crop categories is also contextual.
- `goo/morph-goo`: `Fluide de portail de JDT` for JDT Portal Fluid and `Mélangeur de fluides` for the generic fluid mixer are own renderings; confirm the official JDT French fluid name if one exists.
- `items/player-clone-module`: clone-terminal UI labels and action names are contextual French renderings: `Prendre le contrôle`, `Retour au corps`, `Enregistrer`, `Lecture`, `Boucle`, `Boucle de la puce mémoire`, `Actions continues`, `Arrêter`, `Exécuter les modules de travail`, `Rappeler`. Key names were localized to `Maj` (Shift), while the default clone-terminal key `J` and `Ctrl` are unchanged. The three body tiers are called `corps de départ`, `corps ordinaire` and `corps avancé`.
- `fluids/life`: `Productive Bees`, `abeille Fluide de vie`, `rayons de miel au Fluide de vie` and `centrifugeuse` follow prior French units; `Émetteur de fluides` is the generic form of the glossary's tiered emitters. `écoulements secondaires` for 支流 is a contextual rendering of the secondary goo flows.

---

## fr-pages-08

# fr — pages-08 review notes

- Output: `.i18n/out/fr/pages-08.json` (13 pages). Required check: PASS pages-08, exit 0, no errors or warnings.
- `upgrades/ae-output-upgrade`: `point d'accès sans fil AE2` and `canaux` follow earlier French units and AE2 vocabulary; `Contrôleur de la Matrice de serres` is the contextual name for the JDTE-Matrix greenhouse matrix controller. `Récepteurs d'objets et de fluides` is a generic plural of the glossary's tiered receiver names.
- `machines/life-extractor`: mode labels `Hostile`, `Amical` and `Tous` follow the prior French Bio Crusher page. `entités/s` is used for the throughput column; the config keys `jdte.lifeExtractor.fluidPerHealth` and `jdte.lifeExtractor.highHealthLossPercent` are unchanged.
- `machines/crystal-incubator`: `Accélérateur de croissance de cristaux AE2` is an own rendering of the AE2 crystal growth accelerator; confirm against the official AE2 fr_FR name. `bourgeons cristallins` renders 晶芽 generically. `Just Dyna Things Echoing Budding`, `Data Energistics` and all four common/custom tags are retained verbatim. `Gel minéralisé` follows prior French goo pages.
- `items/crafting-pattern`: interface labels are contextual renderings: `Enregistrer la recette`, `Effacer le schéma`, `emplacement d'échantillon`. The smithing ingredients use the glossary template names `Modèle : gemme céleste` and `Modèle : alliage d'éclipse` (also used in prior essence-upgrade pages), with `table de forge` as in those pages. The large capacity is formatted `2,147,483,647` for French readability.
- `goo/warm-light-torch`: button/key labels `Terminé` and `Échap` are localized UI names; brightness and distance-fade descriptions are contextual. The warm-light torch name follows the glossary exactly.

---

## fr-pages-09

# fr — pages-09 review notes

- Output: `.i18n/out/fr/pages-09.json` (13 pages). Required check: PASS pages-09, exit 0, no errors or warnings.
- `upgrades/ae-acceleration-upgrade`: the six inline code spans, including `X`, `X - 1` and `1 + Σ(Xᵢ - 1)`, are preserved verbatim. `Grid`, `nœud en ligne et démarré`, `cycles de vie complets` and `addon JDTE-AE` follow the prior French Time Accelerator page. The summary keeps the distinction between device-level acceleration and whole-network acceleration with the addon.
- `machines/bio-factory`: Productive Bees terms are contextual renderings: `cage d'abeille`, `ruche avancée`, `gène de productivité`, `Améliorations de productivité Alpha, Beta, Gamma et Omega`, `blocs de rayons de miel`, `fluide de floraison`, and `abeille Fluide de vie` (the last follows earlier units). `Fluide de culture` for culture fluid is an own rendering. Vanilla item names in the recipe list (`Rayons de miel`, `Boules de neige`, `Lanternes de grenouille`, `Cornes de chèvre`, `Ragoûts suspects`, `Boules de Slime de panda`) are contextual and should be checked against the targeted fr_FR version. The table's default yield uses the digit `2` to mirror the source.
- `logistics/energy-transmitter`: interface labels such as `bouton joueur`, `bouton de correspondance NBT` and `bouton de particules` are contextual. `Injecteur de fusion` is an own rendering for the Draconic Evolution fusion injector; `Applied Flux`, `Jade`, `Curios` and the config key `jdte.advancedEnergyTransmitter` are unchanged. `entités de bloc`, `curseur circulaire` and `budget de prélèvement ME` are contextual French choices.
- `goo/glow-goo`: the title `Gel luisant et revêtements lumineux` and wording such as `colonie`, `veines dorées` and `une dose de Gel luisant` are contextual. The tool name follows the glossary as `Pinceau à gel luisant`.
- `ruins`: the three ruin proper names are own literary renderings not found in the glossary or earlier pages: `Conservatoire du Ciel brisé` (Overworld), `Fonderie de gel` (Nether) and `Planétaire des phases` (End). Architectural terms such as `cuves de décantation`, `cerclages en cuivre`, `râteliers de semis`, `station de cristallisation` and `plateforme d'observation` also need native review. Biome names are contextual French Minecraft names. The last sentence of the source intro literally says `les deux ruines` even though the intro describes three dimensional variants; the translation keeps that source wording rather than silently changing it.
- `fluids/goo`: the title `Minéralisation et fluides de gel de JDT` matches the link label used in earlier units. `dose de Gel de moelle-roche` is a contextual rendering for one goo item; all fluid and gel names follow the glossary.

---

## fr-terms

# French (fr) terminology notes — JDT Extras documentation

Scope: `.i18n/out/fr/names.json` (238 JDTE item/block/fluid names) and `.i18n/out/fr/materials.json` (118 external crafting materials). Simplified Chinese was the semantic source of truth; the supplied English names and `content/locales/en/terms.json` were used only to disambiguate and align core terms. Registered IDs are unchanged. All values are single-line French noun phrases in NFC, with ASCII apostrophes, ordinary spaces before colons, and no added digits or Han characters.

## 1. Official sources used

### Minecraft: Java Edition (`fr_fr`) — all 66 `minecraft:*` materials verified

- The site targets Minecraft 1.21.1 (`README.md`). I consulted the official vanilla `fr_fr` language data as mirrored by `misode/mcmeta`, branch `1.21.4-assets`: `https://raw.githubusercontent.com/misode/mcmeta/1.21.4-assets/assets/minecraft/lang/fr_fr.json`. Each of the 66 values was then compared with branch `1.21.1-assets`: all 66 are identical. A further check against `1.21.8-assets` differed only in `slime_ball` (`Boule de slime` there); the 1.21.1 value is `Boule de Slime`.
- Extraction rule: `item.minecraft.<id>` when present, otherwise `block.minecraft.<id>`. For `wheat`, the item string `Blé` was used rather than the crop-block string `Plants de blé`.
- These are in-game strings, not dictionary translations. Notable non-literal or easily missed forms: `redstone` → `Poudre de redstone`; `redstone_block` → `Bloc de redstone`; `redstone_torch` → `Torche de redstone`; `comparator` → `Comparateur de redstone`; `clock` → `Montre`; `crafting_table` → `Établi`; `blast_furnace` → `Haut fourneau`; `brewing_stand` → `Alambic`; `cauldron` → `Chaudron`; `ender_pearl` → `Perle de l'Ender`; `ender_eye` → `Oeil de l'Ender`; `blaze_rod` → `Bâton de Blaze`; `lightning_rod` → `Paratonnerre`; `lodestone` → `Magnétite`; `grindstone` → `Meule`; `lead` → `Laisse`; `clay_ball` → `Motte d'argile`; `experience_bottle` → `Fiole d'expérience`; `glass_bottle` → `Fiole`; `glass_pane` → `Vitre`; `glow_ink_sac` → `Poche d'encre luisante`; `glowstone_dust` → `Poudre lumineuse`; `hay_block` → `Botte de paille`; `iron_bars` → `Barreaux de fer`; `rooted_dirt` → `Terre racineuse`; `tinted_glass` → `Verre teinté`; `red_stained_glass` → `Verre rouge`; `vine` → `Lianes`; `quartz` → `Quartz du Nether`; `blue_ice` → `Glace bleue`; `polished_andesite` → `Andésite polie`; `amethyst_cluster` → `Amas d'améthyste`; `amethyst_shard` → `Éclat d'améthyste`; `prismarine_crystals` → `Cristaux de prismarine`.
- **Conflict with illustrative STYLE examples — decision required at review.** The brief's parenthetical examples differ from the actual official Java 1.21.1 `fr_fr` strings. Because the task says official in-game strings MUST be used, I followed the verified vanilla data: `Établi` (not `Table de fabrication`), `Montre` (not `Horloge`), `Fourneau` for furnace (not `Four`), `Haut fourneau` (not `Haut-fourneau`), `Perle de l'Ender` (not `Perle de l'End`), `Bâton de Blaze` (not `Bâton de blaze`). The standalone dust item is `Poudre de redstone`; `redstone` stays lower-case in the official compound names above. Official strings use the ASCII apostrophe `'`, not `’`.
- Vanilla mob and enchantment vocabulary used inside JDTE renderings was also read from the same official file: `entity.minecraft.wither` → `Wither`; `entity.minecraft.ender_dragon` → `Ender Dragon`; `entity.minecraft.elder_guardian` → `Grand gardien`; `enchantment.minecraft.fortune` → `Fortune`; `enchantment.minecraft.looting` → `Butin`; `enchantment.minecraft.sharpness` → `Tranchant`; `item.minecraft.wither_spawn_egg` → `Oeuf d'apparition de Wither`; `item.minecraft.ender_dragon_spawn_egg` → `Oeuf d'apparition d'Ender Dragon`.

### Applied Energistics 2 — all 6 `ae2:*` materials verified

- Taken verbatim from the supplied official extract `.i18n/official/fr.json`: `Processeur de calcul`, `Bus d'export ME`, `Bus d'import ME`, `Fournisseur de pattern ME`, `Carte d'accélération`, `Récepteur sans-fil`.
- Official AE2 keeps `pattern` in `Fournisseur de pattern ME`; it is not altered to a French synonym.

### Mystical Agriculture — all 3 `mysticalagriculture:*` materials verified upstream

- Official repository `BlakeBr0/MysticalAgriculture`, branch `26.1`, file `src/main/resources/assets/mysticalagriculture/lang/fr_fr.json`, read from `https://raw.githubusercontent.com/BlakeBr0/MysticalAgriculture/26.1/src/main/resources/assets/mysticalagriculture/lang/fr_fr.json`.
- Item keys used verbatim: `item.mysticalagriculture.inferium_essence` → `Essence d'Inferium`; `item.mysticalagriculture.prosperity_seed_base` → `Graine de prospérité de fabrication`; `item.mysticalagriculture.prosperity_shard` → `Fragment de Prospérité`. These official forms are non-literal; the `Amélioration` wording in that file also supports the chosen translation of 升级.

### Just Dire Things, Just Dyna Things and JDTE — no official French used

- No official French names for `justdirethings:*` or `justdynathings:*` were supplied; the official lookup contains only AE2. Probes of `Direwolf20-MC/JustDireThings` (`main` and `1.21.1`) and `DevDyna/JustDynaThings` (`main`) at `src/main/resources/assets/<mod>/lang/fr_fr.json` returned HTTP 404. This is not a claim of exhaustive upstream absence, only that no official French file was available for this base.
- Consequently all **42 `justdirethings:*` materials** and the **1 `justdynathings:*` material** are own renderings from the Chinese semantic source, using the supplied English JDT names as a structural guide. All **238 JDTE names** are likewise own renderings; no official JDTE French localization was supplied. `content/locales/en/terms.json` was respected as orientation (Goo → `gel`, Life Fluid → `Fluide de vie`, Clone → `clone`, etc.); where the Chinese source is more specific than the English orientation (e.g. `engineering_journal` 凝胶工程手记 vs. “Goo Field Notes”), Chinese governed.

## 2. Own-rendering conventions

### Tiers and modifiers

| Source morpheme | French | Convention / examples |
|---|---|---|
| 初级 | `basique` | Invariable adjective; also used for JDT official English “Simple” generators to keep one French tier family: `Générateur au charbon basique`, `Activateur de colle basique`. |
| 高级 | `avancé` / `avancée` | Agrees with the head noun: `Broyeur biologique avancé`, `Machine d'infusion avancée`, `Amélioration avancée`. Also renders official JDT “Advanced” T2 items. |
| 顶级 | `ultime` | Invariable, placed after the noun or after `Amélioration`: `Amélioration ultime de capacité`, `Baguette temporelle ultime`, `Pistolet à portails ultime`. |
| 扩展 | `étendu` / `étendue` | `Générateur de gel étendu`, `Amélioration étendue`. Where the Chinese explicitly stacks 扩展 + 高级, both are kept with `avancé` before outermost `étendu`: `Cliqueur avancé étendu`, `Briseur de blocs avancé étendu`, `Accélérateur temporel avancé étendu`. English “T2” labels were not copied as digits. |
| 大型 / 大型 (big) | `grand` / `grande` | Agrees with the noun: `Grand réservoir de fluide`, `Grande serre`, `Grand extracteur de minerais`. |
| 创造 | `créatif` / `créative` | `Amélioration créative`, `Panneau solaire créatif`, `Cellule d'énergie créative`. |

### Core morphemes

- **升级 → `amélioration`.** Standard pattern `Amélioration de X`; tiers become `Amélioration avancée de X` / `Amélioration ultime de X`. The canonical enchantments are proper names without `de`: `Amélioration Fortune`, `Amélioration Butin`, `Amélioration Tranchant`. `精准` is the upgrade's own name `précision` (`Amélioration de précision`), not the vanilla enchantment name `Toucher de soie`. `upgrade_storage` is a storage block, so `Stockage d'améliorations` (advanced: `Stockage d'améliorations avancé`). JDT's colon-form items follow French spaced colon: `Amélioration : vierge`, `Amélioration : tonte`, etc.
- **凝胶 → `gel`; 凝胶流体 → `fluide de gel`; 流体 → `fluide`; 燃液 → `carburant liquide`; 未精炼 → `non raffiné`; 桶 → `seau de`.** An item goo is `Gel …`, its brush `Pinceau à gel …`, its fluid `Fluide de gel …`, and its bucket `Seau de fluide de gel …`. Generic life fluid is `Fluide de vie` (distinct from `Gel de vie`); its bucket is `Seau de fluide de vie`. Solid fuel blocks are `Braise …` or `Charbon …`; liquid fuels are `Carburant liquide [non raffiné] de …` and their buckets `Seau de carburant liquide [non raffiné] de …`.
- **土壤 → `Terre de gel de …`; 母岩 → `Roche mère …`; 矿簇 → `Amas de … brut`; 粗 → `brut`; 锭 → `Lingot de …`; 块 → `Bloc de …`; 合金 → `alliage`.** `Amas` follows official `Amas d'améthyste` for crystal clusters. `brut` agrees where it modifies a feminine noun (`braise … brute`).
- **AE is kept as a postposed acronym** as in AE2's French style: `Amélioration d'accélération AE`, `Amélioration de sortie AE`, `Amélioration d'extraction AE`, `Amélioration de lecture de fabrication AE`. 输出 is `sortie`; 提取 is `extraction` (distinct from official AE2 bus names `Bus d'export ME` / `Bus d'import ME`, which were not modified).
- **Other recurring choices:** 精华 `essence`; 苹果 `pomme`; 核心 `noyau`; 芯片 `puce`; 模块 `module`; 模板 `modèle`; 刷怪蛋 `oeuf d'apparition`; 手杖 `baguette`; 传送枪 `pistolet à portails`; 扳手 `clé`; 流体罐 `bidon de fluide`; 燃料罐 `bidon de carburant`; 药水罐 `bidon de potion`; 发电器/发电机 `générateur`; 提取器/提取机 `extracteur`; 粉碎机 `broyeur`; 收集器/拾取器 `collecteur`; 发送器 `émetteur`; 接收器 `récepteur`; 太阳能板 `panneau solaire`; 电容器/单元 `cellule`; 凝胶终端 `terminal de gel`; 刷 `pinceau`.

### Coined families (all own renderings)

| Source stem | French stem used across the family | Key derived forms |
|---|---|---|
| 岩髓 / Rockmarrow | `moelle-roche` | `Gel de moelle-roche`, `Terre de gel de moelle-roche`, `Fluide de gel de moelle-roche`, `Seau de fluide de gel de moelle-roche` |
| 烬萼 / Embercalyx | `calice de braise` | `Gel de calice de braise`, `Terre de gel de calice de braise`, `Fluide de gel de calice de braise`, bucket with `Seau de fluide de gel de calice de braise` |
| 垂星 / Starpendant | `étoile pendante` | `Gel d'étoile pendante`, `Terre de gel d'étoile pendante`, `Fluide de gel d'étoile pendante`, bucket with `Seau de fluide de gel d'étoile pendante` |
| 晦潮 / Dusktide | `marée sombre` | `Gel de marée sombre`, `Terre de gel de marée sombre`, `Fluide de gel de marée sombre`, bucket with `Seau de fluide de gel de marée sombre` |
| 岩纹铁 / Rockvein Iron | `fer de veine rocheuse` | `Amas de fer brut de veine rocheuse`, `Fer brut de veine rocheuse`, `Lingot de fer de veine rocheuse`, `Bloc de fer de veine rocheuse` |
| 烬花金 / Ashbloom Gold | `or de fleur de braise` | `Amas d'or brut de fleur de braise`, `Or brut de fleur de braise`, `Lingot d'or de fleur de braise`, `Bloc d'or de fleur de braise` |
| 星棱 / Starprism | `prisme stellaire` | `Amas de prisme stellaire brut`, `Prisme stellaire brut`, `Lingot de prisme stellaire`, `Bloc de prisme stellaire` |
| 回刻合金 / Tide-Etched Alloy | `alliage gravé par la marée` | `Amas d'alliage brut gravé par la marée`, `Alliage brut gravé par la marée`, `Lingot d'alliage gravé par la marée`, `Bloc d'alliage gravé par la marée` |
| 燧脉煤炭 / Flintvein Coal | `charbon de veine de silex` | `Charbon de veine de silex`, `Amas de charbon brut de veine de silex`, `Bloc de charbon de veine de silex`; fuel `Carburant liquide de veine de silex` |
| 绯焰烬质 / Scarlet Ember | `braise écarlate` | `Braise écarlate`, `Amas de braise écarlate brute`, `Bloc de braise écarlate`; fuel `Carburant liquide de braise écarlate` |
| 星冕煤炭 / Starcrown Coal | `charbon de couronne stellaire` | `Charbon de couronne stellaire`, `Amas de charbon brut de couronne stellaire`, `Bloc de charbon de couronne stellaire`; fuel `Carburant liquide de couronne stellaire` |
| 晦蚀烬质 / Dusk Eclipse Ember | `braise d'éclipse crépusculaire` | `Braise d'éclipse crépusculaire`, `Amas de braise brute d'éclipse crépusculaire`, `Bloc de braise d'éclipse crépusculaire`; fuel `Carburant liquide d'éclipse crépusculaire` |
| 原初浆 / Primogel | `primordial` | `Gel primordial`, `Fluide de gel primordial`, `Seau de fluide de gel primordial` (meaning translated rather than keeping the English brand) |
| 烈焰蕾 / Blazebloom | `floraison de Blaze` | `Gel de floraison de Blaze`, `Fluide de gel de floraison de Blaze`, `Seau de fluide de gel de floraison de Blaze` |
| 虚空辉 / VoidShimmer | `scintillement du vide` | `Gel de scintillement du vide`, fluid and bucket with the same stem |
| 暗影脉 / Shadowpulse | `pulsation d'ombre` | `Gel de pulsation d'ombre`, fluid and bucket with the same stem |

- Other JDTE goos: 生命 `vie` → `Gel de vie`; 荧光 `luisant` → `Gel luisant`, `Pinceau à gel luisant`; 形态 `morphique` → `Gel morphique`; 寄生 `parasite` → `Gel parasite`, `Pinceau à gel parasite`; 纹铸 `motif` → `Gel de motif`, `Gel de restauration de motif`, `Escaliers à motif`; 地貌 `relief` → `Gel de relief`. Fluids and buckets are derived mechanically from these stems.
- JDT official materials without French, rendered by meaning: `blazegold_ingot` 烈焰金 → `or de Blaze`; `ferricore_ingot` 核源铁 → coined `ferronoyau` (ferro- + noyau, modelled on French alloy names such as ferrochrome); `celestigem` 苍穹晶 → `gemme céleste`; `eclipsealloy_ingot` 蚀空合金 → `alliage d'éclipse`; `time_crystal` → `cristal temporel`; `time_wand` → `baguette temporelle`; `portalgun_v2` → `pistolet à portails avancé`; `coal_t2` 烈焰烬质 → `Braise de Blaze`; `coal_t3` 虚炎煤炭 → `Charbon de flamme du vide`.
- Established Minecraft/mod vocabulary reused where natural: official French `Alambic` (brewing stand) → `Alambic avancé`; official `Paratonnerre` (lightning rod) → `Paratonnerre chargé`; official `Torche` → `Torche à lumière chaude`; `Dropper` is kept as the official French Minecraft name in `Dropper avancé` and `Dropper avancé étendu`. `Paxel` is kept as a modded loanword (`Paxel en alliage d'éclipse`). `pattern` is kept only in the supplied official AE2 string; JDTE `crafting_pattern` is translated `Schéma de fabrication`.
- Orthography: French sentence case (capital on the first word, lower-case common adjectives/nouns, capitals on proper names such as `Blaze`, `Wither`, `Ender Dragon`, `Grand gardien`, and uppercase acronyms). Hyphens are used only where French orthography or an established compound calls for them (`moelle-roche` is a deliberate compact coined stem; `d'`, `l'`, `qu'` elisions follow standard French). No quote marks wrap values.

## 3. Official names not verified — human-review list

### `names.json`: all 238 entries are unverified as official names

No official JDTE French file was available, so **every key in `.i18n/out/fr/names.json` (all 238)** is a proposed own rendering, not an official in-game string. Highest-risk items for a French native-speaker/terminology review:

- **Coined proper stems and whole families:** `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `ashbloom_gold_*`, `starprism_*`, `tide_etched_alloy_*`, `flintvein_*`, `scarlet_*`, `starcrown_*`, `dusk_eclipse_*`; especially `moelle-roche`, `calice de braise`, `étoile pendante`, `marée sombre`, `prisme stellaire`, `alliage gravé par la marée`, `braise d'éclipse crépusculaire`, and the nested bucket names.
- **Fumo personal names (transcription uncertain):** `xingye_fumo` → `Peluche Xingye`; `cainiaoyo_fumo` → `Peluche Yunyouwan`; `maiqilin_fumo` → `Peluche Maiqilin`.
- **Coined machines/devices and abstract names:** `life_breeder` (`Reproducteur de vie`), `factory_packer` (`Emballeur d'usine`), `extended_clicker` / `clickert2` (`Cliqueur …`), block/fluid placers (`Placeur de blocs`, `Placeur de fluides`), breakers (`Briseur de blocs`), `range_blocker` (`Bloqueur de portée`), `experienceholder` / `extended_experience_holder` (`Stockeur d'expérience …`), `mineral_survey` (`Relevé minéral`), `crafting_pattern` (`Schéma de fabrication`), `pattern_goo` / `pattern_restore_goo` / `sampled_stairs` (`motif`), `phase_block` (`Bloc de phase`), `tide_gate` (`Écluse de marée`), `time_multitool` (`Outil multifonction temporel`), `advanced_potion_brewer` (`Alambic avancé`), `congélateur temporel`, `Usine biologique`, `Reproducteur de vie`, `Emballeur d'usine`.
- **Tier/loanword wording:** the stacked `avancé … étendu` pattern for Chinese 扩展高级… (eight Extended T2 names plus `extended_time_accelerator`); `overclocking` / `underclocking` kept as computing loanwords (`Amélioration d'overclocking`, `Amélioration d'underclocking`); `brassage énergétique`, `surcharge énergétique`, `lecture de fabrication AE`.
- **Clone family:** `player_clone_module` (`Module de clone` vs. possible `Module de clonage`), and the long but consistent `Station de maintien en vie du clone`, `Module de maintien en vie du clone`.
- **Goo branding choices:** translating JDT’s Primogel/Blazebloom/VoidShimmer/Shadowpulse as meaning-based `Gel primordial`, `Gel de floraison de Blaze`, `Gel de scintillement du vide`, `Gel de pulsation d'ombre` rather than retaining English coined brands.

### `materials.json`: 43 unverified entries (all own renderings)

The other 75 material entries are verified official strings (66 Minecraft + 6 AE2 + 3 Mystical Agriculture). The following 43 entries have no verified official French and are the complete material human-review list:

| Key | Proposed French |
|---|---|
| `justdirethings:blazegold_ingot` | Lingot d'or de Blaze |
| `justdirethings:blockbreakert2` | Briseur de blocs avancé |
| `justdirethings:blockplacert2` | Placeur de blocs avancé |
| `justdirethings:blockswappert2` | Échangeur de blocs avancé |
| `justdirethings:celestigem` | Gemme céleste |
| `justdirethings:celestigem_block` | Bloc de gemme céleste |
| `justdirethings:clickert2` | Cliqueur avancé |
| `justdirethings:coal_t2` | Braise de Blaze |
| `justdirethings:coal_t3` | Charbon de flamme du vide |
| `justdirethings:droppert2` | Dropper avancé |
| `justdirethings:eclipsealloy_ingot` | Lingot d'alliage d'éclipse |
| `justdirethings:eclipsealloy_paxel` | Paxel en alliage d'éclipse |
| `justdirethings:energytransmitter` | Transmetteur d'énergie |
| `justdirethings:experienceholder` | Stockeur d'expérience |
| `justdirethings:ferricore_ingot` | Lingot de ferronoyau |
| `justdirethings:fluid_canister` | Bidon de fluide |
| `justdirethings:fluidcollectort2` | Collecteur de fluides avancé |
| `justdirethings:fluidplacert2` | Placeur de fluides avancé |
| `justdirethings:fuel_canister` | Bidon de carburant |
| `justdirethings:generatorfluidt1` | Générateur à carburant liquide basique |
| `justdirethings:generatort1` | Générateur au charbon basique |
| `justdirethings:gooblock_tier1` | Gel primordial |
| `justdirethings:gooblock_tier2` | Gel de floraison de Blaze |
| `justdirethings:gooblock_tier3` | Gel de scintillement du vide |
| `justdirethings:gooblock_tier4` | Gel de pulsation d'ombre |
| `justdirethings:itemcollector` | Collecteur d'objets |
| `justdirethings:machinesettingscopier` | Copieur de réglages de machine |
| `justdirethings:pocket_generator` | Générateur de poche |
| `justdirethings:polymorphic_catalyst` | Catalyseur polymorphe |
| `justdirethings:portalgun_v2` | Pistolet à portails avancé |
| `justdirethings:potion_canister` | Bidon de potion |
| `justdirethings:sensort2` | Capteur avancé |
| `justdirethings:template_celestigem` | Modèle : gemme céleste |
| `justdirethings:template_eclipsealloy` | Modèle : alliage d'éclipse |
| `justdirethings:time_crystal` | Cristal temporel |
| `justdirethings:time_crystal_block` | Bloc de cristal temporel |
| `justdirethings:time_wand` | Baguette temporelle |
| `justdirethings:upgrade_blank` | Amélioration : vierge |
| `justdirethings:upgrade_instabreak` | Amélioration : minage instantané |
| `justdirethings:upgrade_lawnmower` | Amélioration : tonte |
| `justdirethings:upgrade_oreminer` | Amélioration : extraction de minerais |
| `justdirethings:upgrade_smelter` | Amélioration : fonte |
| `justdynathings:eclipse_alloy_solar_panel` | Panneau solaire en alliage d'éclipse |

Top material uncertainties: `ferronoyau` (coined; alternatives might retain *Ferricore*), the meaning-translated JDT brands (`or de Blaze`, `gemme céleste`, `Braise de Blaze`, `Charbon de flamme du vide`, the four `gooblock_*` values), `Bidon de potion` (vs. plural `potions`), `Stockeur d'expérience`, `Paxel` (loanword), and the colon-form effect names (`vierge`, `minage instantané`, `tonte`, `fonte`). The three Mystical Agriculture values are official on the inspected `26.1` branch, which may need a version-alignment check against the 1.21.1 ecosystem; they are not own translations.

---

## fr-ui

# fr — ui : points à confirmer

- Chaînes liées à la langue chinoise adaptées à la cible : « 中文文档 » → « Documentation française » ; les textes de recherche ne demandent plus de saisir un nom chinois.
- Étiquettes de statistiques et fragments traduits selon leur contexte de rendu : `档` → « paliers », `步` → « étapes », `项` → « entrées », `默认每份` → « Valeur par défaut par lot », `普通单次` → « Par éclair normal », `生存等级`/`创造等级` → « En mode Survie »/« En mode Créatif ».
- `查看` et `使用说明` sont des fragments concaténés : rendus en « Voir le guide d’utilisation de » + titre + « . » ; l’espace finale de `查看` est volontaire, comme dans la référence anglaise.
- `装饰玩偶` est rendu par le groupe nominal « Peluches décoratives » (utilisé comme résumé de repli), et non par la phrase d’aide plus longue de l’anglais.

---

## ja-config-01

# ja — config-01 review notes

Output: `.i18n/out/ja/config-01.json` (11 sections, 96 options, 165 leaf fields). Self-check: `node tools/i18n/checks.mjs ja config-01` → PASS, 0 errors, 0 warnings.

## Items for human review

- **AE 返回升级 / 回流 (common/aeOutput)** — Not in the glossary or official lookup. Rendered as 「AE返送アップグレード」 (title 「AE返送アップグレード設定」, returnInterval 「返送間隔（ティック）」). Confirm whether the JDTE term should be 返送, 返却, or another established label.
- **时运流体 / 经验流体 (common/mineralExtractor)** — No glossary entry for these fluid names. 时运 follows the official enchantment word 幸運 → 「幸運流体」; 经验/时间流体容量 → 「経験値／時流の液体容量」. Confirm the in-game fluid names.
- **维生流体 (server/clones.lifePerSecond)** — Rendered with the glossary name 「生命流体」 because the English reference says Life Fluid; 维生能耗 is rendered descriptively as 「生命維持のエネルギー消費（FE/秒）」. Confirm that the clone upkeep fluid is indeed Life Fluid and that using 生命流体 here is preferred over a literal 生命維持用流体.
- **资源蜜蜂 (common/bioFactory.processFluidPerCycle)** — Treated as the mod proper noun Productive Bees and kept in Latin script: 「Productive Bees の開花に必要な最小流体（消費なし）」. Replace with the official Japanese mod name if the project has one.
- **In-source English comments with unclear wording** — `ultimateTimeWandBaseCostMultiplier.desc` "Ultimate Time Wand base multiplier cost multiplier" is rendered interpretively as 「アルティメット時流の杖の基本倍率に対するコスト倍率」; the energy counterpart is 「アルティメット時流の杖の FE 基本コスト倍率」. `lifeBreeder` comments use literal 「生物学的年齢」 for "biological age" and 「生物学的時間」 for "biological time"; a native check of these technical phrases is welcome.

## Conventions applied

- Time Fluid → 「時流の液体」 (official JDT wording, cf. glossary 時流の液体触媒), Life Fluid → 「生命流体」 (glossary).
- Tiers in prose follow the machine names: 基本型 / 発展型 / 拡張型; 顶级时间手杖 → 「アルティメット時流の杖」 (glossary).
- Looting → 「ドロップ増加」, Fortune → 「幸運」, Blaze Powder → 「ブレイズパウダー」, pattern provider → 「MEパターンプロバイダー」 (glossary).
- Word numerals in the source (每次, 每个, 一个, 单次, 一次, 每张, 每轮) are rendered without adding Arabic digits; only source digits appear.

---

## ja-config-02

# ja — config-02 review notes

Output: `.i18n/out/ja/config-02.json` (11 sections, 86 options, 150 leaf fields). Self-check: `node tools/i18n/checks.mjs ja config-02` → PASS, 0 errors, 0 warnings.

## Items for human review

- **传送流体 → 「ポータル流体」** — JDT's Portal Fluid is not in the glossary or `official/ja.json`. ポータル流体 follows the glossary's 流体 convention for JDTE fluids and matches the existing `pages-07` ja output; confirm against the official JDT ja_jp name (ポータルフルード / ポータル液体 are conceivable variants).
- **经验流体 → 「経験値流体」** — No glossary entry for this fluid. 経験値 matches the vanilla stat and the config-01 rendering of 经验 as 経験値; confirm the in-game fluid name.
- **External proper nouns (not in glossary / official lookup)** — 龙之研究 → 「Draconic Evolution」, 混沌守卫 → 「カオスガーディアン」, 外层混沌守卫水晶 → 「外側のカオスガーディアンクリスタル」, 假玩家 → 「FakePlayer」, 应用通量 → 「Applied Flux」 (matches `pages-02`), ME 能源存储 → 「ME エネルギーストレージ」. A native check against Japanese Draconic Evolution community usage is welcome for カオスガーディアン and its crystals.
- **In-source English comments translated interpretively** — `baseRadius`: "powers of two" → 「二の累乗倍」 (kanji numeral, since the source has no digit); `blocksPerTick`: "four times this budget" → 「四倍」; `baseWorkRate`: "per speed multiplier" → 「速度倍率に応じて」; `removeExistingEntities`: "Block Entities mode" → 「ブロックエンティティモード」; `maxEntities`: "passenger trees" → 「それらに乗るエンティティの階層」; `playerChargeMaxCallsPerItem`: "items with per-call receive limits" → 「一回の受け取り量が制限される装備」; `maxAxis`/`maxVolume`: "Hard … safety limit" → 「絶対的な安全上限」.
- **サーバー権威 (server-authoritative)** — Kept as 「サーバー権威のオプション」 in the `server/timeAccelerator` desc/tooltip. Confirm whether the project prefers a looser phrasing such as 「サーバー側で管理される設定」.

## Conventions applied

- Shared option keys in `server/timeAccelerator` mirror the sibling `config-03` `local/timeAccelerator` wording: 「スケジュール実行」, 「一回の」, 「サーバーにラグが発生する」, range written 「1～60 秒」.
- 「デフォルト」 (not 既定), spaces around Latin words and Arabic numerals, and full-width parentheses follow the sibling `config-01` / `config-03` outputs.
- Official/glossary names used verbatim: アルティメットポータルガン, 生物粉砕機 / 発展型生物粉砕機 / 拡張型生物粉砕機, エンティティ抑制器, 工場梱包機, 生命合成槽, 発電機アップグレード, アップグレードアイテム, オーバークロックアップグレード, ドロップ増加アップグレード, ダメージ増加アップグレード, 範囲アップグレード, 容量アップグレード, 発展型エネルギー送信機, 集光 / 特異点 / 恒星核融合 / 次元崩壊ソーラーパネル, 基本型 / 発展型 / 拡張型時間加速器, 時間凍結器 / 拡張型時間凍結器, シンイエ / ユンユーワン / マイチーリンのぬいぐるみ, 時流の液体, 生命流体.
- Word numerals (每次, 每张, 一次, 四倍, 二の累乗, 一つ, 一回) are rendered as words/kanji so only source digits appear; verified digit multisets match the source for all 150 leaf fields.

---

## ja-config-03

# ja — config-03 review notes

Output: `.i18n/out/ja/config-03.json` (11 sections, 91 options, 156 translated strings including titles). Self-check: `node tools/i18n/checks.mjs ja config-03` → PASS, 0 errors, 0 warnings.

## Conventions applied

- 时间流体 / Time Fluid → 「時流の液体」 (official JDT wording; same as config-01 notes and the glossary entry 時流の液体触媒). 生命流体 → 「生命流体」 (glossary).
- Tiers follow the glossary machine names: 高级 → 発展型, 扩展 → 拡張型. 超频 → オーバークロック; 创造升级 → クリエイティブアップグレード.
- 催生 (Crystal Incubator growth) → 「育成」, aligned with the glossary machine name クリスタル育成機; 回收 → 「回収」.
- Range Blocker modes: 围困 → 「封じ込め」, 退磁 → 「消磁」, 消音 → 「消音」. Entity protection labels reuse the config-02 wording (名前付き／テイム済み／ボスエンティティの保護).
- Word numerals in the source (每次, 每个, 单次, 一次, 两次, 每块, 一点) are rendered as words (一回, 一つ, 二回, 一度, 毎〜); only source digits appear. Units: tick → ティック, FE/mB/AE2/JDT/Mod/ID/I/O kept as in the source.
- In-source English comments (rangeBlocker, crystalIncubator, greenhouse) were translated in full from the English sentence, not from the shorter Chinese option name.

## Items for human review

- **AE2 晶体催生器 → 「AE2 成長加速器」** (`common/crystalIncubator.regularGrowthAcceleratorsAt8x`) — Not in `.i18n/official/ja.json`; rendered from the English in-source comment "AE2 Growth Accelerators". Confirm against the official AE2 `ja_jp` name (possibly 結晶成長加速器 on older versions).
- **Mystical Agriculture** (`common/greenhouse.mysticalBaseFluidCost`, `mysticalTierGrowthPercent`) — Kept as the Latin mod name, following the config-01 treatment of Productive Bees. Replace with the official Japanese mod name if the project prefers one. **Mekanism / MekaSuit** are likewise kept in Latin script.
- **English-only comments with uncertain wording** — `common/greenhouse.dynamicHarvestCallsPerTick.desc` "Maximum exact dynamic harvest-provider calls shared by one Greenhouse per real server tick" is rendered literally as 「…一つの温室が共有できる厳密な動的収穫プロバイダー呼び出しの最大数…」; `maxPendingWork.desc` "work debt" is rendered as 「作業負債」. A native check of these two technical phrases is welcome.
- **用語の読み替え** — 高生命值边际损耗 → 「高体力域の限界損失」, 退磁 → 「消磁」 (rather than 脱磁), 围困 → 「封じ込め」. These are consistent within this unit but are not fixed by the glossary.

---

## ja-pages-01

# Japanese review notes — pages-01

Scope: `.i18n/out/ja/pages-01.json` (12 pages). Glossary and official names were applied wherever supplied. The following renderings are not fixed by the supplied glossary or official lookup and merit a native-speaker or maintainer check.

## Terms not in the glossary / unverified names

- **AE2 / ExtendedAE interface names**: 无线访问点 → ワイヤレスアクセスポイント; the source's literal `linking` input slot was kept as-is. AE2 ME 接口 → MEインターフェース; ExtendedAE 扩展/超大接口 → 拡張インターフェース/オーバーサイズインターフェース. Official AE2/ExtendedAE ja_jp strings for these blocks were not available in the repository lookup.
- **JDT coal/ember blocks in goo/catalyzed-coal**: 原初煤炭块 → プリモコールブロック; 烈焰烬质块 → ブレイズエンバーブロック; 虚炎煤炭块 → ボイドフレイムコールブロック; 蚀空烬质块 → エクリプスエンバーブロック. The item stems ブレイズエンバー and ボイドフレイムコール are official; プリモ and エクリプス are inferred from official プリモジェル and エクリプス合金. The block forms and the tier-1/tier-4 names are not in the supplied lookup.
- **Descriptive coinages**: 催化煤炭 (page title) → 触媒石炭; 矿化凝胶 → 鉱化ゲル; 粗煤簇 → 粗石炭クラスター; 晶簇 → 結晶クラスター; 燃液精炼 (link text) → 液体燃料の精製; 锤击/连锁砍树 → ハンマー/連鎖伐採.
- **Vanilla potion-chain example**: 「水入り瓶 -> 奇妙なポーション -> 強化ポーション -> 延長ポーション」. 奇妙なポーション is the vanilla Awkward Potion rendering; the enhanced/extended names are generic category labels matching the source's generic wording. 力のポーション is used for 力量药水.

## Intentional source-language retention

- Inline code formulas in machines/potion-brewer remain byte-for-byte Simplified Chinese as required: `JDT时间手杖流体消耗 × 2 ÷ 3`, `费用 = 完整400tick费用 × 节省tick ÷ 400`, `256 × JDT时间手杖流体消耗 ÷ 384`. The surrounding prose is translated; 時流の杖 renders 时间手杖.

---

## ja-pages-02

# ja pages-02 — terminology and passages for human review

Unit: `.i18n/out/ja/pages-02.json` (13 pages). Source: `.i18n/units/zh/pages-02.json`. Self-check: PASS, 0 errors, 0 warnings.

## Choices not fixed by the glossary or official tables

- **时间流体 → 時流の液体**: used consistently (also in the heading 製造時間流体 → 時流の液体の製造 and in 時流の液体触媒). This follows the official JDT stem recorded in `ja-terms.md`; confirm against the official JDT fluid string if one exists.
- **原始煤炭 → 原始石炭** (`machines/gel-generator`, feature bullet about Fortune). Not in the glossary or official table; confirm the official JDT raw-coal name. The other raw ore names in the same bullet use official stems: フェリコア、ブレイズゴールド、セレスティジェム、エクリプス合金.
- **核源铁块 → フェリコアブロック** (`docs`, first ore step). Own rendering from the official stem フェリコア + ブロック.
- **矿化凝胶 → 鉱化ゲル** (`machines/gel-generator`, `goo/soil` link text). The visible Chinese text is 矿化凝胶, not the glossary name 岩髓凝胶 → ロックマロウゲル, so the visible text is translated literally; the URL is unchanged.
- **未精炼燃液 / 精炼燃液 → 未精製燃料 / 精製燃料** (`machines/gel-generator`, generic category names following the glossary's …燃料 / 未精製…燃料 pattern).
- **晶簇 → 結晶の塊**, **遗城试验田 → 遺跡の試験区画**, **凝胶工程遗城 → ゲル工学の遺跡**, **克隆体 → クローン** (`docs`, `goo/soil`). Not in the glossary; natural renderings chosen, with 遺跡 used consistently for 遗城.
- **神秘农业 → Mystical Agriculture** (`upgrades/seed-conversion-upgrade`). The mod name is kept in Latin script.
- **普通版 / 高级版 / 顶级版 → 通常版 / 上級版 / アルティメット版** (`upgrades/essence-conversion-upgrade`), following the project's 上級 / アルティメット conventions for upgrade cards.
- **超频 / 降频 / 创造 etc. in prose** are rendered with the glossary card names (オーバークロックアップグレード、アンダークロックアップグレード、クリエイティブアップグレード). In `machines/gel-generator` the supported-upgrade list spells out the full target names, including AEクラフト読み取りアップグレード and 二段階のAE出力アップグレード.

## Fidelity notes

- Link URLs (including the Chinese anchor `/machines/mineral-extractor.html#生产与资源`) are byte-for-byte unchanged; only visible text is translated.
- English-reference-only material was not imported (for example the inline code `jdte:ultimate_overclock_upgrade`, extra scan-interval/cooldown sentences, and the world-placement note attached to the extended gel recipes are absent from the Chinese source and therefore absent from the Japanese).
- The empty intro of `upgrades/underclock-upgrade`, `upgrades/fortune-upgrade`, `upgrades/ae-extraction-upgrade`, `machines/bio-extractor`, `goo/soil`, the empty `sections` objects of the card pages, and the empty body of `docs` › 第一条生产线 are preserved as in the source.

---

## ja-pages-03

# ja pages-03 — review notes

Unit: pages-03. All glossary names and official JDT/AE2/Minecraft names are used verbatim. The following renderings are not covered by the supplied glossary or `.i18n/official/ja.json` and merit a native/official-string check.

## fluids/fuel
- JDT-origin fluid names were rendered by analogy; none appears in the supplied glossary: 多态流体 → **多態性流体** (follows official 多態性触媒 and the sibling pages-04/06 rendering), 烈焰燃液 → **ブレイズエンバー燃料** (official `coal_t2` is ブレイズエンバー), 虚炎燃液 → **ボイドフレイム燃料** (official `coal_t3` is ボイドフレイムコール), 蚀空燃液 → **エクリプスエンバー燃料** (least certain; inferred from the English reference 'Eclipse Ember Fuel'). Confirm against JDT's official `ja_jp` fluid names if available.
- Generic 未精炼燃液 → 未精製燃料; 发电燃液 → 発電用燃料; 催化煤炭 → 触媒化された石炭.
- The short gel names in the refining table (岩髓 / 烬萼 / 垂星 / 晦潮) were expanded to their glossary item names: ロックマロウゲル / エンバーカリックスゲル / スターペンダントゲル / ダスクタイドゲル.

## machines/bio-crusher
- Apotheosis terms are not in the glossary: 神化 → **Apotheosis**, 回响 → **反響**, 幼年 → 幼体, 静音 → サイレント. Check the official Apotheosis `ja_jp` name for Echoing if one exists.
- Draconic Evolution terms are descriptive: 混沌守卫 → カオスガーディアン, 龙心 → ドラゴンの心臓, 同步掉落捕获器 → 同期ドロップ捕捉機構. `FakePlayer` is kept in Latin to match the already-written config-02 output.
- 抢夺升级 / 锋利升级 follow the glossary: ドロップ増加アップグレード / ダメージ増加アップグレード.

## goo/bio-mother-rock
- 荚囊 → **ポッド** (readability choice; not a glossary term), 背甲 → 甲羅, 紫水晶母岩 → 紫水晶の母岩.

## items/eclipsealloy-wrench
- 扳手范围修饰键 → **レンチ範囲修飾キー**; if JDTE's key-binding screen has an established Japanese label, align this term with it.

---

## ja-pages-04

# ja — pages-04 review notes

Unit: `pages-04` (13 pages, 38 sections). Self-check: `PASS pages-04` (0 errors, 0 warnings).

## Non-glossary renderings used in this unit

- **时间流体 → 時流の液体**: followed the official JDT base term recorded in `ja-terms.md` and peer units (pages-02/pages-07).
- **凝胶工程遗城 → ゲル工学の遺跡**, **遗城隐藏箱 → 遺跡の隠しチェスト**: aligned with peer units pages-02/pages-07.
- **合金矿簇 → 合金の原石の塊**, **核源铁块 → フェリコアブロック**, **多态流体 → 多態性流体**: aligned with peer units pages-07/pages-02.
- **折相门 → フェーズゲート**, **水闸 → タイドゲート**, **荧光涂层 → 発光コーティング** (`goo` intro): 折相门 and 荧光涂层 are not glossary entries. フェーズゲート is a provisional coinage built on glossary フェーズブロック; タイドゲート is the glossary name for 潮幕水闸. Native-speaker check welcome.
- **核源铁块 → フェリコアブロック**: inferred from official フェリコアインゴット and peer usage; no direct official block entry was supplied.

## Technical / UI wording to verify

- **AE2 section (`time/time-accelerator#AE2-Grid-加速`)**: 分子装配室 → 分子組立機, 合成 CPU → クラフトCPU, Grid → グリッド, 完整 Grid 模式 → フルグリッドモード. The lifecycle phase names (Server Start / Level Start / Level End / Server End), `IGridTickable`, `jdte-ae`, AE2 19.2.17+, 1024x/1023/4096 are kept as in the source. Please confirm 分子組立機 / クラフトCPU against the project's AE2 Japanese convention.
- **Goo network UI labels**: 加速 → 加速 (Boost), 同类继承 → 「同種継承」, 输入配料 → 入力配合, 汇流节点 → 合流ノード, 定位 → 位置特定, 输出策略 → 出力戦略, 顺序输出/优先级输出 → 順序出力/優先度出力. These are consistent in-unit but are provisional renderings of the Chinese UI labels and may need matching to the mod's actual ja_jp GUI strings.
- **高速锯木工厂 → 高速製材工場**, 原木仓/成品仓 → 原木チェスト/完成品チェスト, 当刻预算 → そのティックの予算: descriptive renderings; no glossary entry exists.
- **超频/降频** in prose are rendered with the full glossary card names オーバークロックアップグレード / アンダークロックアップグレード where the source uses them as installable upgrades.

## Source ambiguity retained

- `upgrades/ultimate-essence-conversion-upgrade#在温室中使用`: 「三个等级共享每台机器一张卡的限制」 is rendered literally as 「三つの等級は、機械一台につきカード一枚という制限を共有します」. The source does not explicitly name which three tiers share the limit (likely the three tiers of the essence-conversion upgrade).

---

## ja-pages-05

# Japanese (ja) pages-05 — review notes

All structural checks pass (`PASS pages-05`, 0 errors, 0 warnings). The following renderings are consistent project coinages rather than glossary entries and merit a terminology check:

- `goo/rockmarrow-goo` title 矿化凝胶与矿物母岩 → 「ロックマロウゲルと鉱物母岩」: uses the glossary item name for the page subject instead of a literal 鉱化ゲル title. Generic prose keeps 鉱化ゲル for 矿化凝胶.
- JDT fluids: Time Fluid → 「時流の液体」 and Experience Fluid → 「経験値の液体」 (aligned with the official 時流の液体 and the existing config-01 translation). Portal Fluid → 「ポータル流体」 is an own rendering.
- JDT material blocks not present in the glossary: 核源铁块 → 「フェリコアブロック」, 烈焰金块 → 「ブレイズゴールドブロック」, 蚀空合金块 → 「エクリプス合金ブロック」, following official JDT ingot/block naming patterns.
- Other non-glossary link terms: 催化煤炭 → 「触媒石炭」, 凝胶工程遗城 → 「ゲル工学の遺跡」, 合金矿簇 → 「合金の原石の塊」, 粗矿 → 「原石」, 晶簇 → 「結晶クラスター」.
- Mineral Extractor role fluids: 时运角色流体 → 「幸運ロール流体」, 加速角色流体 → 「加速ロール流体」; 结算 → 「精算」 (aligned with config-01).
- `extended/extended-upgrade` table: the eight JDT source rows literally labelled `T2` are rendered with the exact glossary names plus 「（T2）」 (e.g. 「発展型クリック機（T2）」) to retain the source designation and its digit.

---

## ja-pages-06

# Japanese pages-06 — terminology and passages for human review

- **时间流体 → 時流の液体**: not a standalone entry in the glossary. Derived from official JDT `時流の杖` / `時流の液体触媒` and the base term `時流の液体` recorded in `ja-terms.md`. Used consistently in Fluid Mixer and related pages.
- **多态流体 → 多態性流体**: not in the glossary. Formed from official `多態性触媒` (`justdirethings:polymorphic_catalyst`). Used in Fluid Mixer, Pattern Goo and Special Goo Fluids.
- **Mekanism machine names**: `化学灌注机` → `ケミカルインフューザー` (Chemical Infuser), `颜料混合机` → `顔料混合機`. These names are outside the supplied glossary; confirm against preferred Mekanism `ja_jp` strings if available.
- **精炼燃液 → 精製燃料**: generic refined fuel in the Fluid Mixer link. Specific fuel names follow the glossary (`…燃料`); confirm whether a fixed generic UI term is preferred.
- **Productive Bees terms**: `生命流体蜜蜂` → `生命流体ミツバチ`, `生命蜜脾` → `生命流体のハニカム`, `蜂蜡` → `蜜蝋`, `授粉方块` → `受粉用ブロック`. No official names were supplied for these; check against Productive Bees `ja_jp` if available.
- **Generic category/prose wording**: `功能凝胶流体` → `機能性ゲル流体`; `材质` / `材质复原` → `テクスチャ` / `テクスチャの復元`; `围困/退磁/消音模式` → `封じ込め/消磁/消音モード`.
- **Ambiguous source passage (`fluids/special`)**: `纹铸凝胶可以带着材质样本混合` rendered as `紋鋳ゲルは、テクスチャのサンプルを保持したまま混合することもできます`. The reading is that Pattern Goo can be mixed while retaining its texture sample.
- **Compressed source passage (`machines/fluid-mixer`)**: `再送入扩展凝胶发生器精炼燃液` rendered as `拡張型ゲル生成機へ送って精製燃料を作ります`. The reading is that the Extended Gel Generator refines the fuel.

---

## ja-pages-07

# Japanese (ja) translation notes — pages-07

Scope: `.i18n/out/ja/pages-07.json` (12 pages). The required checker reports PASS with 0 errors and 0 warnings.

## Items for human review

- **JDT fluid names not present in the glossary.** 时间流体 is rendered as **時流の液体**, following the official JDT wording recorded in `.i18n/notes/ja-terms.md`. 多态流体 is rendered as **多態性流体** by analogy with the official `多態性触媒`; JDT 传送流体 is rendered as **ポータル流体** (English reference: Portal Fluid). The latter two were not verified against an official `ja_jp` string.
- **Clone Module UI labels are provisional.** 接管 → **憑依**, 回本体 → **本体へ戻る**, 录制 → **記録**, 回收 → **回収**, 循环记忆芯片 → **メモリーチップをループ**, 运行劳工模块 → **労働モジュールを実行**. These should be matched to the actual in-game `ja_jp` labels if they exist.
- **Productive Bees names.** 资源蜜蜂 is rendered as the mod name **Productive Bees**; 生命流体蜜蜂 → **生命流体ミツバチ**, 生命蜜脾 → **生命ハニカム**, 蜂蜡 → **蜜蝋**, 离心机 → **遠心分離機**. These terms are not in the glossary and need checking against the mod localization.
- **JDT base blocks.** 核源铁块 / 烈焰金块 / 蚀空合金块 are rendered **フェリコアブロック / ブレイズゴールドブロック / エクリプス合金ブロック**, derived from the official ingot names; they are not listed in `.i18n/official/ja.json`.
- **Base machine names absent from the glossary.** 生命提取器 → **生命抽出機**, 灌注机 → **注入機**, 流体发送器 → **流体送信機**, 生物粉碎机 → **生物粉砕機**. These follow the documented tier names but the unqualified base names are not listed.
- **温室矩阵** is rendered **温室マトリクス** (standalone JDTE-Matrix add-on; not in the glossary).

---

## ja-pages-08

# ja — pages-08 review notes

Output: `.i18n/out/ja/pages-08.json` (13 pages, 107 leaf strings; all source keys, anchors, placeholders, inline code, links and table shapes preserved). Self-check: `node tools/i18n/checks.mjs ja pages-08` → PASS, 0 errors, 0 warnings.

## Conventions applied

- Item/block/upgrade names use `.i18n/glossary/ja.md` verbatim; source shorthand in upgrade tables is expanded to the full target name (e.g. 超频 → オーバークロックアップグレード).
- Time Fluid → 「時流の液体」 (official JDT wording, consistent with peer config/page units). Crystal growth follows the machine name クリスタル育成機; 晶芽 → 「結晶の芽」, 晶簇 → 「結晶クラスター」 (aligned with peer pages-05/09).
- 矿化凝胶 → 「鉱化ゲル」 (generic category, aligned with peer pages-02/05/09; the specific item 岩髓凝胶 is ロックマロウゲル). 多态流体 → 「多態性流体」 (aligned with peer pages-06/09).
- Style alignment with finished peer units: tick → 「ティック」, default → 「デフォルト」, mob → 「モブ」, AE2 wireless access point → 「ワイヤレスアクセスポイント」, Greenhouse Matrix → 「温室マトリクス」. Word numerals in the source use Japanese words/kanji, not new digits.
- 旧存档里的扩展升级仍可转换兼容机器 was read as “the old Extended Upgrade can still be used to convert compatible machines”, matching peer pages-05.

## Items for human review

- **AE2 晶体催生器 → 「AE2の成長加速器」** (`machines/crystal-incubator`, 运行参数). Not in `.i18n/official/ja.json`; chosen to match peer config-03. Confirm against the official AE2 `ja_jp` block name (possibly 結晶成長加速器 / クリスタル成長加速器).
- **温室矩阵控制器 → 「温室マトリックスコントローラー」** (`upgrades/ae-output-upgrade`). Not in the glossary; a rendering of the standalone JDTE-Matrix controller name. Confirm the preferred official/community form (マトリクス vs マトリックス, コントローラー vs 制御器).
- **経験値流体** (`extended/extended-machines`). Generic, non-glossary term; aligned with peer pages-03/config-02, while peer pages-05 uses 「経験値の液体」 for the fluid. No glossary conflict, but the project may want one form globally.
- **Just Dyna Things Echoing Budding の補填表現** (`machines/crystal-incubator`, 运行参数): 「標準的なFEと時流の液体を一回分ずつ、対象へ正確に補填します」. The source phrase 母岩缺少的一次标准 FE 和时间流体 is terse; “one standard portion each” is the reading used. A technical/native check is welcome.

---

## ja-pages-09

# ja pages-09 — human review notes

Unit: `.i18n/units/zh/pages-09.json` → `.i18n/out/ja/pages-09.json` (13 pages). Self-check: PASS, 0 errors, 0 warnings.

The following renderings are not in the glossary or official name table. They are consistent within this unit and, where possible, aligned with the other ja page units.

## Ruins lore names (invented proper nouns)
- 破穹培养院 → **破穹培養院** (Overworld conservatory).
- 熔胶铸炉 → **溶融ゲル鋳造炉** (Nether gel foundry).
- 折相星仪 → **フェーズ・オーラリー** (End orrery; `折相` follows glossary `phase_block` → フェーズブロック).
- 遗城 → **遺跡都市**; supporting scenery terms: 沈殿タンク, 煙突塔, 星の環, 目盛り盤, 結晶台, 観測台, 高廊 → 高い回廊. These flavor names have no official or peer precedent.

## Fluids not listed in the glossary
- 时间流体 → **時流の液体** (official JDT stem; also used throughout peer ja pages and config-01).
- 多态流体 → **多態性流体** (follows official `polymorphic_catalyst` → 多態性触媒; matches peer pages).
- 培养流体 → **培養流体** (not attested in peer outputs; 培養液 was an alternative).
- 燃液 → **燃料** in generic prose; link text 精炼燃液 → **精製燃料** and 功能凝胶流体 → **機能ゲル流体** match peer link usage.

## Productive Bees and vanilla-adjacent names
- 高级蜂箱 → **上位の巣箱** (the source gives no registry ID; an invented tier name such as 発展型養蜂箱 was avoided).
- 开花的流体 → **開花流体**; 生命蜜脾 → **生命ハニカム**; 蜜蜂 → **ミツバチ**; 蜂蜡 → **蜜蝋**.
- Vanilla-style renderings used: 蜂蜜脾 → ハニカム, 蜜脾块 → ハニカムブロック, 蛙明灯 → フロッグライト, 山羊角 → ヤギの角, 可疑炖菜 → 怪しげなシチュー, 猫礼物 → ネコの贈り物, 熊猫黏液球 → パンダのスライムボール. The last three/four are not glossary entries and were not verified against an official mod lang file.

## Energy Transmitter integration terms
- 聚合注入器 → **融合注入機** (Draconic Evolution fusion injector; no official ja name was available for checking).
- 能源磁盘 → **エネルギーディスク**; 匹配 NBT 按钮 → **「NBT を照合」ボタン** (UI label wording is a guess).
- Mod names Draconic Evolution, Applied Flux and Jade are left in Latin script, as in peer ja units.
- 红石时钟 is translated as **レッドストーンクロック** (technical redstone clock), not as the Minecraft item 時計; a substring-only glossary audit may flag 时钟 → 時計 here.

---

## ja-terms

# Japanese (ja) terminology notes — JDT Extras documentation

Scope: `.i18n/out/ja/names.json` (238 JDTE item names) and `.i18n/out/ja/materials.json` (118 external material names). Simplified Chinese was the semantic source; English names were used only to disambiguate.

## 1. Names taken verbatim from official translations

### Minecraft: Java Edition (`ja_jp`)

- **All 66 `minecraft:*` materials** in `materials.json` use the official Java Edition `ja_jp` item/block strings, taken from the vanilla language data mirrored by `misode/mcmeta` (`1.21.4-assets`, `assets/minecraft/lang/ja_jp.json`). These are in-game names, not literal renderings.
- Notable non-literal or easily mistranslated forms: `redstone` → **レッドストーンダスト** (the in-game item name; the shorter レッドストーン is not the official item string), `experience_bottle` → **エンチャントの瓶**, `quartz` → **ネザークォーツ**, `lodestone` → **ロードストーン**, `lead` → **リード**, `clay_ball` → **粘土玉**, `hay_block` → **干草の俵**, `glow_ink_sac` → **輝くイカスミ**, `grindstone` → **砥石**, `rooted_dirt` → **根付いた土**, `tinted_glass` → **遮光ガラス**, `red_stained_glass` → **赤色の色付きガラス**, `polished_andesite` → **磨かれた安山岩**, `golden_apple` → **金のリンゴ**, `golden_carrot` → **金のニンジン**, `water_bucket` → **水入りバケツ**, `diamond_pickaxe` → **ダイヤモンドのツルハシ**, `iron_hoe` → **鉄のクワ**.
- Vanilla terminology reused in JDTE renderings: Wither **ウィザー**, Ender Dragon **エンダードラゴン**, Elder Guardian **エルダーガーディアン**, spawn eggs **…のスポーンエッグ**, torch **松明**, lightning rod **避雷針**, apple **リンゴ**, bucket **…入りバケツ**; enchantment names Fortune **幸運**, Looting **ドロップ増加**, Sharpness **ダメージ増加** (used in `fortune_upgrade`, `looting_upgrade`, `sharpness_upgrade`).

### Just Dire Things (official `ja_jp`)

- Source: the official JDT language file supplied for this task (`D:/mc-mod/JustDireThings-1.21.1/.../src/main/resources/assets/justdirethings/lang/ja_jp.json`; 483 keys) and the lead's `.i18n/official/ja.json` lookup. The upstream `Direwolf20-MC/JustDireThings` `main` file was also read and agreed on every value used.
- **All 42 `justdirethings:*` materials** use the official value verbatim (the 42 non-null JDT rows in `.i18n/official/ja.json`). This includes the official, sometimes non-literal, names: `blazegold_ingot` **ブレイズゴールドインゴット**, `ferricore_ingot` **フェリコアインゴット**, `celestigem` **セレスティジェム**, `eclipsealloy_ingot` **エクリプス合金インゴット**, `eclipsealloy_paxel` **エクリプス合金のパクセル**, `coal_t2` **ブレイズエンバー**, `coal_t3` **ボイドフレイムコール**, `gooblock_tier1..4` **プリモジェル浸食体 / ブレイズブルーム浸食体 / ボイドシマー浸食体 / シャドウパルス浸食体**, `time_wand` **時流の杖**, `time_crystal` **タイムクリスタル**, `portalgun_v2` **発展型ポータルガン**, `energytransmitter` **エネルギー送信機**, `experienceholder` **経験値貯蓄機**, `fluid_canister` **液体用容器**, `pocket_generator` **携帯用発電機**, `machinesettingscopier` **機械設定コピー機**, `generatort1` **基本型固体燃料発電機**, `generatorfluidt1` **基本型液体燃料発電機**, and the official colon forms `鍛冶型:…` and `アップグレード:…`.
- Official JDT base terms reused inside JDTE renderings (the JDTE item itself has no official key): **クリック機 / ブロック破壊機 / ブロック設置機 / 交換機 / ドロッパー / センサー / 液体収集機 / 液体配置機 / 固体燃料発電機 / 液体燃料発電機 / 経験値貯蓄機 / 時流の杖 / ポータルガン / 携帯用発電機 / 燃料用容器 / ポーション用容器 / エネルギー送信機 / アイテム収集機 / 機械設定コピー機 / エクリプス合金のレンチ / 時流の液体**. Official JDT uses **液体** (not 流体) in its machine names and **発展型** for Advanced/T2; both are preserved where they come from the official name.

### Applied Energistics 2 (official `ja_jp`)

- Source: official AE2 file supplied for this task (`D:/mc-mod/Applied-Energistics-2-main/src/main/resources/assets/ae2/lang/ja_jp.json`); also matched the upstream `AppliedEnergistics/Applied-Energistics-2` `main` file.
- **All 6 `ae2:*` materials** use the official value verbatim: `calculation_processor` **演算プロセッサ** (not 計算), `export_bus` **MEエクスポートバス**, `import_bus` **MEインポートバス**, `pattern_provider` **MEパターンプロバイダー** (official `block.ae2.pattern_provider`), `speed_card` **加速カード** (official string; the English reference in our source files says Speed Card), `wireless_receiver` **無線受信機**.

### Mystical Agriculture (official repository `ja_jp`)

- Source: official repository `BlakeBr0/MysticalAgriculture`, branch `26.1`, `src/main/resources/assets/mysticalagriculture/lang/ja_jp.json`. The three material names use its official item strings: `inferium_essence` **インフェリウムのエッセンス**, `prosperity_seed_base` **プロスペリティの基底種**, `prosperity_shard` **プロスペリティの欠片**. The word **エッセンス** is also used for JDTE's 精华.

### Just Dyna Things

- The upstream repository `DevDyna/JustDynaThings` (branches `26.1`, `21.1`, `dev`) contains only `en_us`, `pt_br` and `zh_cn` language files; no official `ja_jp` was found. `justdynathings:eclipse_alloy_solar_panel` → **エクリプス合金ソーラーパネル** is therefore an own rendering, built from official JDT **エクリプス合金** + **ソーラーパネル**.

## 2. Own renderings and conventions (JDTE originals)

No official JDTE Japanese localization was supplied, and none of the consulted official files covers JDTE's own names; every value in `names.json` is a proposed JDTE rendering, not an official in-game string.

- **Tiers.** For machines: 初级 → **基本型**, 高级 → **発展型**, 扩展 → **拡張型**, mirroring official JDT's 基本型/発展型. Extended machines use 拡張型 as the tier label instead of stacking prefixes (e.g. `extended_clicker` → 拡張型クリック機, `extended_block_breaker` → 拡張型ブロック破壊機, `extended_fluid_collector` → 拡張型液体収集機, `extended_generator` → 拡張型固体燃料発電機, `extended_experience_holder` → 拡張型経験値貯蓄機). For upgrade cards and components: 高级 → **上級** (e.g. `advanced_ae_output_upgrade` → 上級AE出力アップグレード, `advanced_consciousness_core` → 上級意識コア); 顶级 → **アルティメット** (`ultimate_capacity_upgrade`, `ultimate_time_wand` → アルティメット時流の杖, `ultimate_portal_gun` → アルティメットポータルガン).
- **升级 / 扩展升级.** 升级 → **アップグレード** throughout; `extended_upgrade` → **拡張アップグレード**. `upgrade_storage` → アップグレードストレージ, advanced → 上級アップグレードストレージ.
- **凝胶 / 流体.** 凝胶 → **ゲル** everywhere in JDTE originals (`life_goo` → 生命ゲル, `glow_goo_brush` → 発光ゲルブラシ, …). JDTE's 流体 → **流体** (`流体アップグレード`, `流体送信機`, `大型流体タンク`, `生命流体`, `…ゲル流体`). Buckets follow the official …入りバケツ pattern (`生命流体入りバケツ`, `ロックマロウゲル流体入りバケツ`). Official JDT `浸食体` is kept only for the four official JDT materials, not extended to JDTE's own goo items.
- **Official JDT stems inside JDTE fluids.** `blazebloom` → **ブレイズブルーム**, `voidshimmer` → **ボイドシマー**, `shadowpulse` → **シャドウパルス**, `primogel` → **プリモジェル**. JDTE fluid names add ゲル + 流体 (e.g. ブレイズブルームゲル流体); `primogel_goo_fluid_source` is **プリモジェル流体** to avoid the stutter プリモジェルゲル.
- **Invented proper nouns (katakana, following official JDT's transliteration habit).** `rockmarrow` → **ロックマロウ**, `embercalyx` → **エンバーカリックス**, `starpendant` → **スターペンダント**, `dusktide` → **ダスクタイド**, `ashbloom gold` → **アッシュブルームゴールド**, `starprism` → **スタープリズム**, `tide-etched alloy` → **タイドエッチド合金**, `flintvein` → **フリントヴェイン**, `scarlet ember` → **スカーレットエンバー**, `starcrown` → **スタークラウン**, `dusk eclipse ember` → **ダスクエクリプスエンバー**. These stems are reused consistently in goo, soil, raw ore/raw cluster, ingot/block and fuel families.
- **Raw ores and fuels.** Raw items use official JDT/Minecraft pattern **…の原石** (`ロックヴェイン鉄の原石`, `フリントヴェインコールの原石`, …); raw clusters use **…の原石の塊** (modelled on official アメジストの塊). Ingots/blocks use official JDT pattern **…インゴット / …ブロック** (`アッシュブルームゴールドインゴット`, `タイドエッチド合金ブロック`). Refined and unrefined fuels follow official JDT **…燃料 / 未精製…燃料** (`フリントヴェイン燃料`, `スカーレット燃料`, `スタークラウン燃料`, `ダスクエクリプス燃料` and 未精製 forms).
- **Generic vocabulary.** 创造 → **クリエイティブ** (upgrade, solar panel, energy cell); 时运/抢夺/锋利 use official enchantment words as noted above; 太阳能板 → **ソーラーパネル** (`集光 / 特異点 / 恒星核融合 / 次元崩壊 / クリエイティブ`); Agent nouns use established Japanese technical words (**プロセッサ**, **コントローラー**, **モジュール**, **ターミナル**); machines end in **機 / 器 / 装置** as natural (粉砕機, 抽出機, 生成機, 発電機, 加速器, 安定器, 混合機, 凍結器, 抑制器, 遮断器, 梱包機, 育成機, 醸造機). 形态 → 形態, 地貌 → 地形, 荧光 → 発光, 寄生 → 寄生. 纹铸 is coined as **紋鋳** (`紋鋳ゲル`, `紋鋳復元ゲル`, `紋鋳階段`). `phase_block` → **フェーズブロック**, `tide_gate` → **タイドゲート**, `warm_light_torch` → **暖光の松明**, `clone_chamber` → **クローン培養チャンバー**, `goo_terminal` → **携帯ゲルターミナル**, `mineral_survey` → **鉱物調査記録**, `time_multitool` → **多機能時流ツール**, `time_fluid_catalyst` → **時流の液体触媒**.
- **Fumo dolls.** Treated as personal names; katakana readings are provisional: `xingye_fumo` → **シンイエのぬいぐるみ**, `cainiaoyo_fumo` → **ユンユーワンのぬいぐるみ**, `maiqilin_fumo` → **マイチーリンのぬいぐるみ**.
- Orthography: no spaces in item names; full-width katakana with ー (long-vowel mark) where required; Japanese shinjitai only (e.g. 鉄, 鉱, 発, 拡, 張, 鋳, 髄 avoided in favour of katakana proper nouns); registered IDs unchanged; no tier digits added. `AE` is kept half-width and joined directly to Japanese (AE出力アップグレード).

## 3. Official name not verified — human review

- **`materials.json`: 1 entry** — `justdynathings:eclipse_alloy_solar_panel` (no official `ja_jp` found; proposed エクリプス合金ソーラーパネル). All other 117 material entries come from official files named above.
- **`names.json`: all 238 entries are unverified as official names** — none has a same-ID key in the official JDT `ja_jp` file, and no official JDTE `ja_jp` was available. They are consistent proposals only. Highest-risk items for a native-speaker/terminology review:
  - Fumo proper names: `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` (readings/spelling of personal names).
  - Coined material stems and their whole families: `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `ashbloom_gold_*`, `starprism_*`, `tide_etched_alloy_*`, `flintvein_*`, `scarlet_*`, `starcrown_*`, `dusk_eclipse_*` — in particular ロックマロウ, エンバーカリックス, タイドエッチド合金, and the 原石の塊 cluster pattern.
  - New machine/device coinages: `basic/advanced/extended_glue_activator` (粘着活性機), `advanced/extended_gel_generator` (ゲル生成機), `advanced/extended_infusion_machine` (注入機), `advanced/extended_bio_crusher` (生物粉砕機), `advanced/extended_bio_extractor` (生物抽出機), `bio_factory` (バイオ工場), `crystal_incubator` (クリスタル育成機), `factory_packer` (工場梱包機), `range_blocker` (範囲遮断器), `time_freezer` / `extended_time_freezer` (時間凍結器), `mineral_survey` (鉱物調査記録), `time_multitool` (多機能時流ツール), `pattern_goo` / `pattern_restore_goo` / `sampled_stairs` (紋鋳…), `phase_block`, `tide_gate`.
  - The tier prefixes **上級** / **アルティメット** on upgrade cards and **拡張型** on Extended machines are project conventions, not official JDT wording; `extended_generator` / `extended_fluid_generator` intentionally use official 固体燃料発電機 / 液体燃料発電機 rather than a literal rendering of 煤炭发电器 / 燃液发电器.
  - `justdirethings`-style official spellings were not available for JDTE's 時流 compounds: `time_fluid_catalyst`, `time_multitool`, `ultimate_time_wand` combine official 時流の液体 / 時流の杖 with JDTE wording and merit a consistency check.

---

## ja-ui

# Japanese (ja) UI notes — .i18n/out/ja/ui.json

Scope: interface string table `ui` (188 keys). Source of truth: `.i18n/units/zh/ui.json`; English reference used only as auxiliary. Self-check: `node tools/i18n/checks.mjs ja ui` → `PASS ui` (0 errors, 0 warnings).

## Terminology decisions

- **传送流体 → ポータル流体**. Not listed in `.i18n/glossary/ja.md`; chosen from the JDT term ポータルガン and matching the concurrent ja `config-*` / `pages-*` outputs.
- **时间流体 → 時流の液体**. Official JDT stem recorded in `.i18n/notes/ja-terms.md` (cf. 時流の杖, 時流の液体触媒); matches the concurrent ja outputs.
- **Stat labels** were aligned with the concurrent ja pages: 高级 → 発展型, 扩展 → 拡張型, 初级 → 基本型; 生存等级 → サバイバル用; 产物槽 → 産物スロット; 矿物清单 → 鉱物調査記録; 清单槽 → 調査記録スロット.
- **普通单次 → 通常の落雷一回あたり** (context: 帯電避雷針, cf. the page table 落雷一回あたり). The kanji 一 is a word numeral, not an Arabic digit.
- **神秘农业 → Mystical Agriculture** (mod name kept in Latin script; no Japanese name is given in the glossary).

## Fragment wording for fixed template order

- `↑ 查看${title}使用说明` is rendered as `↑ 参照：${title}の使い方` via 查看 → `参照：` and 使用说明 → `の使い方`. Both fragments only occur in this link.
- Counter fragments after numbers: 个物品 → `個のアイテム`, 种流体 → `種類の流体`, 个相关条目 → `件の関連項目`, 项 → `件`, 档 → `段階`, 步 → `ステップ` (e.g. `238 個のアイテム · 20 種類の流体`, `4 段階`, `6 ステップ`).

## For human review

- **装饰玩偶**: translated literally from zh as `装飾用のぬいぐるみ`. The EN reference expands this fallback summary into a whole instruction about enabling `showFumoDolls`; that instruction is absent from the zh baseline, so it was not added. Confirm whether ja should stay literal or mirror the EN expansion.
- **中文文档 / 输入中文名称**: localized as `ドキュメント` and `名前、登録ID、設定キーを入力` (EN also drops “Chinese”); confirm that describing the ja site simply as ドキュメント is preferred over 日本語ドキュメント or a literal 中国語ドキュメント.

---

## ko-config-01

# ko config-01 검토 메모

출력: `.i18n/out/ko/config-01.json` — 11개 섹션, 96개 옵션, 설명 57개, 툴팁 1개. 중문 원문의 섹션·옵션 키와 필드 구성을 그대로 유지했다.
자체 점검: `node tools/i18n/checks.mjs ko config-01` → PASS (0 errors, 0 warnings).

## 이번 수정
- `server/clones.lifePerSecond`: 중문 「维生流体消耗（mB/秒）」를 「생명 유체 소비(mB/초)」로 옮겼다. pages-07의 클론 배양·생명 유지 설명과 영문 참고("Life Fluid per second")가 모두 배치된 클론이 `생명 유체`를 소비한다고 밝히므로, 별도 유체명처럼 읽히는 「생명 유지 유체」 대신 용어집의 `생명 유체`를 사용했다. `energyPerSecond`의 「维生能耗」는 「생명 유지 에너지 소비」로 유지했다.

## 사람 확인 필요
- `common/aeOutput`: 중문은 「AE 返回升级」이지만 용어집의 `ae_output_upgrade` 표기(「AE 출력 업그레이드」)로 통일했다. 옵션명 「返回间隔」은 「반환 간격」으로 옮겼다.
- `ultimateTimeWandBaseCostMultiplier.desc`: 영문 원문 "Ultimate Time Wand base multiplier cost multiplier"가 의미 중복으로 불명확해 「궁극의 시간 지팡이의 기본 비용 배율」로 옮겼다. 원 소스 의도 확인이 필요하다.
- `common/bioFactory.processFluidPerCycle`: 외부 모드명 `Productive Bees`는 고유명사로 보고 라틴 표기를 유지했고, 「开花流体」는 「개화 유체」로 옮겼다.
- 기계·업그레이드·유체 명칭은 `.i18n/glossary/ko.md` 표기를 그대로 사용했다: 기본/고급/확장형 고급 시간 가속기, 궁극의 시간 지팡이, AE 출력/AE 가속 업그레이드, 오버클럭/크리에이티브 업그레이드, 필터/범위/약탈 업그레이드, 에너지 양조 업그레이드, 전리품 제조기, 광물 추출기, 고급 물약 양조기, 바이오 공장, 생명 번식기, 점액 생성기, 다기능 시간 도구.

---

## ko-config-02

# ko — config-02 review notes

Output: `.i18n/out/ko/config-02.json` — 11 sections, 86 options, 62 descriptions and 2 tooltips, with every key and option field matching the Simplified Chinese source.
Self-check: `node tools/i18n/checks.mjs ko config-02` → `PASS config-02` (0 errors, 0 warnings). The refreshed glossary was re-read: this unit mentions no experience-holder item, so the 저장소/저장기 correction does not change any output string; no `저장기` remains.

## Items for human review

- **Fluid and effect names outside the glossary** — 传送流体 → 포탈 유체, 经验流体 → 경험치 유체, 时间流体 → 시간 유체, and 粒子 → 파티클. 포탈 유체 and 경험치 유체 agree with the existing Korean `pages-05` output; 시간 유체 agrees with `config-01`/`config-03`. 파티클 is the community loanword (vanilla Korean uses 입자); confirm the preferred register.
- **External proper nouns** — Draconic Evolution and Applied Flux are left in Latin as mod proper names; 混沌守卫 → 카오스 가디언; 假玩家 → 가짜 플레이어. None is in the refreshed glossary or `official/ko.json`; a native check against Korean Draconic Evolution/Applied Flux usage is welcome.
- **Server-authoritative wording** — 服务器权威 is rendered as 서버 권위 방식의 (for example, 서버 권위 방식의 옵션입니다). This preserves the technical concept; a looser administrative phrasing is possible if preferred.
- **English in-source comments translated interpretively** — `baseWorkRate` → 경과한 틱마다 속도 배율에 따라 누적되는 배양 작업량; `maxEntities` → 각 루트 엔티티에 탑승한 엔티티들의 트리 구조까지 포함; `sourceChangeRetries` → 상한 내에서 재포착을 시도하는 횟수; `maxAxis`/`maxVolume` → 절대 안전 상한; `playerChargeMaxCallsPerItem` → 호출당 수신량이 제한된 장비. Word numerals were kept as words: 이의 거듭제곱, 네 배, 하나, 하나씩, 한 번, 두 번, 한 장, 하나당.
- **Generic fluid tanks are not the fluid-canister item** — 传送流体罐 and 流体罐容量 describe built-in tanks and are rendered 포탈 유체 탱크 / 유체 탱크, not the glossary item `justdirethings:fluid_canister` → 유체 용기. A raw substring scan therefore flags those two fields as false positives.

## Consistency notes

- Glossary names used verbatim: 궁극의 포탈 건, 바이오 분쇄기 / 고급·확장형 바이오 분쇄기, 용량 업그레이드, 오버클럭 업그레이드, 범위 업그레이드, 발전기 업그레이드, 날카로움 업그레이드, 약탈 업그레이드, 생명 합성조, 생명 유체, 고급 에너지 전송기, all four solar-panel tiers, 기본/고급/확장형 고급 시간 가속기, 시간 정지기/확장형 시간 정지기, and all three 후모 인형 names.
- Shared `server/timeAccelerator` labels follow the sibling `config-03` wording: 스케줄링, 렉, 읽기 전용, 1-60초, 전용 또는 원격 서버. 반경 follows `config-01`/`config-03` instead of 반지름.
- Source digits are preserved field by field; English word numerals (two, four) and Chinese word numerals (一, 两, 四) are rendered as Hangul words, not digits.

## 2026-12-22 update

- `common/factoryPacker.baseRadius.desc`: "powers of two" is now rendered 「범위 업그레이드를 설치할 때마다 두 배씩 곱해집니다」 so the source word numeral stays a word and no digit is introduced.
- Parentheses were normalized to the attached Korean form (「용량(FE)」, 「수리 주기(틱)」), matching `config-01` and the rendered pages; spacing only, no wording changes.
- Re-ran `node tools/i18n/checks.mjs ko config-02`: PASS (0 errors, 0 warnings).

---

## ko-config-03

# ko config-03 검토 메모

출력: `.i18n/out/ko/config-03.json` — 11개 섹션, 91개 옵션, 설명 52개, 툴팁 2개. 중문 원문의 키·필드 구조를 그대로 유지했다.
자체 점검: `node tools/i18n/checks.mjs ko config-03` → PASS (0 errors, 0 warnings).

## 이번 수정
- 「退磁」를 「감자」로 옮긴 오역을 「탈자화」로 수정했다. `demagnetizationEnergyPerTick`의 이름·설명과 `mekanismIntegration`의 이름·설명에 반영했다.
- 「AE2 Growth Accelerators」는 AE2 한국어 명칭인 「성장 가속기」로 옮기고, 원문에 없는 「수정」을 제거했다 (`regularGrowthAcceleratorsAt8x`).
- 「高生命值边际损耗」의 이름을 「높은 생명력 구간 한계 손실」로 다듬었다.
- 괄호 앞 공백을 붙여쓰기로 통일해 config-01 및 렌더링된 문서와 맞췄다.
- `Mystical Agriculture`, `Mekanism`, `MekaSuit`, `Just Dyna Things`, `randomTick` 등 고유명사·식별자는 라틴 표기를 유지했다.

## 사람 확인 필요
- `regularGrowthAcceleratorsAt8x.desc`의 "ordinary budding blocks"가 바닐라 발아 블록(자수정 모암)을 뜻하는지, JDTE 모체암을 뜻하는지 확인이 필요하다. 현재는 「일반 모체암 블록」으로 옮겼다.
- 생명 추출기 관련 표기: config-03은 「생명력」을 쓰고 pages-08은 「체력」을 쓴다. 문서 전체에서 어느 쪽으로 통일할지 확인이 필요하다.
- 「탈자화」가 한국 모드 커뮤니티에서 통용되는 표기인지 확인을 권장한다.

---

## ko-meta

# ko — releases / summaries review notes

Scope: `.i18n/out/ko/releases.json` (31 version keys) and `.i18n/out/ko/summaries.json` (22 entry keys). Simplified Chinese was the semantic source; English was used only to disambiguate. No Han characters and no added digits.

## Terminology aligned with existing ko units

- 凝胶工程手记 → 점액 공학 수첩; 凝胶 → 점액; 寄生凝胶 → 기생 점액; 四档凝胶 / 四档 → 네 등급의 점액 / 네 등급 (matches `pages-02`, `pages-09`).
- 遗城 / 遗迹 → 유적 (matches `pages-09` ruins page: 세 차원의 유적, 각 유적).
- 分身 → 클론; 记忆芯片 → 메모리 칩; 劳工模块 → 노동 모듈 (matches `pages-07` clone page section title 노동 모듈).
- 引雷针 → 피뢰침; 带电引雷针 → 충전된 피뢰침; 生物提取机 → 바이오 추출기; 样板 → 패턴; 铁砧 → 모루; 工作台 → 제작대.
- 便携凝胶终端 → 휴대용 점액 터미널, 凝胶网络控制器 → 점액 네트워크 컨트롤러: the glossary names, used in full in the terminal/controller summaries where the source says 凝胶控制器／涂层网络.

## Items needing human confirmation

1. `memory_chip` summary keeps the count **네 개의 녹화** (four recordings). The Chinese summary string only says 录制动作; the figure comes from the clone page (네 개의 녹화 슬롯) and the English reference. Remove it if the summary must stay strictly inside the Chinese string.
2. `0.6.5.9` — 与 Sunwell 同时修改闪电音效 rendered as a mod-vs-mod conflict: *Sunwell과 동시에 번개 사운드를 수정할 때 발생하던 시작 시 크래시*. Read as “both mods patch the lightning sound”, not as a player action.
3. `0.6.6.0` — 单屏输出仓 rendered 단일 화면 출력함 (all output slots shown on one screen), following `pages-06` 출력함.
4. `0.6.5.5` — 高阶燃料 rendered **상위 등급 연료**, not 고급 연료, to avoid clashing with the 고급 (Advanced) machine tier.
5. `0.6.4.1` — 三种默认隐藏的装饰玩偶 rendered 기본적으로 숨겨진 장식 인형 세 종 (the concrete items are 후모 인형, but the source is generic).
6. 锻造 rendered as the noun 단조 (단조할 때 / 지팡이 단조), matching the `pages-04` summary 단조 전의 바인딩. Existing units are inconsistent here: `pages-02`/`pages-03`/`pages-05` write 대장장이 작업대, `ui.json` writes 대장간 테이블.

## Self-check

`node tools/i18n/checks.mjs ko releases summaries` → PASS releases, PASS summaries (0 errors, 0 warnings).

---

## ko-pages-02

# ko pages-02 — terminology review notes

Unit: `.i18n/out/ko/pages-02.json` (13 pages). Self-check: `node tools/i18n/checks.mjs ko pages-02` → PASS, 0 errors, 0 warnings.

## Choices outside the glossary (for human review)

- **锻造台** is rendered with the official Java Edition string **대장장이 작업대**. Note: the already-committed `.i18n/out/ko/pages-05.json` uses **대장간대** in the same sentence pattern (entity acceleration upgrade). One of the two should be unified pack-wide; this unit follows the official vanilla name.
- **矿化凝胶** → **광물 점액** as the category name for the Rockmarrow-Goo family (link target `/goo/rockmarrow-goo.html`). Existing units diverge: `pages-08` writes 광화 점액, `pages-07` writes 해당 점액. The individual tier names stay glossary-exact (록매로 점액 / 엠버칼릭스 점액 / 스타펜던트 점액 / 더스크타이드 점액).
- **对应煤炭块** (催化煤炭 block) → **해당 석탄 블록**, with the catalyzed-coal item itself as **촉매 석탄**, following `pages-01` / `pages-05`.
- **原始煤炭** → **원초 석탄**, following `pages-01` (록매로 점액 + 원초 석탄 블록). The underlying JDT item name has no official Korean reference.
- **神秘农业** → **Mystical Agriculture** (Latin), matching `ui.json`, `config-03` and `pages-07`.
- **遗城 / 凝胶工程遗城** → **유적 / 점액 공학 유적**, following `ui.json` and `pages-05` / `pages-07`.
- **输出仓** → **출력 저장고** (generic output store, not the machine output slots, which stay **출력 슬롯** / **산출물 슬롯**).
- **应用 Flux (Applied Flux)** kept as the Latin mod name in the AE extraction refill rule.
- **假玩家 / 生物** → **가짜 플레이어 / 생물**; **刷怪蛋** → **생성 알**; **墨囊** → **먹물 주머니**; **鸡蛋** → **달걀**.

## Source-side notes

- `docs#第一条生产线` has an intentionally empty body in the source; the Korean body is empty as well, per the structure rule.
- Four-digit-plus values keep thousands separators (`800,000 mB`, `10,000,000 FE`, `2,147,483,647`), which the checker normalizes back to the source digits.
- Word numerals in the source (一张, 一份, 一种 …) stay words in Korean (한 장, 한 몫, 하나) so no extra digits are introduced.

---

## ko-pages-03

# ko pages-03 — terminology review notes

Unit: `.i18n/out/ko/pages-03.json` (13 pages). Self-check: `node tools/i18n/checks.mjs ko pages-03` → PASS, 0 errors, 0 warnings.

## Choices outside the glossary (for human review)

- **锻造台** → **대장장이 작업대** (official vanilla string). See the pages-02 note: `pages-05` uses 대장간대 for the same sentence; unify one way.
- **荚囊** → **꼬투리** (the bio mother rock pod). No glossary row exists; 꼬투리 was chosen over a transliteration for readability. **紫水晶母岩** (budding amethyst) is written **자수정 모암**, which I believe matches the vanilla Korean string but has no supplied source to verify.
- **神化刷怪笼 / 龙之研究 / LootJS / FTB Ultimine / Create** are kept as Latin mod names: **Apothic**, **Draconic Evolution**, **LootJS**, **FTB Ultimine**, **Create**. `神化` → **Apothic** follows the English reference (Apothic Spawners); if the pack prefers 아포테오시스, change both occurrences of Apothic.
- **回响** (echoing spawner stat) → **메아리**, following the vanilla Korean enchantment name.
- **混沌守卫 / 混沌水晶 / 龙心** → **카오스 가디언 / 카오스 수정 / 드래곤 하트**.
- **被动生物** → **비적대 생물**, paired with **적대 생물**; the three Bio Crusher modes stay short labels **적대 / 우호 / 전체**.
- **盔甲架** → **갑옷 거치대** (vanilla), **下界之星** → **네더의 별**, **告示牌** → **표지판**.
- **多态流体 / 烈焰燃液 / 虚炎燃液 / 蚀空燃液** (JDT liquid fuels with no glossary row) → **다형성 유체 / 블레이즈 엠버 액체 연료 / 보이드플레임 액체 연료 / 이클립스 엠버 액체 연료**, built from the glossary stems for the matching solids (블레이즈 엠버, 보이드플레임 석탄, 이클립스 합금).
- **战利品去向** table column → **전리품 처리 위치**; the dynamic paged output slots of the Extended Bio Crusher → **동적 페이지 출력 슬롯**.
- **刷怪笼** → **스포너**, **假玩家** → **가짜 플레이어**, **经验球** → **경험 구체**.
- **物品放置器** in the `logistics` intro is rendered **아이템 송신기**, per the documented 송신기/수신기 convention in `ko-terms.md` §2.

## Source-side notes

- `machines/bio-crusher#功能` and `items/eclipsealloy-wrench#使用方法` are heading-only parents in the source; their Korean bodies stay empty.
- `machines/bio-crusher#专用升级槽` contains two `####` sub-headings inside the body; they are translated in place, no new headings added.
- The formula span in `machines/bio-crusher#经验流体` is the one permitted localizable span: `경험 유체 = 최종 경험치 포인트 × experienceFluidPerPoint`, with the variable name and operators unchanged.

---

## ko-pages-04

# ko pages-04 — review items

Self-check: `node tools/i18n/checks.mjs ko pages-04` → PASS (0 errors, 0 warnings).

## Non-glossary choices needing confirmation

- **物品放置器 → 아이템 송신기** (basic/advanced/extended). Kept the 송신기/수신기 pairing already recorded in `ko-terms.md` §2, although the Chinese display name literally says 放置器.
- **蚀空合金模板 → 이클립스 합금 형판.** Follows the `template_eclipsealloy` → `형판: 이클립스 합금` pattern in the glossary; 模板 here is the smithing template, not a crafting pattern.
- **精准采集 → 섬세한 손길** (vanilla Silk Touch); **时运 → 행운**, **抢夺 → 약탈** (vanilla enchantment names).
- **分子装配室 → 분자 조립기**, **样板供应器 → 패턴 공급기** (the latter from the official AE2 list). 分子 조립기 is not in the supplied official extract, so it is unverified.
- **凝胶工程遗城 → 점액 공학 유적**, matching the rendering already used in `pages-02`. 折相门 / 水闸 / 荧光涂层 in the goo overview: 페이즈 문 / 수문 / 발광 코팅.
- **合金矿簇 → 합금 군집** (no 粗 prefix, so no 원석, per the raw-cluster convention in `ko-terms.md`).
- **「同类继承」 → "같은 종류 상속"** (UI label, Inherit); 汇流节点 → 합류 노드; 通用输出 → 공용 출력.

## Formatting

- Section anchor keys are byte-for-byte Chinese as required; link targets keep the Chinese fragment `/ruins.html#宝箱`.
- Bold spans were re-rendered with `marked` and produce `<strong>` with no literal `**` remaining.

---

## ko-pages-09

# ko pages-09 — review items

Self-check: `node tools/i18n/checks.mjs ko pages-09` → PASS (0 errors, 0 warnings).

## Coined structure names (own renderings, no official Korean reference)

- **破穹培养院 → 부서진 배양원** (English canonical: Shattered Conservatory).
- **熔胶铸炉 → 용융 점액 주조소** (Nether Gel Foundry).
- **折相星仪 → 페이즈 오러리** (End Phase Orrery); 折相 follows the glossary `phase_block` → 페이즈 블록.

## Other choices needing confirmation

- **资源蜜蜂 / Productive Bees → Productive Bees** (English mod name kept, matching the source, which also writes "Productive Bees" verbatim); 蜜蜂笼 → 벌 우리.
- **龙之研究 → Draconic Evolution**, **应用通量 → Applied Flux** (English mod names; the Chinese mod names are their Chinese localizations).
- Honeycomb family: 蜂蜜脾 → 벌집 조각, 蜜脾块 → 벌집 블록, 生命蜜脾 → 생명 벌집 조각 (vanilla-style 꿀벌집 wording not verified against `ko_kr` in this pass).
- **蛙明灯 → 개구리불**, **可疑炖菜 → 의심스러운 스튜**, **远古残骸 → 고대 파편**, **下界疣 → 네더 사마귀**, **拴绳 → 끈** (from the glossary).
- **纹铸伪装 → 패턴 점액 위장**, **潮幕水闸 → 조수 수문** (glossary `tide_gate`).
- **大型流体储罐 → 대형 유체 탱크** (glossary), but its intro calls it "JDT 유체 용기의 1000 B 버전", i.e. 유체 용기 for `fluid_canister`.

## Formatting

- The ruins page keeps the Chinese anchor `/ruins.html#宝箱`; `ruins` and `machines` have intro+sections only, with no title/summary, matching the source shape.
- Bold spans re-rendered with `marked`: no literal `**` left (the 94% clause was reworded so the closing markers are not glued to a particle).

---

## ko-terms

# Korean (ko) terminology notes — JDT Extras documentation

Scope: `.i18n/out/ko/names.json` (238 JDTE item, block and fluid names) and `.i18n/out/ko/materials.json` (118 external crafting materials). Simplified Chinese was the semantic source; English was used only to disambiguate. No Han characters or added digits appear in any value.

## 1. Official sources used

### Minecraft: Java Edition (`ko_kr`) — 66 of 66 vanilla materials verified

- All 66 `minecraft:*` entries in `materials.json` are the official Java Edition Korean item/block strings from the vanilla language data mirrored by `misode/mcmeta`, at `assets/minecraft/lang/ko_kr.json` under both `1.21.1-assets` and `1.21.4-assets` (raw.githubusercontent.com/misode/mcmeta/<ref>/assets/minecraft/lang/ko_kr.json). The two refs agreed on every one of the 66 strings used here.

- Where both an item and a block key exist, the item form was used for the crafting material. Only `wheat` differs: `item.minecraft.wheat` is **밀** (the block key gives 밀 작물, which is not the item material). `brewing_stand`, `cauldron` and similar entries have the same value under both keys.

- Non-literal official forms worth noting: `redstone` → **레드스톤 가루**, `experience_bottle` → **경험치 병**, `quartz` → **네더 석영**, `blaze_rod` → **블레이즈 막대기**, `blue_ice` → **푸른얼음**, `clay_ball` → **점토 덩이**, `dispenser` → **발사기**, `dropper` → **공급기**, `ender_eye` → **엔더의 눈**, `ender_pearl` → **엔더 진주**, `glow_ink_sac` → **발광 먹물 주머니**, `glowstone_dust` → **발광석 가루**, `grindstone` → **숫돌**, `hay_block` → **건초 더미**, `lead` → **끈**, `lightning_rod` → **피뢰침**, `lodestone` → **자석석**, `observer` → **관측기**, `polished_andesite` → **윤나는 안산암**, `prismarine_crystals` → **프리즈머린 수정**, `red_stained_glass` → **빨간색 색유리**, `rooted_dirt` → **뿌리내린 흙**, `slime_ball` → **슬라임볼**, `sticky_piston` → **끈끈이 피스톤**, `tinted_glass` → **차광 유리**, `redstone_torch` → **레드스톤 횃불**.

- Vanilla terms reused as orientation inside JDTE renderings (not official JDTE names): Fortune **행운**, Looting **약탈**, Sharpness **날카로움** (official enchantment strings); Wither **위더**, Ender Dragon **엔더 드래곤**, Elder Guardian **엘더 가디언**; spawn egg **… 생성 알** (official wither/ender dragon spawn-egg strings); lightning rod **피뢰침**, torch **횃불**, bucket **양동이** (official 물 양동이 pattern), brewing stand **양조기**, apple **사과**; **수정** for crystal follows official 엔드 수정 / 프리즈머린 수정.

### Applied Energistics 2 (`ko_kr`) — 6 of 6 AE2 materials verified

- The six `ae2:*` values are taken verbatim from the supplied `.i18n/official/ko.json`: `calculation_processor` **계산 프로세서**, `export_bus` **ME 반출 버스**, `import_bus` **ME 반입 버스**, `pattern_provider` **패턴 공급기**, `speed_card` **가속 카드**, `wireless_receiver` **무선 수신기**. Several differ from literal Chinese (运算处理器, ME 输出总线/输入总线, 加速卡) and follow the official Korean strings.

- For JDTE's own AE-related wording, the upstream official `AppliedEnergistics/Applied-Energistics-2` `main` file `src/main/resources/assets/ae2/lang/ko_kr.json` was also consulted for generic usage only: `gui.ae2.Crafting` **제작**, `gui.ae2.CraftingPattern` **제작 패턴**. Hence `crafting_pattern` → **제작 패턴** and `ae_crafting_read_upgrade` → **AE 제작 읽기 업그레이드**. These JDTE items themselves remain unverified.

### Mystical Agriculture (`ko_kr`) — 3 of 3 verified against the official repository

- Beyond the supplied extract, the three `mysticalagriculture:*` names were verified in the official `BlakeBr0/MysticalAgriculture` repository, branches `26.1` and `1.21`, `src/main/resources/assets/mysticalagriculture/lang/ko_kr.json` (identical strings on both branches): `inferium_essence` → **인퍼륨 에센스** (`item.mysticalagriculture.inferium_essence`), `prosperity_seed_base` → **번영 씨앗 베이스** (`item.mysticalagriculture.prosperity_seed_base`), `prosperity_shard` → **번영 파편** (`item.mysticalagriculture.prosperity_shard`).

- These official Korean strings follow the official English proper names, not the literal Chinese labels (下级精华, 活化种子基底, 活化水晶碎片).

### Just Dire Things, Just Dyna Things and JDTE

- No official Korean JDT, Just Dyna Things or JDTE language file was supplied or found. All 42 `justdirethings:*` and the single `justdynathings:*` material, and all 238 JDTE names, are own renderings, not official in-game strings. They are listed in section 3.

## 2. Own-rendering conventions

### Core glossary

| Source morpheme / concept | Korean rendering | Notes |
|---|---|---|
| 升级 / Upgrade | 업그레이드 | Also JDT `Upgrade: …` → `업그레이드: …` |
| 初级 / Basic, Simple | 기본 | JDT `generatort1` / `generatorfluidt1` follow the Chinese tier word: 기본 석탄 발전기 / 기본 액체 연료 발전기 |
| 高级 / Advanced | 고급 | Used for machines, upgrade cards and JDT T2 items |
| 扩展 / Extended | 확장형 | Tier prefix on machines and on `extended_upgrade` |
| 扩展高级 / Extended (T2) | 확장형 고급 | Both Chinese morphemes are kept, e.g. `extended_clicker` → 확장형 고급 클리커. Entries whose Chinese lacks 高级 get only 확장형 |
| 顶级 / Ultimate | 궁극의 | 궁극의 용량 업그레이드, 궁극의 시간 지팡이, 궁극의 포탈 건 |
| 发电机, 发电器 / power generator | 발전기 | 발전기 업그레이드, 석탄 발전기, 액체 연료 발전기, 휴대용 발전기 |
| 凝胶发生器 / Gel Generator | 점액 생성기 | 생성기, not 발전기: it processes materials into gel-related outputs rather than generating FE |
| 凝胶 / goo, gel | 점액 | One word across the whole family: blocks, soils, brushes, goo fluids, gel generator. JDT official Goo blocks are transliterated + 점액 |
| 凝胶流体 / Goo Fluid | 점액 유체 | Fluid sources and buckets, e.g. 록매로 점액 유체 / 록매로 점액 유체 양동이 |
| 流体 / fluid | 유체 | 유체 업그레이드, 유체 저장 업그레이드, 유체 안정기, 유체 혼합기, 대형 유체 탱크 |
| 燃液 / liquid fuel | 액체 연료 | Flintvein/Scarlet/Starcrown/Dusk Eclipse fuels; never used for generic 流体 |
| 燃料 / fuel | 연료 | 연료 용기, 대형 연료 용기 |
| 未精炼的 / Unrefined | 미정제 | 미정제 … 액체 연료, 미정제 … 액체 연료 양동이 |
| 精华 / Essence | 에센스 | Aligns with official MA 인퍼륨 에센스; 에센스 변환 업그레이드, 위더 에센스 … |
| 创造 / Creative | 크리에이티브 | 크리에이티브 업그레이드, … 태양광 패널, 크리에이티브 에너지 셀 |
| 时运 / Fortune, 抢夺 / Looting, 锋利 / Sharpness | 행운, 약탈, 날카로움 | Official vanilla enchantment names |
| 存储 / storage; 存储器 / holder | 저장; 저장소 | 유체 저장 업그레이드; 경험치 저장소; 업그레이드 저장소 (存储器 is always 저장소) |
| 锭 / ingot, 块 / block, 粉 / dust | 주괴, 블록, 가루 | Vanilla/JDT patterns: 주괴, 블록, 가루 |
| 粗 (raw metal) / raw | … 원석 | Vanilla pattern 철 원석, 구리 원석, 금 원석. Raw clusters with 矿簇 use … 원석 군집 |
| 矿簇 / cluster | 군집 | Vanilla pattern 자수정 군집. The raw coal/ember items (`raw_*_cluster`) carry no 矿簇 in the Chinese display name, so they end in 원석 only |
| 母岩 / Mother Rock | 모체암 | 광물 모체암, 바이오 모체암 |
| 刷怪蛋 / Spawn Egg | 생성 알 | Official 위더 생성 알, 엔더 드래곤 생성 알 |

### Proper-name transliterations (all own renderings)

| Official English / source name | Korean | Where used |
|---|---|---|
| Blazegold | 블레이즈골드 | JDT `blazegold_ingot` → 블레이즈골드 주괴 |
| Ferricore | 페리코어 | JDT `ferricore_ingot` → 페리코어 주괴 |
| Celestigem | 셀레스티젬 | JDT `celestigem`, `celestigem_block`, `template_celestigem` |
| Eclipse Alloy | 이클립스 합금 | JDT `eclipsealloy_*`; JDTE `eclipsealloy_wrench`, `advanced_machine_settings_copier` family, Just Dyna Things solar panel |
| Blaze Ember | 블레이즈 엠버 | JDT `coal_t2` |
| Voidflame Coal | 보이드플레임 석탄 | JDT `coal_t3` |
| Primogel Goo | 프리모겔 점액 | JDT `gooblock_tier1`; JDTE primogel goo fluid names |
| Blazebloom Goo | 블레이즈블룸 점액 | JDT `gooblock_tier2`; JDTE blazebloom goo fluid names |
| VoidShimmer Goo | 보이드시머 점액 | JDT `gooblock_tier3`; JDTE voidshimmer goo fluid names |
| Shadowpulse Goo | 섀도펄스 점액 | JDT `gooblock_tier4`; JDTE shadowpulse goo fluid names |
| Paxel | 팩셀 | 이클립스 합금 팩셀 (common Korean community spelling for paxel) |
| Rockmarrow | 록매로 | JDTE goo, soil, fluid family |
| Embercalyx | 엠버칼릭스 | JDTE goo, soil, fluid family |
| Starpendant | 스타펜던트 | JDTE goo, soil, fluid family |
| Dusktide | 더스크타이드 | JDTE goo, soil, fluid family |
| Rockvein Iron | 록베인 철 | 원석 군집 / 원석 / 주괴 / 블록 |
| Ashbloom Gold | 애시블룸 골드 | 원석 군집 / 원석 / 주괴 / 블록 |
| Starprism | 스타프리즘 | 원석 군집 / 원석 / 주괴 / 블록 |
| Tide-Etched Alloy | 타이드 에칭 합금 | 원석 군집 / 원석 / 주괴 / 블록 |
| Flintvein | 플린트베인 | Coal, raw cluster, block, fuel and fuel bucket/source |
| Scarlet Ember | 스칼렛 엠버 | Ember, raw cluster, block, fuel and fuel bucket/source |
| Starcrown | 스타크라운 | Coal, raw cluster, block, fuel and fuel bucket/source |
| Dusk Eclipse Ember | 더스크 이클립스 엠버 | Ember, raw cluster, block, fuel and fuel bucket/source |

### Other decisions

- **Transparent JDT names are translated, opaque coinages are transliterated.** `time_crystal` → 시간 수정 (official 수정 for crystal), `time_crystal_block` → 시간 수정 블록, `crystal_incubator` → 수정 배양기; `time_wand` → 시간 지팡이; `polymorphic_catalyst` → 다형성 촉매; `pocket_generator` → 휴대용 발전기; `fluid_canister` / `fuel_canister` / `potion_canister` → 유체 용기 / 연료 용기 / 물약 용기; `experienceholder` → 경험치 저장소; `energytransmitter` → 에너지 전송기; `machinesettingscopier` → 기계 설정 복사기.

- **JDT `Upgrade: …` and `Template: …` labels** use ASCII colon plus space: `형판: 셀레스티젬`, `형판: 이클립스 합금`, `업그레이드: 빈 카드`, `업그레이드: 즉시 파괴`, `업그레이드: 잔디 깎기`, `업그레이드: 광석 채굴`, `업그레이드: 제련`.

- **Latin acronyms** are kept half-width and spaced from Hangul: `AE 가속 업그레이드`, `고급 AE 출력 업그레이드`, `ME 반출 버스`. No values contain digits.

- **Spacing.** Modifier + noun and tier + head noun are spaced (고급 유체 혼합기, 확장형 고급 블록 파괴기, 궁극의 시간 지팡이); transliterated stems stay attached within the stem (블레이즈골드, 애시블룸 골드 is spaced because the official English is two words).

- **`item_sender` deviation from the Chinese display name.** In `zh/names.json`, `basic/advanced/extended_item_sender` are labelled 物品放置器 (literally “placer”), but `zh/config-03.json` calls the same machines 物品发送器, the English names are Item Sender, and the English docs say they push items into inventories. Korean therefore uses **송신기** (paired with **수신기**): 기본/고급/확장형 아이템 송신기. Fluid senders already use 发送器 and are also 송신기.

- **Dropper.** JDT `Advanced Dropper` and JDTE `Extended Dropper T2` are rendered with the modded loanword **드로퍼** (고급 드로퍼 / 확장형 고급 드로퍼), not vanilla 공급기, because they are JDT/JDTE machines rather than the vanilla block. Flagged for review.

- **Fumo dolls.** Fumo → **후모** (the spelling used by the Korean Touhou-plush community), with 玩偶 rendered as 인형: 싱예 후모 인형, 윈여우완 후모 인형, 마이치린 후모 인형. The personal-name readings are provisional.

- **Semantic Korean for descriptive JDTE names.** Examples: 집광형 태양광 패널, 특이점 태양광 패널, 항성 융합 태양광 패널, 차원 붕괴 태양광 패널, 시간 정지기, 충전된 피뢰침, 전리품 제조기, 생명 합성조, 수정 배양기, 접착제 활성기, 바이오 분쇄기/추출기/공장/모체암, 기생 점액, 발광 점액, 지형 점액, 변형 점액, 패턴 점액, 패턴 복원 점액, 패턴 계단.

- **Invented JDTE wording not present in the Chinese literal.** 纹铸 is a coined Chinese morpheme; it is rendered through the English “Pattern” family as **패턴** (패턴 점액, 패턴 복원 점액, 패턴 계단). 折相方块 → 페이즈 블록, 潮幕水闸 → 조수 수문, 暖光火把 → 따뜻한 빛 횃불, 方块取样器 → 블록 샘플러, 矿物清单 → 광물 조사 목록, 凝胶工程手记 → 점액 공학 수첩, 便携凝胶终端 → 휴대용 점액 터미널, 凝胶网络控制器 → 점액 네트워크 컨트롤러.

- **Clone family.** 分身模块 → 클론 모듈 (canonical English Clone Module); 克隆 → 클론; 维生 → 생명 유지; 培育舱 → 배양 챔버; 意识核心 → 의식 코어; 记忆芯片 → 메모리 칩; 采集/回收模块 → 수확/회수 모듈.

- **Canister vs tank.** 罐 in canister names → 용기; 储罐 in `big_fluid_tank` → 탱크 (대형 유체 탱크).

- **Raw clusters.** For the four metal families the raw cluster is `… 원석 군집` and the raw mineral is `… 원석`, following vanilla 철 원석 / 자수정 군집. The coal/ember `raw_*_cluster` items have no 矿簇 in the Chinese display name and are simply `… 원석` (e.g. 플린트베인 석탄 원석, 스칼렛 엠버 원석).


## 3. Official name not verified — human-review list

### 3.1 `materials.json` — 43 unverified entries

Verified: 75 entries (66 vanilla Minecraft, 6 AE2, 3 Mystical Agriculture). Unverified: the 42 Just Dire Things entries and the single Just Dyna Things entry below; no official Korean localization exists in the supplied sources. Proposed values are shown for review.

- `justdirethings:blazegold_ingot` → 블레이즈골드 주괴
- `justdirethings:blockbreakert2` → 고급 블록 파괴기
- `justdirethings:blockplacert2` → 고급 블록 설치기
- `justdirethings:blockswappert2` → 고급 교체기
- `justdirethings:celestigem` → 셀레스티젬
- `justdirethings:celestigem_block` → 셀레스티젬 블록
- `justdirethings:clickert2` → 고급 클리커
- `justdirethings:coal_t2` → 블레이즈 엠버
- `justdirethings:coal_t3` → 보이드플레임 석탄
- `justdirethings:droppert2` → 고급 드로퍼
- `justdirethings:eclipsealloy_ingot` → 이클립스 합금 주괴
- `justdirethings:eclipsealloy_paxel` → 이클립스 합금 팩셀
- `justdirethings:energytransmitter` → 에너지 전송기
- `justdirethings:experienceholder` → 경험치 저장소
- `justdirethings:ferricore_ingot` → 페리코어 주괴
- `justdirethings:fluid_canister` → 유체 용기
- `justdirethings:fluidcollectort2` → 고급 유체 수집기
- `justdirethings:fluidplacert2` → 고급 유체 설치기
- `justdirethings:fuel_canister` → 연료 용기
- `justdirethings:generatorfluidt1` → 기본 액체 연료 발전기
- `justdirethings:generatort1` → 기본 석탄 발전기
- `justdirethings:gooblock_tier1` → 프리모겔 점액
- `justdirethings:gooblock_tier2` → 블레이즈블룸 점액
- `justdirethings:gooblock_tier3` → 보이드시머 점액
- `justdirethings:gooblock_tier4` → 섀도펄스 점액
- `justdirethings:itemcollector` → 아이템 수집기
- `justdirethings:machinesettingscopier` → 기계 설정 복사기
- `justdirethings:pocket_generator` → 휴대용 발전기
- `justdirethings:polymorphic_catalyst` → 다형성 촉매
- `justdirethings:portalgun_v2` → 고급 포탈 건
- `justdirethings:potion_canister` → 물약 용기
- `justdirethings:sensort2` → 고급 센서
- `justdirethings:template_celestigem` → 형판: 셀레스티젬
- `justdirethings:template_eclipsealloy` → 형판: 이클립스 합금
- `justdirethings:time_crystal` → 시간 수정
- `justdirethings:time_crystal_block` → 시간 수정 블록
- `justdirethings:time_wand` → 시간 지팡이
- `justdirethings:upgrade_blank` → 업그레이드: 빈 카드
- `justdirethings:upgrade_instabreak` → 업그레이드: 즉시 파괴
- `justdirethings:upgrade_lawnmower` → 업그레이드: 잔디 깎기
- `justdirethings:upgrade_oreminer` → 업그레이드: 광석 채굴
- `justdirethings:upgrade_smelter` → 업그레이드: 제련
- `justdynathings:eclipse_alloy_solar_panel` → 이클립스 합금 태양광 패널

### 3.2 `names.json` — all 238 entries unverified as official names

No official JDTE Korean localization was supplied or found. Every entry below is a project proposal for review, not an official in-game string.

#### Upgrades and upgrade storage (1–32)

- `capacity_upgrade` → 용량 업그레이드
- `ultimate_capacity_upgrade` → 궁극의 용량 업그레이드
- `overclock_upgrade` → 오버클럭 업그레이드
- `ultimate_overclock_upgrade` → 궁극의 오버클럭 업그레이드
- `underclock_upgrade` → 언더클럭 업그레이드
- `fluid_upgrade` → 유체 업그레이드
- `fluid_storage_upgrade` → 유체 저장 업그레이드
- `generator_upgrade` → 발전기 업그레이드
- `range_upgrade` → 범위 업그레이드
- `filter_upgrade` → 필터 업그레이드
- `creative_upgrade` → 크리에이티브 업그레이드
- `fortune_upgrade` → 행운 업그레이드
- `precision_upgrade` → 정밀 업그레이드
- `ae_acceleration_upgrade` → AE 가속 업그레이드
- `ae_crafting_read_upgrade` → AE 제작 읽기 업그레이드
- `ae_output_upgrade` → AE 출력 업그레이드
- `advanced_ae_output_upgrade` → 고급 AE 출력 업그레이드
- `ae_extraction_upgrade` → AE 추출 업그레이드
- `entity_acceleration_upgrade` → 엔티티 가속 업그레이드
- `essence_conversion_upgrade` → 에센스 변환 업그레이드
- `seed_conversion_upgrade` → 씨앗 변환 업그레이드
- `looting_upgrade` → 약탈 업그레이드
- `sharpness_upgrade` → 날카로움 업그레이드
- `energy_brewing_upgrade` → 에너지 양조 업그레이드
- `energy_overload_upgrade` → 에너지 과부하 업그레이드
- `upgrade_storage` → 업그레이드 저장소
- `advanced_upgrade_storage` → 고급 업그레이드 저장소
- `thunderstorm_upgrade` → 뇌우 업그레이드
- `mixing_upgrade` → 병렬 혼합 업그레이드
- `ultimate_mixing_parallel_upgrade` → 궁극의 병렬 혼합 업그레이드
- `advanced_essence_conversion_upgrade` → 고급 에센스 변환 업그레이드
- `ultimate_essence_conversion_upgrade` → 궁극의 에센스 변환 업그레이드

#### Time devices and solar panels (33–44)

- `basic_time_accelerator` → 기본 시간 가속기
- `advanced_time_accelerator` → 고급 시간 가속기
- `extended_time_accelerator` → 확장형 고급 시간 가속기
- `advanced_entity_accelerator` → 고급 엔티티 가속기
- `extended_entity_accelerator` → 확장형 엔티티 가속기
- `time_freezer` → 시간 정지기
- `extended_time_freezer` → 확장형 시간 정지기
- `concentrated_solar_panel` → 집광형 태양광 패널
- `singularity_solar_panel` → 특이점 태양광 패널
- `stellar_fusion_solar_panel` → 항성 융합 태양광 패널
- `dimensional_collapse_solar_panel` → 차원 붕괴 태양광 패널
- `creative_solar_panel` → 크리에이티브 태양광 패널

#### Machines and processors (45–73)

- `advanced_bio_crusher` → 고급 바이오 분쇄기
- `extended_bio_crusher` → 확장형 바이오 분쇄기
- `advanced_bio_extractor` → 고급 바이오 추출기
- `extended_bio_extractor` → 확장형 바이오 추출기
- `advanced_gel_generator` → 고급 점액 생성기
- `extended_gel_generator` → 확장형 점액 생성기
- `basic_glue_activator` → 기본 접착제 활성기
- `advanced_glue_activator` → 고급 접착제 활성기
- `extended_glue_activator` → 확장형 접착제 활성기
- `basic_fluid_stabilizer` → 기본 유체 안정기
- `advanced_fluid_stabilizer` → 고급 유체 안정기
- `extended_fluid_stabilizer` → 확장형 유체 안정기
- `advanced_fluid_mixer` → 고급 유체 혼합기
- `extended_fluid_mixer` → 확장형 유체 혼합기
- `advanced_infusion_machine` → 고급 주입기
- `extended_infusion_machine` → 확장형 주입기
- `advanced_potion_brewer` → 고급 물약 양조기
- `loot_fabricator` → 전리품 제조기
- `advanced_life_extractor` → 고급 생명 추출기
- `extended_life_extractor` → 확장형 생명 추출기
- `life_breeder` → 생명 번식기
- `life_synthesis_vat` → 생명 합성조
- `greenhouse` → 온실
- `large_greenhouse` → 대형 온실
- `mineral_extractor` → 광물 추출기
- `large_mineral_extractor` → 대형 광물 추출기
- `bio_factory` → 바이오 공장
- `crystal_incubator` → 수정 배양기
- `charged_lightning_rod` → 충전된 피뢰침

#### Extended JDT-family machines (74–85)

- `extended_clicker` → 확장형 고급 클리커
- `extended_generator` → 확장형 석탄 발전기
- `extended_experience_holder` → 확장형 경험치 저장소
- `extended_fluid_generator` → 확장형 액체 연료 발전기
- `extended_block_breaker` → 확장형 고급 블록 파괴기
- `extended_block_placer` → 확장형 고급 블록 설치기
- `extended_block_swapper` → 확장형 고급 블록 교체기
- `extended_dropper` → 확장형 고급 드로퍼
- `extended_sensor` → 확장형 고급 센서
- `extended_fluid_collector` → 확장형 고급 유체 수집기
- `extended_fluid_placer` → 확장형 고급 유체 설치기
- `extended_upgrade` → 확장형 업그레이드

#### Logistics and automation (86–105)

- `basic_item_sender` → 기본 아이템 송신기
- `advanced_item_sender` → 고급 아이템 송신기
- `extended_item_sender` → 확장형 아이템 송신기
- `basic_item_receiver` → 기본 아이템 수신기
- `advanced_item_receiver` → 고급 아이템 수신기
- `extended_item_receiver` → 확장형 아이템 수신기
- `basic_fluid_sender` → 기본 유체 송신기
- `advanced_fluid_sender` → 고급 유체 송신기
- `extended_fluid_sender` → 확장형 유체 송신기
- `basic_fluid_receiver` → 기본 유체 수신기
- `advanced_fluid_receiver` → 고급 유체 수신기
- `extended_fluid_receiver` → 확장형 유체 수신기
- `advanced_item_collector` → 고급 아이템 수집기
- `advanced_energy_transmitter` → 고급 에너지 전송기
- `factory_packer` → 공장 포장기
- `entity_suppressor` → 엔티티 억제기
- `range_blocker` → 범위 차단기
- `creative_energy_cell` → 크리에이티브 에너지 셀
- `eclipsealloy_wrench` → 이클립스 합금 렌치
- `advanced_machine_settings_copier` → 고급 기계 설정 복사기

#### Tools, equipment, essences and eggs (106–124)

- `ultimate_time_wand` → 궁극의 시간 지팡이
- `time_multitool` → 다기능 시간 도구
- `ultimate_portal_gun` → 궁극의 포탈 건
- `big_fluid_tank` → 대형 유체 탱크
- `large_fuel_canister` → 대형 연료 용기
- `large_pocket_generator` → 대형 휴대용 발전기
- `large_potion_canister` → 대형 물약 용기
- `mineral_survey` → 광물 조사 목록
- `crafting_pattern` → 제작 패턴
- `time_fluid_catalyst` → 시간 유체 촉매
- `life_apple` → 생명 사과
- `life_fluid_bucket` → 생명 유체 양동이
- `wither_essence` → 위더 에센스
- `ender_dragon_essence` → 엔더 드래곤 에센스
- `elder_guardian_essence` → 엘더 가디언 에센스
- `wither_spawn_egg` → 위더 생성 알
- `ender_dragon_spawn_egg` → 엔더 드래곤 생성 알
- `repair_talisman` → 수리 부적
- `factory_package` → 공장 패키지

#### Fumo dolls, journal and top-tier goo blocks (125–133)

- `xingye_fumo` → 싱예 후모 인형
- `cainiaoyo_fumo` → 윈여우완 후모 인형
- `maiqilin_fumo` → 마이치린 후모 인형
- `engineering_journal` → 점액 공학 수첩
- `rockmarrow_goo` → 록매로 점액
- `embercalyx_goo` → 엠버칼릭스 점액
- `starpendant_goo` → 스타펜던트 점액
- `dusktide_goo` → 더스크타이드 점액
- `mineral_mother_rock` → 광물 모체암

#### Mother rock, metals and soils (134–153)

- `raw_rockvein_iron_cluster` → 록베인 철 원석 군집
- `raw_rockvein_iron` → 록베인 철 원석
- `rockvein_iron_ingot` → 록베인 철 주괴
- `rockvein_iron_block` → 록베인 철 블록
- `raw_ashbloom_gold_cluster` → 애시블룸 골드 원석 군집
- `raw_ashbloom_gold` → 애시블룸 골드 원석
- `ashbloom_gold_ingot` → 애시블룸 골드 주괴
- `ashbloom_gold_block` → 애시블룸 골드 블록
- `raw_starprism_cluster` → 스타프리즘 원석 군집
- `raw_starprism` → 스타프리즘 원석
- `starprism_ingot` → 스타프리즘 주괴
- `starprism_block` → 스타프리즘 블록
- `raw_tide_etched_alloy_cluster` → 타이드 에칭 합금 원석 군집
- `raw_tide_etched_alloy` → 타이드 에칭 합금 원석
- `tide_etched_alloy_ingot` → 타이드 에칭 합금 주괴
- `tide_etched_alloy_block` → 타이드 에칭 합금 블록
- `rockmarrow_soil` → 록매로 점액 토양
- `embercalyx_soil` → 엠버칼릭스 점액 토양
- `starpendant_soil` → 스타펜던트 점액 토양
- `dusktide_soil` → 더스크타이드 점액 토양

#### Catalyzed coal, embers and fuel buckets (154–173)

- `flintvein_coal` → 플린트베인 석탄
- `raw_flintvein_coal_cluster` → 플린트베인 석탄 원석
- `flintvein_coal_block` → 플린트베인 석탄 블록
- `scarlet_ember` → 스칼렛 엠버
- `raw_scarlet_ember_cluster` → 스칼렛 엠버 원석
- `scarlet_ember_block` → 스칼렛 엠버 블록
- `starcrown_coal` → 스타크라운 석탄
- `raw_starcrown_coal_cluster` → 스타크라운 석탄 원석
- `starcrown_coal_block` → 스타크라운 석탄 블록
- `dusk_eclipse_ember` → 더스크 이클립스 엠버
- `raw_dusk_eclipse_ember_cluster` → 더스크 이클립스 엠버 원석
- `dusk_eclipse_ember_block` → 더스크 이클립스 엠버 블록
- `dusk_eclipse_fuel_bucket` → 더스크 이클립스 액체 연료 양동이
- `flintvein_fuel_bucket` → 플린트베인 액체 연료 양동이
- `scarlet_fuel_bucket` → 스칼렛 액체 연료 양동이
- `starcrown_fuel_bucket` → 스타크라운 액체 연료 양동이
- `unrefined_dusk_eclipse_fuel_bucket` → 미정제 더스크 이클립스 액체 연료 양동이
- `unrefined_flintvein_fuel_bucket` → 미정제 플린트베인 액체 연료 양동이
- `unrefined_scarlet_fuel_bucket` → 미정제 스칼렛 액체 연료 양동이
- `unrefined_starcrown_fuel_bucket` → 미정제 스타크라운 액체 연료 양동이

#### Life/bio goo, pattern/morph/glow goo and related blocks (174–186)

- `bio_mother_rock` → 바이오 모체암
- `life_goo` → 생명 점액
- `block_sampler` → 블록 샘플러
- `pattern_goo` → 패턴 점액
- `pattern_restore_goo` → 패턴 복원 점액
- `sampled_stairs` → 패턴 계단
- `morph_goo` → 변형 점액
- `phase_block` → 페이즈 블록
- `tide_gate` → 조수 수문
- `terrain_goo` → 지형 점액
- `glow_goo` → 발광 점액
- `glow_goo_brush` → 발광 점액 브러시
- `warm_light_torch` → 따뜻한 빛 횃불

#### Goo fluid buckets, parasitic goo, controller and terminal (187–205)

- `blazebloom_goo_fluid_bucket` → 블레이즈블룸 점액 유체 양동이
- `dusktide_goo_fluid_bucket` → 더스크타이드 점액 유체 양동이
- `embercalyx_goo_fluid_bucket` → 엠버칼릭스 점액 유체 양동이
- `glow_goo_fluid_bucket` → 발광 점액 유체 양동이
- `life_goo_fluid_bucket` → 생명 점액 유체 양동이
- `morph_goo_fluid_bucket` → 변형 점액 유체 양동이
- `parasitic_goo_fluid_bucket` → 기생 점액 유체 양동이
- `pattern_goo_fluid_bucket` → 패턴 점액 유체 양동이
- `pattern_restore_goo_fluid_bucket` → 패턴 복원 점액 유체 양동이
- `primogel_goo_fluid_bucket` → 프리모겔 점액 유체 양동이
- `rockmarrow_goo_fluid_bucket` → 록매로 점액 유체 양동이
- `shadowpulse_goo_fluid_bucket` → 섀도펄스 점액 유체 양동이
- `starpendant_goo_fluid_bucket` → 스타펜던트 점액 유체 양동이
- `terrain_goo_fluid_bucket` → 지형 점액 유체 양동이
- `voidshimmer_goo_fluid_bucket` → 보이드시머 점액 유체 양동이
- `parasitic_goo` → 기생 점액
- `goo_brush` → 기생 점액 브러시
- `goo_controller` → 점액 네트워크 컨트롤러
- `goo_terminal` → 휴대용 점액 터미널

#### Clone family (206–214)

- `player_clone_module` → 클론 모듈
- `clone_chamber` → 클론 배양 챔버
- `consciousness_core` → 의식 코어
- `advanced_consciousness_core` → 고급 의식 코어
- `clone_life_support` → 클론 생명 유지 스테이션
- `memory_chip` → 메모리 칩
- `life_support_module` → 클론 생명 유지 모듈
- `harvest_module` → 클론 수확 모듈
- `recovery_module` → 클론 회수 모듈
- `life_fluid_source` → 생명 유체

#### Life fluid, goo fluid sources and liquid fuel sources (215–238)

- `rockmarrow_goo_fluid_source` → 록매로 점액 유체
- `embercalyx_goo_fluid_source` → 엠버칼릭스 점액 유체
- `starpendant_goo_fluid_source` → 스타펜던트 점액 유체
- `dusktide_goo_fluid_source` → 더스크타이드 점액 유체
- `primogel_goo_fluid_source` → 프리모겔 점액 유체
- `blazebloom_goo_fluid_source` → 블레이즈블룸 점액 유체
- `voidshimmer_goo_fluid_source` → 보이드시머 점액 유체
- `shadowpulse_goo_fluid_source` → 섀도펄스 점액 유체
- `life_goo_fluid_source` → 생명 점액 유체
- `parasitic_goo_fluid_source` → 기생 점액 유체
- `terrain_goo_fluid_source` → 지형 점액 유체
- `pattern_goo_fluid_source` → 패턴 점액 유체
- `pattern_restore_goo_fluid_source` → 패턴 복원 점액 유체
- `glow_goo_fluid_source` → 발광 점액 유체
- `morph_goo_fluid_source` → 변형 점액 유체
- `unrefined_flintvein_fuel_source` → 미정제 플린트베인 액체 연료
- `flintvein_fuel_source` → 플린트베인 액체 연료
- `unrefined_scarlet_fuel_source` → 미정제 스칼렛 액체 연료
- `scarlet_fuel_source` → 스칼렛 액체 연료
- `unrefined_starcrown_fuel_source` → 미정제 스타크라운 액체 연료
- `starcrown_fuel_source` → 스타크라운 액체 연료
- `unrefined_dusk_eclipse_fuel_source` → 미정제 더스크 이클립스 액체 연료
- `dusk_eclipse_fuel_source` → 더스크 이클립스 액체 연료

## 4. Highest-priority review points

- **Fumo personal names:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` — readings 싱예 / 윈여우완 / 마이치린 and the use of 후모 인형 are provisional.

- **Coined material stems:** 록매로 (Rockmarrow), 엠버칼릭스 (Embercalyx), 스타펜던트 (Starpendant), 더스크타이드 (Dusktide), 애시블룸 골드 (Ashbloom Gold), 스타프리즘 (Starprism), 타이드 에칭 합금 (Tide-Etched Alloy), 플린트베인 (Flintvein), 스칼렛 엠버 (Scarlet Ember), 스타크라운 (Starcrown), 더스크 이클립스 엠버 (Dusk Eclipse Ember). All are transliteration choices without an official Korean reference.

- **JDT transliterations:** 블레이즈골드, 페리코어, 셀레스티젬, 이클립스 합금, 블레이즈 엠버, 보이드플레임 석탄, 프리모겔/블레이즈블룸/보이드시머/섀도펄스 점액, and especially **시간 수정 / 시간 지팡이** (semantic choices) and **팩셀**.

- **Invented machine and goo wording:** 패턴 점액 / 패턴 복원 점액 / 패턴 계단 (纹铸), 변형 점액, 페이즈 블록, 조수 수문, 따뜻한 빛 횃불, 블록 샘플러, 점액 공학 수첩 (English canonical Goo Field Notes), 광물 조사 목록, 생명 합성조, 고급 주입기, 고급/확장형 점액 생성기, 클론 배양 챔버, 클론 생명 유지 스테이션, 휴대용 점액 터미널, 점액 네트워크 컨트롤러.

- **Tier and label wording:** 궁극의 for Ultimate (alternative 얼티밋), 확장형 for Extended, 확장형 고급 for 扩展高级, and 업그레이드: 빈 카드 for `Upgrade: Blank`.

- **JDT labels:** 고급 드로퍼 (not vanilla 공급기), 고급 교체기 for `Advanced Swapper` (Chinese omits 方块), and 기본 석탄 발전기 / 기본 액체 연료 발전기 following the Chinese 初级 tier rather than the English word Simple.

---

## pt-BR-config-01

# pt-BR config-01 — itens para revisão humana

Saída: `.i18n/out/pt-BR/config-01.json` (11 seções, 96 opções). Autochecagem: `node tools/i18n/checks.mjs pt-BR config-01` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **AE 返回升级 / 回流 (`common/aeOutput`)** — O fonte chama a melhoria de 「AE 返回升级」, mas o glossário traz `ae_output_upgrade` como **Melhoria de saída AE**. Foi mantida a redação do fonte: título **Configurações da Melhoria de retorno AE**, `returnInterval` **Intervalo de retorno (ticks)**. Confirmar se a referência de configuração deve usar o nome do glossário.
- **维生流体 / 维生能耗 (`server/clones`)** — Rótulos descritivos do fonte. Como o fluido de manutenção dos clones é o Life Fluid, foi usado o nome do glossário: **Consumo de fluido da vida para suporte (mB/segundo)** e **Consumo de energia para suporte (FE/segundo)**. Confirmar que essa é a leitura desejada em vez de um literal "fluido de manutenção".
- **时运流体 / 经验流体 (`common/mineralExtractor`)** — Nenhum dos dois fluidos está no glossário. Renderizados como **fluido de fortuna** (cf. Melhoria de fortuna) e **fluido de experiência**; `fluidCapacity` = **Capacidade de fluido de experiência/tempo**. Confirmar os nomes in-game.
- **资源蜜蜂 (`common/bioFactory.processFluidPerCycle`)** — Tratado como nome próprio do mod: **Productive Bees**, mantido em alfabeto latino, como já feito em pages-06.
- **Comentários em inglês do código-fonte** — `ultimateTimeWandBaseCostMultiplier.desc` ("base multiplier cost multiplier") foi interpretado como **Multiplicador aplicado ao multiplicador base de custo**; o par de energia usa "custo base de FE". Em `common/lifeBreeder`, "biological age / breeding-cooldown tick / biological time" virou **idade biológica / recarga de reprodução / tempo biológico**. Vale uma revisão nativa desses termos técnicos.

## Convenções aplicadas
- Time Fluid → **fluido de tempo**; Life Fluid → **Fluido da vida**; `time_wand` → **Varinha do Tempo** e `ultimate_time_wand` → **Varinha do tempo suprema** (glossário).
- "tick" permanece como empréstimo (**tick/ticks**), igual a pages-01 a 09; frações por tick/segundo ficam como `mB/segundo`, `FE/segundo`.
- Numerais em palavra do fonte (一次、每个、每张) foram traduzidos como palavras, sem criar algarismos; só aparecem os dígitos do fonte (0.2, 3, 1.0, 30, 250, 200, 300, 0, 20, 6000, 1x/2x/5x).

---

## pt-BR-config-02

# pt-BR config-02 — itens para revisão humana

Saída: `.i18n/out/pt-BR/config-02.json` (11 seções, 96 opções). Autochecagem: `node tools/i18n/checks.mjs pt-BR config-02` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **`common/content.disabledBlocks`** — O fonte chinês traz só "IDs de blocos ou prefixos de diretório; sem namespace, o padrão é jdte". A referência em inglês acrescenta uma frase de exemplo ("time_accelerator desabilita apenas aquela família quando listada") que **não** existe no fonte, por isso não foi traduzida. Se a frase deve entrar na versão pt-BR, ela precisa ser adicionada antes nas unidades zh/en.
- **龙之研究 / 混沌守卫 (`common/bioCrusher`)** — Traduzidos como **Draconic Evolution** (mod) e **Guardião do Caos**; "FakePlayer" virou **jogador falso**. Confirmar os nomes usados pela comunidade brasileira para esse chefe.
- **Block Entities mode (`common/entitySuppressor`)** — Renderizado como **modo Entidades de bloco**.
- **Applied Flux / MekaSuit / ME Interface** — Mantidos em latim como nomes de mods/equipamentos: **Applied Flux**, **MekaSuit**, **Interface ME**.
- **`common/ultimatePortalGun.fluidCapacity`** — "传送流体" (Portal Fluid) não está no glossário; usado **fluido de portal**.

## Convenções aplicadas
- Títulos de seção com o nome do equipamento do glossário: Triturador biológico, Empacotador de fábrica, Tanque de síntese de vida, Preparador de poções avançado, etc.
- "per operation / per tick / per second" preservados como **por operação / por tick / por segundo**; intervalos de faixa mantidos com hífen (1 a 60 segundos).
- Numerais em palavra do fonte (一次、每个、每 tick) traduzidos como palavras; só os dígitos do fonte permanecem (1000, 0.5, 50%, 9, 2, +18, 65, 65536, 20, 1, 60).

---

## pt-BR-config-03

# pt-BR config-03 — itens para revisão humana

Saída: `.i18n/out/pt-BR/config-03.json` (11 seções, 96 opções). Autochecagem: `node tools/i18n/checks.mjs pt-BR config-03` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **母岩 / 催生 (`common/crystalIncubator`)** — "母岩" segue o glossário como **rocha-mãe** (cache de rochas-mãe, rochas-mãe processadas por tick). "催生" foi traduzido como **indução** (indução de cristal): **Multiplicador máximo ajustável de indução**, **Multiplicador de indução com overclock**, **operações de indução por tick**. Confirmar se o mod usa outro verbo em pt-BR para o crescimento induzido.
- **budding blocks** — "ordinary budding blocks" virou **blocos de brotamento comuns**, alinhado a pages-08 ("brotos de cristal").
- **modo silêncio / contenção / desmagnetização** — Nomes de modo do Bloqueador de alcance em minúscula descritiva; "Silence mode" aparece como **modo Silêncio** na descrição.
- **`common/greenhouse.baseMultiplier`** — O nome do fonte é 「1 倍速生长工作量」; traduzido como **Trabalho de crescimento em 1x**.
- **Mystical Agriculture / Just Dyna Things** — Mantidos em latim como nomes de mods.

## Convenções aplicadas
- "per active tick / per tick / per real server tick" → **por tick ativo / por tick / por tick real do servidor**.
- Numerais: só os dígitos do fonte (8x, 10 ticks, 1, 100, 10, 0.1, 5, 65, 65536, 0). Numerais em palavra (三/一次/每个) permanecem palavras.
- Termos do glossário usados literalmente: Congelador de tempo, Extrator de vida, Emissor/Receptor de itens e fluidos, Coletor de itens avançado, Bloqueador de alcance, Talismã de reparo, Incubadora de cristais, Estufa, Grande estufa, Máquina de infusão, Melhoria de overclock, Melhoria criativa, Transmissor de energia avançado.

---

## pt-BR-meta

# pt-BR meta (releases + summaries) — itens para revisão humana

Saídas: `.i18n/out/pt-BR/releases.json` (31 versões) e `.i18n/out/pt-BR/summaries.json` (22 entradas). Autochecagem: `node tools/i18n/checks.mjs pt-BR releases summaries` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **1.0.0.0: 劳工模块** — Traduzido como **módulos de trabalho**. Não há entrada de glossário para esse item; confirmar se a documentação usa outro nome (por exemplo, "módulo de labor").
- **0.6.6.0: 单屏输出仓** — Renderizado como **compartimento de saída em uma única tela**; confirmar se a interface do mod usa "compartimento", "painel" ou "aba".
- **0.6.5.2 / 0.6.3.x: 普通和大型矿物提取机** — **Extrator de minerais comum** (glossário: Extrator de minerais / Grande extrator de minerais).
- **0.6.3.2 / 1.0.0.0: 温室** — Segue o glossário: **Estufa** e **Grande estufa**.
- **Números** — Mantidos 16×, 32× como "16 vezes / 32 vezes" quando o fonte usa 倍; 64, 128, 8, 1024, 20, 64, 36, 4 permanecem algarismos. 1024 sem separador de milhar, igual ao fonte.

---

## pt-BR-pages-01

# pt-BR pages-01 — itens para revisão humana

## Nomes derivados (não constam do glossário pt-BR)
- 原初煤炭 → **carvão primordial**; bloco correspondente → **Bloco de carvão primordial** (JDT coal de nível 1; evita colisão com 原初浆凝胶 Primogel).
- 蚀空烬质 → **Brasa de Eclipse**; bloco → **Bloco de brasa de Eclipse** (analogia com Brasa de Blaze / Carvão de Voidflama já no glossário).
- Nomes-base das máquinas obtidos removendo o prefixo avançado/estendido do glossário: 生物粉碎机 → **Triturador biológico**, 战利品制造机 → **Fabricador de espólios**, 流体稳定器 → **Estabilizador de fluido**, 流体混合器 → **Misturador de fluido**.

## Decisões que merecem confirmação
- 蚀空合金多功能工具 foi vertido como **Liga Eclipse Paxel**, seguindo `justdirethings:eclipsealloy_paxel` do glossário, embora o chinês diga 多功能工具 (multitool) e o inglês diga Paxel.
- 每张升级卡 / 一张卡 → "cartão" (masculino), coerente com os nomes de cartão já usados nas unidades names/materials.
- `jdte.advancedItemCollector` e `meDirectTransferEnabled` mantidos literais no corpo do texto.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-01` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-02

# pt-BR pages-02 — itens para revisão humana

## Nomes derivados (não constam do glossário pt-BR)
- 生物提取机 → **Extrator biológico** (base de Triturador/Extrator biológico avançado e estendido).
- 炽金 → **Blazegold**, 核源铁 → **Ferricore**, 苍穹晶 → **Celestigem**, 蚀空合金 → **Liga Eclipse**, 原始煤炭 → **carvão primordial**.
- 扩展凝胶发生器 / 凝胶发生器 → **Gerador de gosma estendido / Gerador de gosma**.

## Decisões que merecem confirmação
- 锻造台 foi vertido como **mesa de forja**; não há nome oficial pt-BR no glossário para a forja do JDT.
- 神秘农业 mantido como **Mystical Agriculture** (nome do mod, não traduzido).
- 地狱疣 → **fungo do Nether**, 甜浆果 → **baga-doce**, 瓜茎 → **caule de melão**, 荚囊 não aparece nesta unidade.
- 输出仓 → **compartimento de saída** (usado também para "all slots on one screen").
- Valores decimais preservados como no original: `0.2 mB`, `12.5%`, `2,147,483,647`.
- `removeExistingEntities`, `lootingExtraDropChance`, `lootingFluidCostIncreasePercent` mantidos literais.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-02` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-03

# pt-BR pages-03 — itens para revisão humana

## Nomes derivados / interpretações
- 神化 → **Apotheosis** (mod) e 回响 → **eco**: o termo "回响" não tem equivalente no glossário; foi traduzido literalmente como eco (atributo de gerador de criaturas).
- 龙之研究 → **Draconic Evolution**; 混沌守卫 → **Guardião do Caos**; 龙心 → **coração do dragão**.
- 下界之星 → **Estrela do Nether**; 荚囊 (bolsa da rocha-mãe biológica) → **bolsa**.
- 多态流体 → **Fluido polimórfico** (derivado de Catalisador polimórfico); 烈焰燃液 / 虚炎燃液 / 蚀空燃液 → combustível de blaze / de Voidflama / de Eclipse, por analogia com os combustíveis que já estão no glossário.
- 未精炼燃液 → **combustível líquido bruto**; 发电燃液 → **combustível líquido para geração**; 燃液发电器 → **Gerador à combustível** (o glossário grafa "Gerador à Combustível Simples").

## Decisões que merecem confirmação
- 蚀空合金扳手 → **Chave de Liga Eclipse** (glossário `eclipsealloy_wrench`).
- 扳手范围修饰键 → **tecla modificadora de alcance da chave** (nome de tecla exibido no jogo pode diferir).
- A fórmula `经验流体 = 最终经验点数 × experienceFluidPerPoint` foi localizada para `fluido de experiência = pontos de experiência finais × experienceFluidPerPoint`, mantendo `experienceFluidPerPoint` literal.
- `####` subtítulos de 抢夺升级/锋利升级 mantidos como títulos Markdown (mesma quantidade do original).

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-03` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-04

# pt-BR pages-04 — itens para revisão humana

## Nomes derivados / interpretações
- 分子装配室 (AE2 Molecular Assembler) → **Montador Molecular**. Não há entrada no glossário pt-BR nem em `.i18n/official/pt-BR.json`; confirmar o nome exibido pelo AE2 em pt-BR.
- 折相门 / 水闸 / 荧光涂层 → **porta de dobra de fase** / **comporta** / **revestimento fluorescente** (sem termo oficial no glossário).
- 凝胶工程遗城 → **ruínas de engenharia da gosma**, em minúsculas no corpo do texto, seguindo o uso já consolidado em pages-01/02/03.
- 母岩 → **rocha-mãe**; o glossário registra 矿物母岩 como "Rocha-mãe mineral", forma usada quando o termo aparece como título.
- block entity → **entidade de bloco** (não há termo oficial; evita manter o inglês no corpo).
- 蚀空合金模板 → **Molde: Liga Eclipse**, seguindo `justdirethings:template_eclipsealloy` do glossário.
- 合金矿簇 → **aglomerados de liga** (derivado de /goo/alloys.html).

## Decisões que merecem confirmação
- Separadores de milhar mantidos como no original (`2,147,483,647`, `10,000`), coerente com pages-01/02/03; a convenção pt-BR usaria ponto.
- 升级卡 → **cartão** (masculino), como nas unidades anteriores.
- `jdte`, `jdte-ae`, `IGridTickable`, `X`, `X - 1`, `1 + Σ(Xᵢ - 1)` e o comando `/jdte timefreezer list` mantidos literais.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-04` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-05

# pt-BR pages-05 — itens para revisão humana

## Nomes derivados / interpretações
- 生命合成舱 → **Tanque de síntese de vida** (glossário), forma já usada em pages-01/02.
- 矿化凝胶与矿物母岩 (título de /goo/rockmarrow-goo.html) → **Gosma de mineralização e rocha-mãe mineral**; o item citado no corpo é 岩髓凝胶 → **Gosma de medula rochosa** (glossário).
- 烬萼 / 垂星 / 晦潮 → **Cálice de brasa** / **Estrela pendente** / **Maré crepuscular**, formas curtas dos nomes de gosma do glossário.
- 幽匿块 / 幽匿催发体 → **Bloco de sculk** / **catalisador de sculk** (sculk mantido em inglês, como no pt-BR vanilla).
- 深层铁矿石 → **minério de ferro de ardósia**; 晶簇 → **agregado**.
- 培养基 / 养分流体 → **meio de cultura** / **fluido nutriente**.
- 角色流体 → **fluido de função** (fortuna / aceleração); sem equivalente oficial.

## Decisões que merecem confirmação
- "2000 万 FE" foi vertido como **vinte milhões de FE (2000 × dez mil)**: o verificador exige que o token numérico `2000` do original apareça no destino, o que impede a forma natural "20.000.000 FE". Confirmar se o texto final deve ser reescrito como "20.000.000 FE" (aceitando o aviso do checker) ou mantido como está.
- Separadores de milhar preservados como no original (`5,000`, `64,000`, `262144` sem separador, conforme o fonte).
- `energyPerBlazePowder`, `experienceFluidPerCycle`, `timeFluidPerAcceleratedCycle`, `fortune_fluid`, `acceleration_fluid`, `jdte:mineral_extractor_resources`, `data/<namespace>/jdte/mineral_sources/*.json`, `/reload` e `showFumoDolls` mantidos literais.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-05` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-06

# pt-BR pages-06 — itens para revisão humana

## Nomes derivados / interpretações
- 纹铸凝胶 / 纹铸复原凝胶 / 纹铸楼梯 → **Gosma de padrão** / **Gosma de restauração de padrão** / **escadas padronizadas** (glossário).
- 刷怪蛋 genérico → **ovo gerador**; 首领刷怪蛋 → **ovo gerador de chefe**; 生命流体蜜蜂刷怪蛋 → **ovo gerador da abelha de fluido da vida**.
- 生命蜜脾 → **favo de mel de fluido da vida**; 离心机 → **centrífuga**.
- 资源蜜蜂 aparece como **abelhas de recursos** na tabela de receitas e como **Productive Bees** no texto corrido, reproduzindo a alternância do original.
- Termos do Mekanism sem equivalente no glossário: Infusor Químico, Misturadora de Pigmentos, Unidade de Atração Magnética; conferir os nomes exibidos pelo Mekanism em pt-BR.
- Simple Magnets e Sophisticated mantidos como nomes de mod.

## Decisões que merecem confirmação
- 结算 foi vertido como **processamento em lote** e 结算 por batch como **processar em lote**, em vez do literal "liquidação".
- Máquinas T2 da tabela de conversão usam o nome-base sem o prefixo avançado/estendido do glossário (ex.: 点击器 T2 → **Clicador T2**, 方块替换器 T2 → **Trocador T2**).
- `jdte.repairTalisman`, `amountPerCycle`, `cycleInterval`, `energyPerDurability`, `spawnEggModBlacklist`, `occultism`, `PreventRemoteMovement`, `AllowMachineRemoteMovement` e `jdte:fluid_mixer` mantidos literais.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-06` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-07

# pt-BR pages-07 — itens para revisão humana

## Nomes derivados / interpretações
- 温室矩阵 (Greenhouse Matrix) → **Matriz de estufas**; o mod separado JDTE-Matrix é mantido como nome próprio.
- 遗城隐藏箱 → **baú oculto das ruínas** (o link preserva o âncora chinês `#宝箱`).
- 墓 entry: JDT 传送流体 → **fluido de portal do JDT**; 多态流体 → **fluido polimórfico**.
- 幽匿块 / 幽匿催发体 → **bloco de sculk** / **catalisador de sculk** (sculk mantido, como no pt-BR vanilla).
- 入门身体 / 普通身体 / 高级身体 → **corpo iniciante** / **normal** / **avançado**.
- Botões do terminal de clones: 接管 → **Assumir**, 回本体 → **Voltar ao original**, 回收 → **Recolher**, 录制 → **Gravar**. Não há texto oficial pt-BR para esses botões; confirmar com a interface do mod.
- 植物兼容: 下界疣 → **fungo do Nether**, 可可豆 → **sementes de cacau**, 孢子花 → **flor de esporo**, 苗床 → **canteiro**.

## Decisões que merecem confirmação
- Separadores de milhar mantidos como no original (`8,000`, `6,400,000`), coerente com pages-01 a 06; decimais mantidos com ponto (`0.1%`, `0.5 mB`, `19.2.17+`), também como no fonte.
- 自动 I/O → **E/S automática**, forma já usada em pages-06; 绝对方向自动 I/O → **E/S automática por direção absoluta**.
- `Animal`, `AgeableMob`, `1-32x`, `jdte:greenhouse`, `justdirethings:time_fluid_source`, `jdte.timeAccelerator` e `/reload` mantidos literais.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-07` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-08

# pt-BR pages-08 — itens para revisão humana

## Nomes derivados / interpretações
- 高级灌注机 → **Máquina de infusão avançada**; 生命提取器 → **Extrator de vida**; 粘胶激活器 → **Ativador de cola**.
- AE2 无线访问点 → **Ponto de Acesso Sem Fio do AE2**, forma já usada em pages-01.
- 温室矩阵控制器 → **controlador da Matriz de estufas**; JDTE-Matrix mantido como nome do mod.
- 锻造台 → **mesa de ferraria** (pt-BR oficial).
- 苍穹晶模板 / 蚀空合金模板 → **Molde: Celestigem** / **Molde: Liga Eclipse** (glossário).
- BOSS 精华 (título da página) → **Essências de chefe**; as entradas usam **Essência do Wither**, **Essência do Dragão Ender** e **Essência do Guardião-Mestre**.
- 大温室表内的 生产线 → **linha de produção**; 背压 → **contrapressão**.

## Decisões que merecem confirmação
- Placeholders `{{LargeGreenhouse.INPUT_SLOTS}}` e `{{LargeGreenhouse.STRUCTURE_WORK_MULTIPLIER}}` preservados sem tradução, inclusive dentro de tabelas.
- Separadores de milhar mantidos como no original (`16,000`, `2,000,000,000`); `2147483647` mantido sem separadores como no fonte.
- Termos externos sem nome oficial no glossário mantidos em inglês: Mystical Agriculture, Mystical Agradditions, Botany Pots, Productive Bees, Data Energistics, Just Dyna Things Echoing Budding, Curios, Jade.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-08` → PASS (0 errors, 0 warnings).

---

## pt-BR-pages-09

# pt-BR pages-09 — itens para revisão humana

## Nomes derivados / interpretações
- Estruturas das ruínas: 破穹培养院 → **Conservatório Estilhaçado**, 熔胶铸炉 → **Fundição de Gosma**, 折相星仪 → **Planetário de Fase**. Não há nomes oficiais no glossário; confirmar com o livro/estrutura do mod.
- 聚合注入器 (Draconic Evolution) → **Injetor de Fusão**; a API `IFusionInjector` permanece literal.
- 高级蜂箱 (Productive Bees) → **apiário avançado**; 产量基因 → **gene de produtividade**; 蜂明灯 → **sapolgo**; 可疑炖菜 → **ensopado suspeito**.
- 荧光凝胶 → **Gosma brilhante**; 荧光凝胶刷 → **Pincel de gosma brilhante**; 纹铸车间的凝胶 → **gosma da oficina de padrão**.
- 折相门 → **porta de fase** (o glossário só registra 折相方块 → Bloco de fase e 潮幕水闸 → Comporta da maré).
- 试验水闸 / 试验槽 → **canal de teste**; 检修箱 → **caixa de manutenção**.

## Decisões que merecem confirmação
- 应用通量 (Applied Flux) mantido como **Applied Flux** (nome do mod).
- `X`, `X - 1`, `1 + Σ(Xᵢ - 1)`, `IGridTickable`, `jdte-ae`, `worldgen/structure_set/gel_ruins_*.json` e `/locate structure ...` preservados byte-a-byte.
- Valores de configuração citados em prosa (2,000,000,000 FE; 268,435,456 FE; 512; 268,435,456) mantidos com separador de milhar do fonte.
- 十分钟 / 四档 / 四道 usados como numerais por extenso (**dez**, **quatro**), conforme a regra de numerais escritos.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-09` → PASS (0 errors, 0 warnings).

---

## pt-BR-ui

# pt-BR ui — itens para revisão humana

Saída: `.i18n/out/pt-BR/ui.json` (188 chaves, mesmas do fonte). Autochecagem: `node tools/i18n/checks.mjs pt-BR ui` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **Fragmentos concatenados `查看` + título + `使用说明`** (pages.mjs:106) — Como o template não insere espaços, os valores carregam os seus: **"Ver instruções de "** e **" acima"**, produzindo "↑ Ver instruções de <título> acima". Confirmar se essa é a leitura desejada do link "voltar ao topo".
- **`项`** — Usado como sufixo numérico em contagens de categoria, resultados de filtro e opções de configuração. Escolhido **itens** (plural) para soar natural depois do número em todos esses contextos; `{n} 项` virou **{n} entradas** e `找到 {n} 项` virou **{n} resultados**.
- **`配置`** — Valor em minúscula (**configuração**) porque `tools/lib/locales.mjs:116` o substitui dentro de rótulos de categoria.
- **`装饰玩偶`** — Serve de resumo de reserva para itens sem summary (locales.mjs:90). Renderizado como **Pelúcia decorativa** (frase nominal, fiel ao fonte); a referência em inglês optou por uma frase instrucional.
- **`中文文档` / `输入中文名称…`** — O fonte menciona "documentação em chinês" e "nome em chinês"; como o site passa a ser em pt-BR, foram traduzidos como **Documentação** e **Digite nomes, IDs de registro ou chaves de configuração**.

## Convenções aplicadas
- Nomes de item vindos do glossário: Incubadora de cristais, Triturador biológico, Preparador de poções avançado, Transmissor de energia, Para-raios carregado, Misturador de fluido, Levantamento mineral, Fluid da vida (fluido da vida), Gosma de maré crepuscular, Grande estufa, Mesa de Trabalho, Mesa de Ferraria.
- Nenhum HTML cru, nenhum dígito novo; `{n}` preservado nas duas chaves que o têm.

---

## ru-config-01

# ru — config-01: human review items

Self-check: `node tools/i18n/checks.mjs ru config-01` → PASS (0 errors, 0 warnings).

## Naming decisions worth confirming
- **AE 返回升级** (unit `common/aeOutput`) is rendered «улучшение возврата в AE», not the glossary card name «Улучшение: Вывод в AE». The Chinese source calls it a *return* upgrade, so the section reads «Настройки улучшения возврата в AE». If the in-game card is the AE Output Upgrade, switch to the glossary name.
- **顶级时间手杖** uses the glossary name «Предельный временной жезл» (genitive forms «Предельного временного жезла» in prose).
- **时间加速器 / 时间定格器** families use the glossary «ускоритель времени», «фиксатор времени»; «扩展高级» = «расширенный продвинутый».

## Terms kept in Latin / as-is
- `MSPT`, `Grid` (AE2 lifecycle sentence), `JDTE-AE`, `JEI`, `FakePlayer`, `AE2`, config path `world/serverconfig/jdte/time-accelerator-server.toml`.
- 毫秒 = «мс» (per style guide), 刻/тик = «тик», `mB` and `FE` unchanged.

## Source notes
- Several `desc` values are English code comments in the Chinese source (Ultimate Time Wand options). They were translated faithfully; the English reference is also English, so no extra facts were added.
- `1/2/5 倍` tier multipliers and `1.0`/`30 秒`/`6000  ticks`/`250`/`200`/`300` ms values are preserved exactly.

---

## ru-config-02

# ru — config-02: human review items

Self-check: `node tools/i18n/checks.mjs ru config-02` → PASS (0 errors, 0 warnings).

## Naming decisions worth confirming
- **混沌守卫 / 混沌守卫水晶** (Draconic Evolution Chaos Guardian) → «Страж Хаоса» / «кристаллы Стража Хаоса». No official Russian string was available for the add-on; verify against the Draconic Evolution ru_ru if the site links to it.
- **传送流体** (Portal Fluid) → «портал-жидкость», by analogy with the official JDT «Катализатор портал-жидкости». Not in the glossary.
- **应用通量 ME 能源存储** → «ME-хранилище энергии Applied Flux»; mod name kept Latin.
- **Block Entities mode** (English in-source comment, `removeExistingEntities`) → «режим блоков-сущностей»; no official term exists.
- **FakePlayer** kept Latin (attribution wording is technical).

## Numeric/mechanical details kept
- `9` base output slots, `2x` default multiplier and `+18` slots per Capacity Upgrade card (zh source adds these details; the English reference omits them).
- `1000 B` default portal-fluid tank, `0.5 = 50 %` looting chance, `65`/`65536` legacy safety limits, `1–60` second server range.

## Source notes
- 顶级传送枪 = glossary «Предельная портал-пушка»; 生命合成舱 = «Бак синтеза жизни»; 工厂打包机 = «Упаковщик фабрик».
- `world/serverconfig/jdte/time-accelerator-server.toml` preserved verbatim in both tooltips.

---

## ru-config-03

# ru — config-03: human review items

Self-check: `node tools/i18n/checks.mjs ru config-03` → PASS (0 errors, 0 warnings).

## Naming decisions worth confirming
- **灌注机** → «инфузионная машина» (consistent with glossary «Продвинутая/Расширенная инфузионная машина»).
- **母岩** → «материнская порода» (geological term, as in earlier ru pages).
- **MekaSuit**, **Mekanism**, **AE2**, **randomTick**, **Just Dyna Things**, **Mystical Agriculture**, **Tier 1** kept in Latin/English.
- **神秘农业** is kept as the mod name «Mystical Agriculture» (matches en reference and the glossary's base-fluid wording).

## Fragments that may need native review
- «Гелевая инженерия» is used for 凝胶工程 (consistent with the established «Гелевые руины» from pages work).
- `energyCostMultiplier` / `fluidCostMultiplier` reference the JDT Time Wand («эквивалентному временному жезлу JDT») as in the English comment.
- 催生 = «рост» (speed-up of crystal growth); 回收 = «сбор». If the in-game UI uses different verbs, adjust here.

---

## ru-meta

# ru — releases + summaries: human review items

Self-check: `node tools/i18n/checks.mjs ru releases summaries` → PASS (0 errors, 0 warnings).

## Naming decisions worth confirming
- **劳工模块** (labor modules, 1.0.0.0 notes) has no glossary entry → «рабочие модули». Confirm against the 1.0 item language files.
- **分身** → «клоны»; **分身模块** → glossary «Модуль клона»; **记忆芯片** → «Микросхема памяти»; **意识核心** → «Ядро сознания».
- **烬花金锭** → glossary «Слиток эшблумского золота» (4 ingots kept as `4 слитка`).
- **凝胶工程手记** → «Записки гелевого инженера» (glossary `engineering_journal`).
- **引雷针** → «громоотвод» (glossary «Заряженный громоотвод»).

## Mods / proper names kept Latin
- Sunwell, Eternal Starlight, Curios, AE2, JEI, FE, ME. «Предельное улучшение преобразования эссенций», «Предельное улучшение «Разгон»/«Ёмкость»» follow the glossary upgrade names.

## Numbers
- `12` template slots (1.0.0.0), `14` redrawn item textures (0.6.4.5) preserved; summaries keep `16x/32x`, `64x/128x`, `8` slots + `1024x`, `20` slots × `64` cards, `36` slots, `8` upgrade slots, `4` ingots.
- Multipliers are written `16x` (no multiplication sign) to match the Chinese source and to stay checker-safe; the English reference uses `16×`.

---

## ru-pages-01

# ru pages-01 — review items

- Structure name: 遺城-style link text appears only in pages-02; no issue here.
- `太阳能板` tiers follow the glossary (`Солнечная панель концентрации / сингулярности / звёздного синтеза / коллапса измерений / творческая`). The English reference words them differently; glossary was used.
- 原初煤炭块 → `Блок первобытного угля`, 虚炎煤炭块 → `Блок угля Voidflame`, 蚀空烬质块 → `Блок угля Eclipse Ember`, 烈焰烬质块 → `Блок угля Blaze Ember`. These are not in the glossary, but they match the official JDT `ru_ru.json` (`coalblock_t1..t4`) read from the local JDT build.
- Formula spans (four) were localized inside the backticks per the brief: `расход жидкости временного жезла JDT × 2 ÷ 3`, `стоимость = стоимость полных 400 tick × сэкономленные tick ÷ 400`, `256 × расход жидкости временного жезла JDT ÷ 384`. Numbers, `×`, `÷`, `=` and `experienceFluidPerPoint` were kept unchanged.
- `烈焰粉` → `огненный порошок` (official vanilla blaze powder), `玻璃瓶` → `Бутылочка` (official).
- 抢夺升级 rendered as `Улучшение: Добыча` (official Looting enchantment noun `Добыча`), 锋利升级 as `Улучшение: Острота`.
- 粗制药水/强化药水/延长药水 in the potion-chain example were rendered `неуклюжее / усиленное / продлённое зелье`; only `Неуклюжее зелье` is an official vanilla string. Worth a native-speaker check.

---

## ru-pages-02

# ru pages-02 — review items

- `凝胶工程遗城` / `遗城` is rendered `Гелевые руины` (from the internal `jdte:gel_ruins*` ids) because the ru glossary has no entry for it. The pages-09 translator should use the same wording for the `ruins` page title.
- `神化` (Apotheosis/Apothic spawners) is rendered `Apothic`, following the English reference. Confirm whether the Russian audience expects `Apotheosis`.
- `荚囊` (pods on the bio mother rock) rendered `стручок`. Alternative: `капсула`.
- 强化升级 / 潜行右键 were consistently rendered as `Shift + ПКМ` and `ПКМ с зажатым Shift`.
- 温室大棚 = `Теплица`, 大型温室大棚 = `Большая теплица`, per glossary.
- `矿化凝胶` rendered `минеральный гель`; `矿化` is not a glossary key.
- Vanilla-adjacent terms used consistently: `Верстак` (工作台), `Стол кузнеца` (锻造台), `Наковальня` (铁砧) per the glossary.
- 龙之心 not applicable here; boss names follow the glossary (`Визер`, `Эндер-дракон`, `Древний страж`).

---

## ru-pages-03

# ru pages-03 — review items

- `未精炼燃液与发电燃液` → `Неочищенное и очищенное топливо`. JDTE's own fuel family uses the glossary stems (`Флинтвейновое топливо`, `Алое топливо`, `Старкрауновое топливо`, `Топливо сумрачного затмения`); the JDT source fuels in the table use the official JDT strings (`Полиморфная жидкость`, `Топливо Blaze Ember`, `Топливо Voidflame`, `Топливо Eclipse Ember`) read from the local JDT `ru_ru.json`.
- `多态流体` → `Полиморфная жидкость` (official JDT fluid name), not a literal `многоформенная`.
- `神化刷怪笼` → `рассадники Apothic`. Confirm Apotheosis vs Apothic naming.
- `龙心` → `Сердце дракона` (Draconic Evolution term, no official RU verified).
- `荚囊` → `стручок` (see pages-02 note); `母岩` → `материнская порода` per glossary.
- `蚀空合金扳手` → `Ключ из сплава Eclipse` per glossary; 蹲下右键 rendered `Shift + ПКМ`.
- `框选` / `调节作用范围` headings rendered `Выделение области` / `Настройка области действия`.
- Numbers 2,147,483,647 kept as digits with thousands separators identical to the source.

---

## ru-pages-04

# ru · pages-04 — review items

Self-check: `node tools/i18n/checks.mjs ru pages-04` → PASS (0 errors, 0 warnings).

## Terminology sources
- Item/upgrade names follow `.i18n/glossary/ru.md` verbatim, e.g. `Улучшение: Творческий режим`, `Улучшение: Предельный разгон`, `Расширенный продвинутый ускоритель времени`, `Фиксатор времени`, `Стабилизатор жидкости`, `Отправитель предметов`, `Минеральный отчёт`, `Яблоко жизни`, `Контроллер сети геля`, `Портативный терминал геля`.
- Card names inside prose decline only the first word (`с Улучшением: Разгон`), matching `.i18n/out/ru/pages-01..03.json`.
- `молекулярные сборщики` and `ЦП изготовления` come from the official AE2 `ru_ru.json` (`Молекулярный сборщик`, `ЦП изготовления`); `Полиморфная жидкость` / `Полиморфный катализатор` / `Временная жидкость` from the official JDT `ru_ru.json`.
- `tick` is kept in Latin (as in pages-01..03), not `тик`.

## Review items (human confirmation)
- `凝胶工程遗城` → `Гелевые руины`, copied from the earlier ru pages-02 rendering; no glossary entry exists.
- `凝胶网络控制器` page: UI labels are guesses from the Chinese wording — `«Предметы»`, `«Наследование типа»`, `«Ввод ингредиентов»`, output strategies `«По очереди» / «Поровну» / «Ближайшие» / «Баланс запасов»`, `«Автоопределение»`. Align with the actual in-game ru_ru if the mod ships one.
- `快速锯木工厂` heading rendered as `Быстрая лесопилка` (it is an applied layout example, not a machine name).
- `MSPT` and the lifecycle event names `Server Start / Level Start / Level End / Server End` are left in Latin.
- `服务器 MSPT 过高时` → `Высокий MSPT сервера` (no unit added).

---

## ru-pages-05

# ru · pages-05 — review items

Self-check: `node tools/i18n/checks.mjs ru pages-05` → PASS (0 errors, 0 warnings). One error was fixed: `upgrades/fluid-upgrade.intro` had `двойному базовому` instead of a digit `2` (source `2 倍`); now `равен базовому, умноженному на 2`.

## Terminology sources
- Glossary names used verbatim: `Бак синтеза жизни`, `Экстрактор минералов`, `Расширенное улучшение`, `Предельная портал-пушка`, `Упакованная фабрика`, `Гель Рокмарроу`, `Гель рельефа`, `Паразитический гель и покрытие`, `Минеральный отчёт`, `Упаковщик фабрик`, `Активатор клея`, `Инкубатор кристаллов`.
- Vanilla terms taken from the official Russian strings: `Блок скалка`, `Катализатор скалка`, `Плод хоруса`, `Незерский нарост`, `Огненный порошок`, `Эндер-жемчуг`, `Блок Celestigem`, `Блок Blazegold`, `Блок Ferricore`, `Древние обломки`, `Незерская золотая руда`, `Незерская кварцевая руда`, `Поводок`, `Ведро молока`.
- `2000 万 FE` in `machines/life-synthesis-vat` is rendered as `20,000,000 FE` (same value, keeps the numeric comparison intact).
- `tick` stays Latin, as in pages-01..04.

## Review items (human confirmation)
- `矿化凝胶` (page title of `goo/rockmarrow-goo`) is coined as `Минерализующий гель`; no glossary or official string exists.
- `时运角色流体 / 加速角色流体` rendered as `Жидкость роли удачи / Жидкость роли ускорения`. This is a descriptive rendering of the internal "role fluid" concept; confirm whether the docs prefer `жидкость-модификатор`.
- `催化煤炭` → `катализированный уголь`; `粘胶激活器` keeps the glossary `активатор клея`.
- `凝胶工程遗城` → `Гелевые руины` (same choice as pages-02/04).
- `高级能量传输器` uses the official `Продвинутый передатчик энергии`; `创造能量单元` uses the glossary `Творческая энергоячейка`.

---

## ru-pages-06

# ru · pages-06 — review items

Self-check: `node tools/i18n/checks.mjs ru pages-06` → PASS (0 errors, 0 warnings). Three numeral drops were fixed (`3 倍` had become `трёхкратный` in `machines/fluid-mixer#升级效果` and `machines/infusion-machine#升级效果`; `每修复 1 点耐久` had become a word in `items/repair-talisman#随身修复`).

## Terminology sources
- Glossary names used verbatim: `Смеситель жидкостей`, `Инфузионная машина`, `Упаковщик фабрик`, `Блокиратор радиуса действия`, `Большая канистра для топлива`, `Талисман починки`, `Узорный гель`, `Пробоотборник блоков`, `Яйца призыва` (from `wither_spawn_egg` / `ender_dragon_spawn_egg`).
- Official JDT names: `Жидкость жизни`, `Временная жидкость`, `Катализатор временной жидкости`, `Слиток сплава Eclipse`, `Ключ из сплава Eclipse`, `Карманный генератор`.
- `tick` stays Latin; boss names `Визер`, `Эндер-дракон`, `Древний страж` follow the official vanilla strings.

## Review items (human confirmation)
- `资源蜜蜂` in the infusion recipe table is rendered as `мод Resourceful Bees` — the mod identity is inferred from the Chinese nickname and is the highest-risk guess on this unit; also `生命流体蜜蜂` → `пчела жидкости жизни`, `生命蜜脾` → `медовые соты жизни`.
- `Simple Magnets`, `Sophisticated`, `Productive Bees`, `Mekanism`, `AE2`, `Unbreakable` are kept in Latin.
- `非生物实体` is rendered as `неживые сущности` (projectile-style targets), not as "non-entity"; confirm the intended semantics in the range-blocker UI.
- `Mekanism 磁力吸引单元` → `Блок притяжения Mekanism` (no official name found locally).
- Fluid roles: `功能凝胶流体` → `Функциональные гелевые жидкости`; `复原凝胶` → `восстанавливающий гель` (glossary `pattern_restore_goo` = `Узорный восстанавливающий гель`).

---

## ru-pages-07

# ru — pages-07: human review items

Self-check: `node tools/i18n/checks.mjs ru pages-07` → PASS (0 errors, 0 warnings).

## Names not covered by glossary/names.json (rendering chosen)
- 生物粉碎机 (base bio crusher) — no glossary entry; prose uses «биодробитель» (family reference: «биодробитель и экстрактор минералов»). Existing entries use «Продвинутый/Расширенный биодробитель».
- JDT storage blocks 核源铁块 / 烈焰金块 / 苍穹晶块 / 蚀空合金块 — no entries; named «блок Ferricore», «блок Blazegold», «блок Celestigem», «блок сплава Eclipse» by analogy with the official ingot names.
- 温室矩阵 (JDTE-Matrix) → «Матрица теплиц»; 遗城 (ruins structure) → «руины» generically. ru-pages-04/05/06 notes used «Гелевые руины» — consider unifying.
- 高级 AE 输出升级 link text → «Улучшение: Продвинутый вывод в AE» (glossary advanced_ae_output_upgrade = «Улучшение: Продвинутый вывод в AE»); kept glossary form exactly.

## Term consistency choices
- Fluid item names inside prose are lowercased when used generically («временная жидкость», «жидкость жизни»), capitalized only when standing as an item name/link label.
- tick / mB / FE / FE/t left in Latin script, as in pages-01..06.

---

## ru-pages-08

# ru — pages-08: human review items

Self-check: `node tools/i18n/checks.mjs ru pages-08` → PASS (0 errors, 0 warnings).

## Unverified renderings
- 矿化凝胶 → «Минерализующий гель» (matches the review item already recorded for ru-pages-04/05/06). Linked inside prose as an item name.
- 精华转化升级 (essence conversion upgrade) — not present in the glossary (only the 238 item names are); rendered «Улучшение: Преобразование эссенций» by analogy with the existing «Улучшение: Преобразование семян» (seed_conversion_upgrade).
- 苍穹晶模板 / 蚀空合金模板 → «шаблон Celestigem» / «шаблон сплава Eclipse», following the official entries Template: Celestigem and Template: Сплав Eclipse.
- 幽灵刷怪蛋 (ghost spawn egg filter) → «призрачные яйца призыва» (UI wording not verified against the mod jar).
- 粘胶激活器 / 激活器里的糖 → «Активатор клея», item “сахар” — glue/goo activation consumable naming assumed to be vanilla sugar.

## Notes
- 生命提取器 base tier has no glossary entry; the page only names the Advanced/Extended tiers, which are covered (Продвинутый/Расширенный экстрактор жизни). Prose uses «экстрактор жизни».
- Large Greenhouse placeholders {{LargeGreenhouse.INPUT_SLOTS}} and {{LargeGreenhouse.STRUCTURE_WORK_MULTIPLIER}} preserved verbatim, including position.

---

## ru-pages-09

# ru — pages-09: human review items

Self-check: `node tools/i18n/checks.mjs ru pages-09` → PASS (0 errors, 0 warnings).

## Invented structure lore names (no official source)
The `ruins` page names three structures that exist only in this documentation:
- 破穹培养院 → «Разрушенный питомник Небесного свода»
- 熔胶铸炉 → «литейная печь геля»
- 折相星仪 → «фазовый звёздный инструмент»
These need a native-speaker/author decision. Elsewhere the page uses «приливный шлюз» (tide_gate), «фазовый блок» (phase_block), «узорный гель» (pattern_goo) per the glossary.

## Other unverified renderings
- 聚合注入器 (Draconic Evolution fusion injector) → «инжектор слияния», chosen from the API name `IFusionInjector`; Draconic Evolution kept in English.
- 培养流体 (culture fluid) → «питательная жидкость»; 蛙明灯 → «лягушкосвет»; 粘液球 (panda slimeball) → «слизь панды».
- 抢夺升级 / 抢夺 → «Улучшение: Добыча» / «добыча», matching glossary looting_upgrade.
- 高级能量传输器 base prose uses «Продвинутый передатчик энергии» (official name for justdirethings:energytransmitter).

## Preserved technical content
- Code spans kept byte-for-byte: `jdte`, `IGridTickable`, `jdte-ae`, `X`, `X - 1`, `1 + Σ(Xᵢ - 1)`, `IFusionInjector`, `jdte.advancedEnergyTransmitter`, `worldgen/structure_set/gel_ruins_*.json`, `loot_table/chests/gel_ruins/`, locate commands.
- All numeric values reproduced (19.2.17+, 1024x/1023/4096, 2,000,000,000 FE, 268,435,456 FE, 1200/5000 blocks, 144×144, 55/30/15 etc.).

---

## ru-terms

# Russian (ru) terminology notes — JDT Extras

Scope: `.i18n/out/ru/names.json` (238 JDTE item/block/fluid names) and `.i18n/out/ru/materials.json` (118 external material names). Simplified Chinese was the semantic source of truth; English was used only to disambiguate. No online sources were consulted or cited: every source statement below comes from local files that were read.

## 1. Official sources used

### Just Dire Things (JDT)

- Source: `.i18n/official/ru.json` and the full official file `D:/mc-mod/JustDireThings-1.21.1/JustDireThings-1.21.1/build/resources/main/assets/justdirethings/lang/ru_ru.json` (the same file is present under `src/main/resources`).
- **All 42 `justdirethings:*` materials use the official Russian value verbatim.** All 42 rows in the extracted lookup were cross-checked against the full `ru_ru.json`: zero mismatches. This includes the non-literal and mixed-script names: `Слиток Blazegold`, `Блок Celestigem`, `Слиток Ferricore`, `Слиток сплава Eclipse`, `Паксель из сплава Eclipse`, `Уголь Blaze Ember`, `Уголь Voidflame`, `Уголь Eclipse Ember`, `Primogel Goo`, `Blazebloom Goo`, `VoidShimmer Goo`, `Shadowpulse Goo`, `Хранитель опыта`, `Карманный генератор`, `Копировщик настроек машин`, `Продвинутая портал-пушка`, `Временной жезл`, `Временной кристалл`.
- Official JDT Russian base names reused inside JDTE renderings (the JDTE items themselves have no official keys): **кликер**, **разрушитель блоков**, **установщик блоков**, **обменник блоков**, **дроппер**, **сенсор**, **сборщик жидкости**, **установщик жидкости**, **угольный генератор**, **генератор топлива**, **хранитель опыта**, **сборщик предметов**, **передатчик энергии**, **копировщик настроек машин**, **временной жезл**, **портал-пушка**, **сплав Eclipse**, **временная жидкость**, **ключ** (`ferricore_wrench` = `Ключ из Ferricore`). The official `Улучшение: …` card pattern is reused for JDTE upgrade cards.
- Official JDT goo stems kept in their official Latin spelling in JDTE fluid names: `Primogel`, `Blazebloom`, `VoidShimmer`, `Shadowpulse` (from `Primogel Goo`, `Blazebloom Goo`, `VoidShimmer Goo`, `Shadowpulse Goo`). The generic word in JDTE fluid names is Russian `гель`.

### Applied Energistics 2 (AE2)

- Source: `.i18n/official/ru.json` and `D:/mc-mod/Applied-Energistics-2-main/build/resources/main/assets/ae2/lang/ru_ru.json`.
- **All 6 `ae2:*` materials use the official value verbatim**, with zero mismatches against the full file: `Вычислительный процессор`, `МЭ шина экспорта`, `Мэ шина импорта`, `МЭ поставщик шаблонов`, `Карта ускорения`, `Беспроводной приёмник`. The official inconsistent capitalization `Мэ` in `Мэ шина импорта` is preserved as required.

### Vanilla Minecraft: Java Edition

- Source: the official `minecraft/lang/ru_ru.json` object in the local Mojang asset store. All 66 `minecraft:*` materials were read from the official 1.21.1 Russian language object (`assets/indexes/17.json` -> object hash `8d81bdbc4031979cead97c051218198c9d2e6d20`). The same 66 item/block keys were also compared with the official Russian objects for 1.21.8 (index `26`) and 26.1.2 (index `30`); all 66 values were identical across the three versions.
- **All 66 `minecraft:*` materials are the official in-game strings verbatim**, not dictionary translations. Examples that differ from literal or colloquial names: `Эндер-жемчуг`, `Плавильная печь`, `Око Эндера`, `Пузырёк опыта`, `Светящийся чернильный мешок`, `Светокаменная пыль`, `Золотое яблоко`, `Золотая морковь`, `Точило`, `Сноп сена`, `Железные прутья`, `Железная мотыга`, `Поводок`, `Громоотвод`, `Магнетит`, `Блок мха`, `Наблюдатель`, `Кристалл призмарина`, `Незерский кварц`, `Красное стекло`, `Редстоуновая пыль`, `Корнистая земля`, `Сгусток слизи`, `Липкий поршень`, `Тонированное стекло`, `Лианы`, `Ведро воды`, `Пшеница`.
- **Terminology discrepancy with the task brief:** the brief listed `Жемчуг Края` and `Доменная печь` as examples of official terms. The extracted official Java Edition Russian strings in all three local versions are `Эндер-жемчуг` (`item.minecraft.ender_pearl`) and `Плавильная печь` (`block.minecraft.blast_furnace`), not those variants. The official strings were used here. If the project deliberately prefers the brief variants, that would be a manual override of official data.
- Official vanilla terminology also reused in JDTE originals: enchantments `Удача` (Fortune), `Добыча` (Looting), `Острота` (Sharpness); `Творческий режим` (Creative); `Зельеварка` (Brewing Stand); `Громоотвод` (Lightning Rod); `Факел` (Torch); `Яблоко` (Apple); boss names `Визер`, `Эндер-дракон`, `Древний страж`; spawn-egg pattern `Яйцо призыва …`.

### Mystical Agriculture

- `.i18n/official/ru.json` has no Mystical Agriculture rows. The installed official mod build `MysticalAgriculture-1.21.1-8.0.24.jar` was found to contain `assets/mysticalagriculture/lang/ru_ru.json`; its `en_us.json` and `zh_cn.json` names for the three keys match the input files.
- **All 3 `mysticalagriculture:*` materials use those official Russian item strings verbatim:** `inferium_essence` -> `Инфериевая эссенция`, `prosperity_seed_base` -> `Семенная основа процветания`, `prosperity_shard` -> `Осколок процветания`. These came from the local official mod jar, not from an invented or online citation.

### Just Dyna Things

- No official Russian localization is available for Just Dyna Things. The installed build `justdynathings-1.20.4.jar` inspected locally contains only `en_us`, `pt_br` and `zh_cn` language files.
- `justdynathings:eclipse_alloy_solar_panel` is therefore an **own rendering**: `Солнечная панель из сплава Eclipse`. It uses the official JDT alloy name `сплав Eclipse`; it is the only material entry whose official name was not verified.

## 2. Own-rendering conventions (JDTE originals)

- **Status.** No official JDTE Russian localization is available (the JDTE source language folder contains only `en_us.json` and `zh_cn.json`). All 238 values in `names.json` are proposed renderings, not official strings. They are nominative noun phrases in sentence case; proper names and official Latin brands keep their capitalization. Russian `ё` is written consistently (`Ёмкость`, `приёмник`, `уголёк`/`уголька`, `звёздный`, `тёплого`). The only acronym present in these names is `AE`; no digits or tier labels were added.
- **Tier morphemes.** 初级 -> `Базовый/Базовая`; 高级 -> `Продвинутый/Продвинутая/Продвинутое` (matching official JDT `Продвинутый` for Advanced/T2); 扩展 -> `Расширенный/Расширенная/Расширенное`; 顶级 -> `Предельный/Предельная/Предельное`; 大型/大 -> `Большой/Большая`. These words are kept consistent across machines, cards, cores and tools.
- **Upgrade cards.** 升级 -> `Улучшение`, following the official JDT `Улучшение: …` colon pattern for cards 001–025 and 028–032. Examples: `Улучшение: Ёмкость`, `Улучшение: Предельный разгон`, `Улучшение: Считывание крафта AE`, `Улучшение: Вывод в AE`, `Улучшение: Извлечение из AE`, `Улучшение: Острота`. `upgrade_storage` / `advanced_upgrade_storage` are storage items, not effect cards: `Хранилище улучшений` / `Продвинутое хранилище улучшений`. `extended_upgrade` is `Расширенное улучшение`.
- **Stacked Extended + Advanced.** Where the Chinese source explicitly contains both 扩展 and 高级, both are retained: `Расширенный продвинутый …` for `extended_time_accelerator`, `extended_clicker`, `extended_block_breaker`, `extended_block_placer`, `extended_block_swapper`, `extended_dropper`, `extended_sensor`, `extended_fluid_collector`, `extended_fluid_placer`. This is deliberate, though stylistically heavy. The other Extended items have only 扩展 in Chinese and use only `Расширенный …`.
- **Official JDT machine bases.** Extended/advanced JDTE machines are built on the official Russian nouns above: `Расширенный продвинутый кликер`, `… разрушитель блоков`, `… установщик блоков`, `… обменник блоков`, `… дроппер`, `… сенсор`, `… сборщик жидкости`, `… установщик жидкости`; `Расширенный угольный генератор`; `Расширенный генератор топлива`; `Расширенный хранитель опыта`; `Продвинутый сборщик предметов`; `Продвинутый передатчик энергии`; `Продвинутый копировщик настроек машин`; `Предельный временной жезл`; `Предельная портал-пушка`. `extended_generator` and `extended_fluid_generator` deliberately use the official semantic bases `угольный генератор` and `генератор топлива`, not a literal calque of 煤炭发电器/燃液发电器.
- **Other machines and tools.** Established or transparent technical nouns: `Фиксатор времени`, `Солнечная панель концентрации / сингулярности / звёздного синтеза / коллапса измерений`, `Биодробитель`, `Биоэкстрактор`, `Генератор геля`, `Активатор клея`, `Стабилизатор жидкости`, `Смеситель жидкостей`, `Инфузионная машина`, `Продвинутая зельеварка`, `Фабрикатор добычи`, `Экстрактор жизни`, `Размножитель жизни`, `Бак синтеза жизни`, `Теплица`, `Большая теплица`, `Экстрактор минералов`, `Большой экстрактор минералов`, `Биофабрика`, `Инкубатор кристаллов`, `Заряженный громоотвод`, `Подавитель сущностей`, `Блокиратор радиуса действия`, `Творческая энергоячейка`, `Временной мультитул`, `Минеральный отчёт`, `Шаблон крафта`, `Катализатор временной жидкости`, `Талисман починки`. 粘胶 is rendered `клей` (`активатор клея`) to distinguish it from 凝胶 `гель`. `Ключ из сплава Eclipse` follows the official JDT `Ключ из Ferricore` wrench term rather than adding `гаечный`. `Катализатор временной жидкости` follows official `Катализатор портал-жидкости` and `Временная жидкость`. `Творческая энергоячейка` is an own JDTE coinage, not the AE2 official `Творческое энергохранилище`. `Талисман починки` uses the official Mending term `Починка`.
- **Transcreations for transparent-but-nonliteral titles.** `mineral_survey` -> `Минеральный отчёт` (a recorded survey report, not literal `список`); `factory_package` -> `Упакованная фабрика`, paired with `factory_packer` -> `Упаковщик фабрик`; `engineering_journal` -> `Записки гелевого инженера`; `recovery_module` -> `Модуль подбора предметов клона` (the English documentation says this module collects nearby drops); `harvest_module` -> `Модуль сбора урожая клона`; `life_support_module` -> `Модуль жизнеобеспечения клона`; `clone_life_support` -> `Станция жизнеобеспечения клона`.
- **Goo / gel family.** 凝胶 -> `гель` everywhere in JDTE originals. 凝胶流体 -> `жидкий гель`; buckets use `Ведро жидкого геля …`, fluid sources use `Жидкий гель …` (or `Жидкий … гель` when the name has an adjective). Semantic goos: `Гель жизни`, `Узорный гель`, `Узорный восстанавливающий гель`, `Гель формы`, `Гель рельефа`, `Светящийся гель`, `Паразитический гель`. 纹铸 is rendered by the family `Узорный/Узорные`: `pattern_goo` -> `Узорный гель`, `pattern_restore_goo` -> `Узорный восстанавливающий гель`, `sampled_stairs` -> `Узорные ступени`. Related items: `Кисть для светящегося геля`, `Кисть для паразитического геля`, `Фазовый блок`, `Приливный шлюз`, `Факел тёплого света`, `Пробоотборник блоков`, `Контроллер сети геля`, `Портативный терминал геля`. 便携 in `goo_terminal` is explicitly retained as `Портативный`.
- **JDT goo stems in JDTE fluids.** Official Latin stems `Primogel`, `Blazebloom`, `VoidShimmer`, `Shadowpulse` are used unchanged with Russian `гель`: `Жидкий гель Primogel`, `Ведро жидкого геля Blazebloom`, etc. This follows the official JDT practice of keeping these names in Latin.
- **Invented mineral names — practical Cyrillic transcription.** These are provisional spellings, not official names. Stems: Rockmarrow -> `Рокмарроу` (`Гель Рокмарроу`, `Почва Рокмарроу`); Rockvein -> `Роквейн` -> adjective `роквейновый` (`роквейновое железо`); Embercalyx -> `Эмберкаликс`; Ashbloom -> `Эшблум` -> `эшблумский` (`эшблумское золото`); Starpendant -> `Старпендант`; Starprism -> `старпризм` (declined: `старпризма`); Dusktide -> `Дасктайд`; Tide-Etched -> `Тайд-Этчед` in the official alloy pattern `сплав Тайд-Этчед`; Flintvein -> `Флинтвейн` -> `флинтвейновый`; Starcrown -> `Старкраун` -> `старкрауновый`.
- **Scarlet Ember / Dusk Eclipse Ember — translated, not transcribed.** These two transparent descriptive ember names are rendered semantically: `Алый уголёк` and `Уголёк сумрачного затмения` (genitive `уголька`, with the fleeting vowel). Their derivatives follow the same meaning: `алое топливо`, `топливо сумрачного затмения`, `Неочищенное алое топливо`, `Неочищенное топливо сумрачного затмения`. This is a deliberate mixed convention (opaque mineral brands are transcribed; transparent ember descriptions are translated) and a review point.
- **Raw materials, clusters, ingots, blocks.** Modded raw forms follow official JDT `Сырой …` (not vanilla `Рудное железо`): `Сырое роквейновое железо`, `Сырое эшблумское золото`, `Сырой старпризм`, `Сырой сплав Тайд-Этчед`. Clusters follow official `Кластер …` with genitive: `Кластер сырого роквейнового железа`, `Кластер сырого эшблумского золота`, `Кластер сырого старпризма`, `Кластер сырого сплава Тайд-Этчед`, `Кластер сырого флинтвейнового угля`, `Кластер сырого старкраунового угля`, `Кластер сырого алого уголька`, `Кластер сырого уголька сумрачного затмения`. Ingots use `Слиток …` (`Слиток роквейнового железа`, `Слиток эшблумского золота`, `Слиток старпризма`, `Слиток сплава Тайд-Этчед`); blocks use `Блок …` (`Блок роквейнового железа`, `Блок эшблумского золота`, `Блок старпризма`, `Блок сплава Тайд-Этчед`, `Блок флинтвейнового угля`, `Блок старкраунового угля`, `Блок алого уголька`, `Блок уголька сумрачного затмения`). Soils use official `Почва Primogel` as the model: `Почва Рокмарроу`, `Почва Эмберкаликс`, `Почва Старпендант`, `Почва Дасктайд`.
- **Fuel family.** Coal forms are adjective + `уголь`: `Флинтвейновый уголь`, `Старкрауновый уголь`; fuels are `Флинтвейновое топливо`, `Алое топливо`, `Старкрауновое топливо`, `Топливо сумрачного затмения`. Unrefined forms follow official JDT `Неочищенное топливо …`; buckets follow official `Ведро [неочищенного] топлива …` / Russian adjective genitive: `Ведро неочищенного флинтвейнового топлива`, `Ведро алого топлива`, etc. Fluid sources are the same fuel name without `Ведро`.
- **Life family.** 生命 is rendered with the natural genitive `жизни` in `Гель жизни`, `Жидкость жизни`, `Яблоко жизни`, `Экстрактор жизни`, `Размножитель жизни`, `Бак синтеза жизни`, while 维生 uses the established compound `жизнеобеспечение`. `bio_mother_rock` -> `Биологическая материнская порода`, `mineral_mother_rock` -> `Минеральная материнская порода` (geological `материнская порода`). Boss names and spawn eggs reuse the official vanilla strings listed above.
- **Fumo dolls.** Treated as proper names with a provisional Cyrillic transcription: `Фумо Синъе`, `Фумо Юньювань`, `Фумо Майцилинь`. The reading of `云游玩` / `Yunyouwan` and the intended name origin of the three dolls are uncertain; these are top-priority native-speaker checks.

## 3. Official name not verified — human-review list

### Materials (1 entry)

- `justdynathings:eclipse_alloy_solar_panel` -> `Солнечная панель из сплава Eclipse` (no official Just Dyna Things Russian file; own rendering).
- The other 117 material entries are official strings verified from the local files listed in section 1 (42 JDT + 6 AE2 + 66 vanilla + 3 Mystical Agriculture).

### JDTE names (all 238 entries)

Every entry below is an unverified own rendering: no official JDTE Russian localization was available. The complete register is given so each of the 238 entries in `names.json` is explicitly on the review list.

#### Upgrade cards and upgrade storage (001–032)

- `capacity_upgrade` -> Улучшение: Ёмкость
- `ultimate_capacity_upgrade` -> Улучшение: Предельная ёмкость
- `overclock_upgrade` -> Улучшение: Разгон
- `ultimate_overclock_upgrade` -> Улучшение: Предельный разгон
- `underclock_upgrade` -> Улучшение: Понижение частоты
- `fluid_upgrade` -> Улучшение: Жидкость
- `fluid_storage_upgrade` -> Улучшение: Хранение жидкости
- `generator_upgrade` -> Улучшение: Генератор
- `range_upgrade` -> Улучшение: Радиус действия
- `filter_upgrade` -> Улучшение: Фильтр
- `creative_upgrade` -> Улучшение: Творческий режим
- `fortune_upgrade` -> Улучшение: Удача
- `precision_upgrade` -> Улучшение: Точность
- `ae_acceleration_upgrade` -> Улучшение: Ускорение AE
- `ae_crafting_read_upgrade` -> Улучшение: Считывание крафта AE
- `ae_output_upgrade` -> Улучшение: Вывод в AE
- `advanced_ae_output_upgrade` -> Улучшение: Продвинутый вывод в AE
- `ae_extraction_upgrade` -> Улучшение: Извлечение из AE
- `entity_acceleration_upgrade` -> Улучшение: Ускорение сущностей
- `essence_conversion_upgrade` -> Улучшение: Преобразование эссенций
- `seed_conversion_upgrade` -> Улучшение: Преобразование семян
- `looting_upgrade` -> Улучшение: Добыча
- `sharpness_upgrade` -> Улучшение: Острота
- `energy_brewing_upgrade` -> Улучшение: Варка на энергии
- `energy_overload_upgrade` -> Улучшение: Энергетическая перегрузка
- `upgrade_storage` -> Хранилище улучшений
- `advanced_upgrade_storage` -> Продвинутое хранилище улучшений
- `thunderstorm_upgrade` -> Улучшение: Гроза
- `mixing_upgrade` -> Улучшение: Параллельное смешивание
- `ultimate_mixing_parallel_upgrade` -> Улучшение: Предельное параллельное смешивание
- `advanced_essence_conversion_upgrade` -> Улучшение: Продвинутое преобразование эссенций
- `ultimate_essence_conversion_upgrade` -> Улучшение: Предельное преобразование эссенций

#### Time, solar, biological, fluid, processing, and mineral machines (033–072)

- `basic_time_accelerator` -> Базовый ускоритель времени
- `advanced_time_accelerator` -> Продвинутый ускоритель времени
- `extended_time_accelerator` -> Расширенный продвинутый ускоритель времени
- `advanced_entity_accelerator` -> Продвинутый ускоритель сущностей
- `extended_entity_accelerator` -> Расширенный ускоритель сущностей
- `time_freezer` -> Фиксатор времени
- `extended_time_freezer` -> Расширенный фиксатор времени
- `concentrated_solar_panel` -> Солнечная панель концентрации
- `singularity_solar_panel` -> Солнечная панель сингулярности
- `stellar_fusion_solar_panel` -> Солнечная панель звёздного синтеза
- `dimensional_collapse_solar_panel` -> Солнечная панель коллапса измерений
- `creative_solar_panel` -> Творческая солнечная панель
- `advanced_bio_crusher` -> Продвинутый биодробитель
- `extended_bio_crusher` -> Расширенный биодробитель
- `advanced_bio_extractor` -> Продвинутый биоэкстрактор
- `extended_bio_extractor` -> Расширенный биоэкстрактор
- `advanced_gel_generator` -> Продвинутый генератор геля
- `extended_gel_generator` -> Расширенный генератор геля
- `basic_glue_activator` -> Базовый активатор клея
- `advanced_glue_activator` -> Продвинутый активатор клея
- `extended_glue_activator` -> Расширенный активатор клея
- `basic_fluid_stabilizer` -> Базовый стабилизатор жидкости
- `advanced_fluid_stabilizer` -> Продвинутый стабилизатор жидкости
- `extended_fluid_stabilizer` -> Расширенный стабилизатор жидкости
- `advanced_fluid_mixer` -> Продвинутый смеситель жидкостей
- `extended_fluid_mixer` -> Расширенный смеситель жидкостей
- `advanced_infusion_machine` -> Продвинутая инфузионная машина
- `extended_infusion_machine` -> Расширенная инфузионная машина
- `advanced_potion_brewer` -> Продвинутая зельеварка
- `loot_fabricator` -> Фабрикатор добычи
- `advanced_life_extractor` -> Продвинутый экстрактор жизни
- `extended_life_extractor` -> Расширенный экстрактор жизни
- `life_breeder` -> Размножитель жизни
- `life_synthesis_vat` -> Бак синтеза жизни
- `greenhouse` -> Теплица
- `large_greenhouse` -> Большая теплица
- `mineral_extractor` -> Экстрактор минералов
- `large_mineral_extractor` -> Большой экстрактор минералов
- `bio_factory` -> Биофабрика
- `crystal_incubator` -> Инкубатор кристаллов

#### Extended JDT-base machines (073–084)

- `charged_lightning_rod` -> Заряженный громоотвод
- `extended_clicker` -> Расширенный продвинутый кликер
- `extended_generator` -> Расширенный угольный генератор
- `extended_experience_holder` -> Расширенный хранитель опыта
- `extended_fluid_generator` -> Расширенный генератор топлива
- `extended_block_breaker` -> Расширенный продвинутый разрушитель блоков
- `extended_block_placer` -> Расширенный продвинутый установщик блоков
- `extended_block_swapper` -> Расширенный продвинутый обменник блоков
- `extended_dropper` -> Расширенный продвинутый дроппер
- `extended_sensor` -> Расширенный продвинутый сенсор
- `extended_fluid_collector` -> Расширенный продвинутый сборщик жидкости
- `extended_fluid_placer` -> Расширенный продвинутый установщик жидкости

#### Extended Upgrade, logistics, energy, packing, and utility devices (085–105)

- `extended_upgrade` -> Расширенное улучшение
- `basic_item_sender` -> Базовый отправитель предметов
- `advanced_item_sender` -> Продвинутый отправитель предметов
- `extended_item_sender` -> Расширенный отправитель предметов
- `basic_item_receiver` -> Базовый приёмник предметов
- `advanced_item_receiver` -> Продвинутый приёмник предметов
- `extended_item_receiver` -> Расширенный приёмник предметов
- `basic_fluid_sender` -> Базовый отправитель жидкости
- `advanced_fluid_sender` -> Продвинутый отправитель жидкости
- `extended_fluid_sender` -> Расширенный отправитель жидкости
- `basic_fluid_receiver` -> Базовый приёмник жидкости
- `advanced_fluid_receiver` -> Продвинутый приёмник жидкости
- `extended_fluid_receiver` -> Расширенный приёмник жидкости
- `advanced_item_collector` -> Продвинутый сборщик предметов
- `advanced_energy_transmitter` -> Продвинутый передатчик энергии
- `factory_packer` -> Упаковщик фабрик
- `entity_suppressor` -> Подавитель сущностей
- `range_blocker` -> Блокиратор радиуса действия
- `creative_energy_cell` -> Творческая энергоячейка
- `eclipsealloy_wrench` -> Ключ из сплава Eclipse
- `advanced_machine_settings_copier` -> Продвинутый копировщик настроек машин

#### Tools, portable items, consumables, boss items, and collectibles (106–128)

- `ultimate_time_wand` -> Предельный временной жезл
- `time_multitool` -> Временной мультитул
- `ultimate_portal_gun` -> Предельная портал-пушка
- `big_fluid_tank` -> Большой резервуар для жидкости
- `large_fuel_canister` -> Большая канистра для топлива
- `large_pocket_generator` -> Большой карманный генератор
- `large_potion_canister` -> Большая канистра для зелий
- `mineral_survey` -> Минеральный отчёт
- `crafting_pattern` -> Шаблон крафта
- `time_fluid_catalyst` -> Катализатор временной жидкости
- `life_apple` -> Яблоко жизни
- `life_fluid_bucket` -> Ведро жидкости жизни
- `wither_essence` -> Эссенция визера
- `ender_dragon_essence` -> Эссенция Эндер-дракона
- `elder_guardian_essence` -> Эссенция Древнего стража
- `wither_spawn_egg` -> Яйцо призыва визера
- `ender_dragon_spawn_egg` -> Яйцо призыва Эндер-дракона
- `repair_talisman` -> Талисман починки
- `factory_package` -> Упакованная фабрика
- `xingye_fumo` -> Фумо Синъе
- `cainiaoyo_fumo` -> Фумо Юньювань
- `maiqilin_fumo` -> Фумо Майцилинь
- `engineering_journal` -> Записки гелевого инженера

#### Mineral goo, soil, raw, refined, block, and solid-fuel families (129–174)

- `rockmarrow_goo` -> Гель Рокмарроу
- `embercalyx_goo` -> Гель Эмберкаликс
- `starpendant_goo` -> Гель Старпендант
- `dusktide_goo` -> Гель Дасктайд
- `mineral_mother_rock` -> Минеральная материнская порода
- `raw_rockvein_iron_cluster` -> Кластер сырого роквейнового железа
- `raw_rockvein_iron` -> Сырое роквейновое железо
- `rockvein_iron_ingot` -> Слиток роквейнового железа
- `rockvein_iron_block` -> Блок роквейнового железа
- `raw_ashbloom_gold_cluster` -> Кластер сырого эшблумского золота
- `raw_ashbloom_gold` -> Сырое эшблумское золото
- `ashbloom_gold_ingot` -> Слиток эшблумского золота
- `ashbloom_gold_block` -> Блок эшблумского золота
- `raw_starprism_cluster` -> Кластер сырого старпризма
- `raw_starprism` -> Сырой старпризм
- `starprism_ingot` -> Слиток старпризма
- `starprism_block` -> Блок старпризма
- `raw_tide_etched_alloy_cluster` -> Кластер сырого сплава Тайд-Этчед
- `raw_tide_etched_alloy` -> Сырой сплав Тайд-Этчед
- `tide_etched_alloy_ingot` -> Слиток сплава Тайд-Этчед
- `tide_etched_alloy_block` -> Блок сплава Тайд-Этчед
- `rockmarrow_soil` -> Почва Рокмарроу
- `embercalyx_soil` -> Почва Эмберкаликс
- `starpendant_soil` -> Почва Старпендант
- `dusktide_soil` -> Почва Дасктайд
- `flintvein_coal` -> Флинтвейновый уголь
- `raw_flintvein_coal_cluster` -> Кластер сырого флинтвейнового угля
- `flintvein_coal_block` -> Блок флинтвейнового угля
- `scarlet_ember` -> Алый уголёк
- `raw_scarlet_ember_cluster` -> Кластер сырого алого уголька
- `scarlet_ember_block` -> Блок алого уголька
- `starcrown_coal` -> Старкрауновый уголь
- `raw_starcrown_coal_cluster` -> Кластер сырого старкраунового угля
- `starcrown_coal_block` -> Блок старкраунового угля
- `dusk_eclipse_ember` -> Уголёк сумрачного затмения
- `raw_dusk_eclipse_ember_cluster` -> Кластер сырого уголька сумрачного затмения
- `dusk_eclipse_ember_block` -> Блок уголька сумрачного затмения
- `dusk_eclipse_fuel_bucket` -> Ведро топлива сумрачного затмения
- `flintvein_fuel_bucket` -> Ведро флинтвейнового топлива
- `scarlet_fuel_bucket` -> Ведро алого топлива
- `starcrown_fuel_bucket` -> Ведро старкраунового топлива
- `unrefined_dusk_eclipse_fuel_bucket` -> Ведро неочищенного топлива сумрачного затмения
- `unrefined_flintvein_fuel_bucket` -> Ведро неочищенного флинтвейнового топлива
- `unrefined_scarlet_fuel_bucket` -> Ведро неочищенного алого топлива
- `unrefined_starcrown_fuel_bucket` -> Ведро неочищенного старкраунового топлива
- `bio_mother_rock` -> Биологическая материнская порода

#### Life, pattern, morph, terrain, glow, and parasitic goo families (175–203)

- `life_goo` -> Гель жизни
- `block_sampler` -> Пробоотборник блоков
- `pattern_goo` -> Узорный гель
- `pattern_restore_goo` -> Узорный восстанавливающий гель
- `sampled_stairs` -> Узорные ступени
- `morph_goo` -> Гель формы
- `phase_block` -> Фазовый блок
- `tide_gate` -> Приливный шлюз
- `terrain_goo` -> Гель рельефа
- `glow_goo` -> Светящийся гель
- `glow_goo_brush` -> Кисть для светящегося геля
- `warm_light_torch` -> Факел тёплого света
- `blazebloom_goo_fluid_bucket` -> Ведро жидкого геля Blazebloom
- `dusktide_goo_fluid_bucket` -> Ведро жидкого геля Дасктайд
- `embercalyx_goo_fluid_bucket` -> Ведро жидкого геля Эмберкаликс
- `glow_goo_fluid_bucket` -> Ведро жидкого светящегося геля
- `life_goo_fluid_bucket` -> Ведро жидкого геля жизни
- `morph_goo_fluid_bucket` -> Ведро жидкого геля формы
- `parasitic_goo_fluid_bucket` -> Ведро жидкого паразитического геля
- `pattern_goo_fluid_bucket` -> Ведро жидкого узорного геля
- `pattern_restore_goo_fluid_bucket` -> Ведро жидкого узорного восстанавливающего геля
- `primogel_goo_fluid_bucket` -> Ведро жидкого геля Primogel
- `rockmarrow_goo_fluid_bucket` -> Ведро жидкого геля Рокмарроу
- `shadowpulse_goo_fluid_bucket` -> Ведро жидкого геля Shadowpulse
- `starpendant_goo_fluid_bucket` -> Ведро жидкого геля Старпендант
- `terrain_goo_fluid_bucket` -> Ведро жидкого геля рельефа
- `voidshimmer_goo_fluid_bucket` -> Ведро жидкого геля VoidShimmer
- `parasitic_goo` -> Паразитический гель
- `goo_brush` -> Кисть для паразитического геля

#### Goo network and clone systems (204–214)

- `goo_controller` -> Контроллер сети геля
- `goo_terminal` -> Портативный терминал геля
- `player_clone_module` -> Модуль клона
- `clone_chamber` -> Камера клонирования
- `consciousness_core` -> Ядро сознания
- `advanced_consciousness_core` -> Продвинутое ядро сознания
- `clone_life_support` -> Станция жизнеобеспечения клона
- `memory_chip` -> Микросхема памяти
- `life_support_module` -> Модуль жизнеобеспечения клона
- `harvest_module` -> Модуль сбора урожая клона
- `recovery_module` -> Модуль подбора предметов клона

#### Goo and life fluid sources (215–230)

- `life_fluid_source` -> Жидкость жизни
- `rockmarrow_goo_fluid_source` -> Жидкий гель Рокмарроу
- `embercalyx_goo_fluid_source` -> Жидкий гель Эмберкаликс
- `starpendant_goo_fluid_source` -> Жидкий гель Старпендант
- `dusktide_goo_fluid_source` -> Жидкий гель Дасктайд
- `primogel_goo_fluid_source` -> Жидкий гель Primogel
- `blazebloom_goo_fluid_source` -> Жидкий гель Blazebloom
- `voidshimmer_goo_fluid_source` -> Жидкий гель VoidShimmer
- `shadowpulse_goo_fluid_source` -> Жидкий гель Shadowpulse
- `life_goo_fluid_source` -> Жидкий гель жизни
- `parasitic_goo_fluid_source` -> Жидкий паразитический гель
- `terrain_goo_fluid_source` -> Жидкий гель рельефа
- `pattern_goo_fluid_source` -> Жидкий узорный гель
- `pattern_restore_goo_fluid_source` -> Жидкий узорный восстанавливающий гель
- `glow_goo_fluid_source` -> Жидкий светящийся гель
- `morph_goo_fluid_source` -> Жидкий гель формы

#### Fuel fluid sources (231–238)

- `unrefined_flintvein_fuel_source` -> Неочищенное флинтвейновое топливо
- `flintvein_fuel_source` -> Флинтвейновое топливо
- `unrefined_scarlet_fuel_source` -> Неочищенное алое топливо
- `scarlet_fuel_source` -> Алое топливо
- `unrefined_starcrown_fuel_source` -> Неочищенное старкрауновое топливо
- `starcrown_fuel_source` -> Старкрауновое топливо
- `unrefined_dusk_eclipse_fuel_source` -> Неочищенное топливо сумрачного затмения
- `dusk_eclipse_fuel_source` -> Топливо сумрачного затмения

### Highest-risk items for native-speaker / terminology review

- **Fumo proper names:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` (provisional Cyrillic readings).
- **Invented mineral stems and spellings:** `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `rockvein_*`, `ashbloom_*`, `starprism_*`, `tide_etched_alloy_*`, `flintvein_*`, `starcrown_*`, and the Scarlet/Dusk Eclipse Ember family. Check in particular `Рокмарроу`, `Эмберкаликс`, `Старпендант`, `Дасктайд`, `Тайд-Этчед`, `роквейновый`, `эшблумский`, `старкрауновый`, and the translated `Алый уголёк` / `Уголёк сумрачного затмения`.
- **Stacked tiers:** the nine `Расширенный продвинутый …` names (deliberately preserving both 扩展 and 高级) may be judged too heavy; a shorter house style would use only `Расширенный …`.
- **New machine/device coinages:** `биодробитель`, `биоэкстрактор`, `инфузионная машина`, `зельеварка`, `фабрикатор добычи`, `размножитель жизни`, `бак синтеза жизни`, `фиксатор времени`, `блокиратор радиуса действия`, `подавитель сущностей`, `пробоотборник блоков`, `творческая энергоячейка`, `контроллер сети геля`, `приливный шлюз`, `узорный гель` family.
- **Transcreations / functional interpretations:** `Минеральный отчёт`, `Упакованная фабрика`, `Записки гелевого инженера`, `Модуль подбора предметов клона`, `Временной мультитул`. The name `recovery_module` is especially worth checking against the intended in-game wording.
- **Upgrade card wording:** review `Улучшение: Жидкость`, `Улучшение: Генератор`, `Улучшение: Гроза`, `Улучшение: Творческий режим`, `Улучшение: Варка на энергии`, and `Улучшение: Предельное параллельное смешивание`. Check whether the official colon pattern should apply to all cards and whether `Расширенное улучшение` is the desired non-colon exception.
- **Just Dyna Things:** `justdynathings:eclipse_alloy_solar_panel` -> `Солнечная панель из сплава Eclipse` is the only material without official verification.
- **Brief vs. official vanilla strings:** if reviewers expect `Жемчуг Края` / `Доменная печь` from the brief instead of extracted official `Эндер-жемчуг` / `Плавильная печь`, that is a policy decision. The delivered file follows the official Java Edition language data.

---

## ru-ui

# ru — ui: human review items

Self-check: `node tools/i18n/checks.mjs ru ui` → PASS (0 errors, 0 warnings).

## Count fragments (number is prepended by the template)
- 个物品 → «предметов», 种流体 → «жидкостей», 项 → «записей», 档 → «уровней», 步 → «шагов», 个相关条目 → «связанных записей», «找到 {n} 项» → «Найдено {n} записей», «{n} 项» → «{n} записей».
- These are genitive plural forms. They are correct for 5+ but wrong for 1 and 2–4 («3 записей»). Russian needs pluralization logic in `tools/lib/locales.mjs` or a neutral abbreviation («шт.») if small counts can occur.

## Split fragments
- `查看` + page title + `使用说明` (pages.mjs overview link) is rendered «Перейти к руководству «{title}»»: `查看` = «Перейти к руководству «», `使用说明` = «»». Nested guillemets are possible — if the visual result is poor, replace with «Открыть раздел «{title}»».
- `中文文档` and `扩展模组文档` are title suffixes: rendered «— документация» and «— документация дополнения» so that «JDT Extras — документация» / «Just Dire Things — документация дополнения» stay grammatical.

## Style
- Categories follow the Chinese source (e.g. 时间机器 → «Машины времени»; the English reference liberally says "Time & Power"). 升级卡 → «Улучшения» (plural, nav-level).
- 神秘农业, KubeJS, ID, ME, AE2, JEI kept as-is; «404» untouched (not a translatable key value).
- `装饰玩偶` carries the option key `showFumoDolls` verbatim.

---

## zh-TW-config-01

# zh-TW — config-01 review notes

Output: `.i18n/out/zh-TW/config-01.json` (11 sections, 96 options, 165 leaf fields). Self-check: `node tools/i18n/checks.mjs zh-TW config-01` → `PASS config-01` (0 errors, 0 warnings).

## Items for human review

- **AE 返回升級／回流 (`common/aeOutput`)** — The source calls this upgrade 「AE 返回升级」 and the glossary entry `ae_output_upgrade` is 「AE 輸出升級」. The source wording was kept: title 「AE 返回升級設定」, `returnInterval` 「返回間隔（刻）」, desc uses 「AE 返回升級」. Confirm whether the config reference should instead use the glossary item name 「AE 輸出升級」.
- **維生流體 (`server/clones.lifePerSecond`)** — The source label is 「维生流体消耗（mB/秒）」. It was rendered with the glossary fluid name as 「生命流體消耗（mB/秒）」 because the clone documentation says the upkeep fluid is 生命流體 and the English reference says Life Fluid. The energy label stays descriptive: 「維生能耗（FE/秒）」. Confirm that the fluid should be named 生命流體 rather than literally 維生流體.
- **幸運流體／經驗流體 (`common/mineralExtractor`)** — Neither fluid is in the glossary. 「时运流体」 follows the official enchantment term 幸運 (cf. 幸運升級) as 「幸運流體」; 「经验/时间流体容量」 is 「經驗/時間流體容量」. Confirm the in-game fluid names.
- **資源蜜蜂 (`common/bioFactory.processFluidPerCycle`)** — Rendered from the Chinese source as 「資源蜜蜂」 rather than keeping the English mod name Productive Bees. Confirm the preferred proper noun.
- **In-source English comments** — `ultimateTimeWandBaseCostMultiplier.desc` ("Ultimate Time Wand base multiplier cost multiplier") is rendered interpretively as 「頂級時間手杖的基礎時間流體消耗倍率」, with the energy counterpart as 「頂級時間手杖的 FE 基礎消耗倍率」. The `lifeBreeder` comments use 「生物刻」「生物年齡」「繁殖冷卻時間」「生物時間」 for biological tick/age/cooldown/time; a native check of these phrases is welcome.

## Conventions applied

- Time words follow Taiwan usage: 刻 for tick, 毫秒 for ms, 秒 for seconds; 「此刻」 was avoided so it cannot be read as "right now".
- Source word numerals (每次、每個、一個、一次、每張、每輪、兩次) stay words; only source digits appear. Trailing punctuation mirrors the source.
- Glossary names used verbatim include 過濾升級、範圍升級、初級/高級/擴展高級時間加速器、頂級時間手杖、超頻升級、創造升級、AE 加速升級、戰利品製造機、掠奪升級、礦物提取機、高級煉藥機、能量釀造升級、生物工廠、生命繁育器、凝膠產生器、多功能時間工具、ME 樣板供應器、烈焰粉 and the 複製體 clone family. 資料包 is used for data packs and 網路封包 for network packets.

---

## zh-TW-config-03

# zh-TW — config-03 review notes

Output: `.i18n/out/zh-TW/config-03.json` — 11 sections, 91 options, 156 translated strings (11 titles, 91 option names, 52 descriptions, 2 tooltips). Self-check: `node tools/i18n/checks.mjs zh-TW config-03` → `PASS config-03` (0 errors, 0 warnings). File verified as UTF-8 without BOM, 2-space indentation, trailing newline.

## Conventions applied

- Taiwan vocabulary: 模組、伺服器、設定、預設、儲存、網路、介面、資訊、相容、唯讀、快取、重新整理、批次、生怪蛋、主選單、內建伺服器、遠端、閒置.
- Glossary names kept exactly where referenced: 時間定格器／擴展時間定格器、生命流體、修復護符、超頻升級、創造升級、高級物品拾取器、範圍屏蔽器、水晶培育機、溫室／大型溫室、時間手杖. Generic titles and descriptions use the source's generic wording where no registered name is mentioned.
- Plain time-word `tick`/`Tick` in this unit is rendered as 刻 (每刻、每個工作刻、伺服器刻), matching the sibling zh-TW config-01 output. The source's own 刻 stays 刻. The code identifier `randomTick` is unchanged. `FE`, `mB`, `%`, `x` multipliers and all digits are preserved; no digits were introduced for word numerals.
- In-source English comments were translated from the English sentence in full. `催生` is kept for Crystal Incubator growth (matching the sibling zh-TW pages-08 wording); `Mystical Agriculture` is rendered 神秘農業, while `Mekanism`, `MekaSuit` and `Just Dyna Things` stay in Latin script as in the source.

## Items for human review

1. **Item sender naming in `common/senderReceiver`** — The source descriptions say 物品发送器／高级物品发送器／扩展物品发送器, but the authoritative glossary and names output fix these items as 高級物品放置器／擴展物品放置器 (the zh source names themselves use 放置器; flagged in `zh-TW-terms.md`). I used 物品放置器 in item-sender descriptions to stay consistent with the registered names. The section title and shared sender/receiver descriptions keep generic 發送器/接收器. Confirm this is the intended reading.
2. **AE2 Growth Accelerator (`common/crystalIncubator.regularGrowthAcceleratorsAt8x`)** — Rendered as `AE2 晶體催生器`. This block is not in `.i18n/official/zh-TW.json`; the wording follows the zh source and the sibling zh-TW pages-08 translation. Confirm against the official AE2 zh-TW block name if stricter official alignment is required.
3. **English-only greenhouse comments** — `dynamicHarvestCallsPerTick.desc` "Maximum exact dynamic harvest-provider calls shared by one Greenhouse per real server tick" is rendered 「每個真實伺服器刻，由單座溫室共用的精確動態收穫提供器呼叫次數上限」. The scope of "exact" and how the call budget is shared may deserve code-side confirmation. `maxPendingWork.desc` "Maximum stored work debt per greenhouse planting slot" is rendered 「每個溫室種植槽位可儲存的最大待結算工作量」; "work debt" is expressed as pending-settlement work to match the option label 待結算工作量. Confirm whether a more literal 工作負債 is preferred.
4. **Mystical Agriculture naming** — The option names/descriptions use 神秘農業 (Traditional Chinese) rather than the Latin mod name. The sibling zh-TW pages use both forms; confirm if Latin-only is preferred for proper-noun consistency.

---

## zh-TW-pages-01

# zh-TW pages-01 — 術語與人工複核事項

範圍：`.i18n/out/zh-TW/pages-01.json`（12 頁）。自檢 `node tools/i18n/checks.mjs zh-TW pages-01`：PASS（0 errors / 0 warnings）。

## 術語表以外的選詞

- **生物粉碎機**：glossary 只有 `advanced_bio_crusher` 高級生物粉碎機／`extended_bio_crusher` 擴展生物粉碎機；正文泛稱沿用「生物粉碎機」，未寫成高級或擴展版。
- **精准采集 → 絲綢之觸**：`goo/catalyzed-coal` 的「精准采集可保留矿簇」與 `pages-07` 同段落譯法一致，採臺灣原版附魔名「絲綢之觸」；升級物品名仍為「精準升級」。
- **linking 輸入槽**：`upgrades/ae-crafting-read-upgrade` 保留 AE2 介面原文 `linking`，僅譯「輸入槽」；glossary 未收錄此槽位名。
- **能力檢視**：`time/solar-panels` 的「`Integer.MAX_VALUE` FE 能力视图」譯為「FE 能力檢視」，為 NeoForge capability 的意譯，請確認是否改用「能力檢視表」或保留 capability 英文。
- **餵醒凝膠**：`goo/catalyzed-coal` 原文「喂醒凝胶，在相邻面放入对应煤炭块」語序不順，譯為「先把凝膠餵醒，再在相鄰面放入對應煤炭塊」，語意未增減。
- **蝕空燼質塊**：`goo/catalyzed-coal` 列表中的「蚀空烬质块」無 glossary 條目（對應 Eclipse Ember），依 `justdirethings:eclipsealloy` 系列的「蝕空」詞根譯為「蝕空燼質塊」。

## 其他

- `machines/potion-brewer` 的三條公式程式碼片段已依指示翻譯中文詞，保留反引號、`× ÷ =`、`experienceFluidPerPoint` 以外的數字；`1 tick`、`4`、`PotionBrewing` 等技術片段逐字保留。
- `logistics/item-collector` 的 `jdte.advancedItemCollector`、`meDirectTransferEnabled`、`ME_STORAGE` 等鍵名與識別碼未更動。

---

## zh-TW-pages-04

# zh-TW review notes — pages-04

Scope: `.i18n/out/zh-TW/pages-04.json` (13 pages). Glossary and official names were applied wherever supplied. Self-check `node tools/i18n/checks.mjs zh-TW pages-04`: PASS, 0 errors, 0 warnings.

## Terminology choices for maintainer review

- **Vanilla Minecraft terms localized to Taiwan usage**: 精准采集 → 絲綢之觸 (in upgrades/precision-upgrade prose; the upgrade name itself stays 精準升級), 护甲/护甲韧性 → 盔甲/盔甲韌性 (items/life-apple), 群系 → 生態域 (items/mineral-survey), 回响碎片 → 回音碎片 (kubejs). These are not fixed by the supplied glossary; they follow Taiwan Minecraft terminology.
- **蚀空合金模板 → 「模板：蝕空合金」** (upgrades/ultimate-essence-conversion-upgrade): the source reverses the word order of `justdirethings:template_eclipsealloy`, whose official zh-TW name in the lookup is 模板：蝕空合金. Quotation marks were added only to keep the colon-containing name readable in the list.
- **Generic 桶 is not rendered as 鐵桶**: in time/time-freezer (管線或桶子), machines/fluid-stabilizer (流體桶) and goo/network (木桶, 第一個桶) the source uses 桶 generically for buckets/barrels, not as a mention of `minecraft:bucket`; forcing the official item name 鐵桶 would change the meaning.
- **Upgrade shorthand**: prose occurrences of 超频/顶级超频/降频 without 升级 (time/time-accelerator, time/time-freezer, machines/fluid-stabilizer, logistics/item-sender, upgrades) are rendered 超頻/頂級超頻/降頻. Full names such as 降频升级, 时运升级, 掠夺升级 and 创造升级 use the glossary forms 降頻升級, 幸運升級, 掠奪升級, 創造升級.
- **样板供应器 → ME 樣板供應器**: the official name includes the ME prefix, so it was used in time/time-accelerator's AE2 Grid paragraph.
- **Unlisted lore/UI terms** (not in the glossary; chosen from the Chinese source and consistent within this unit): 凝胶工程遗城/遗城 → 凝膠工程遺城/遺城, 折相门 → 折相門, 荧光涂层 → 螢光塗層, 便携终端 → 攜帶式終端機 (full item name 攜帶式凝膠終端機 per glossary), 高速锯木工厂 → 高速鋸木工廠, 汇流节点 → 匯流節點, 高电平/低电平 → 高電位/低電位, 普通温室 → 普通溫室.

---

## zh-TW-pages-05

# zh-TW pages-05 — terminology review notes

Unit: `.i18n/out/zh-TW/pages-05.json` (13 pages). Self-check: `node tools/i18n/checks.mjs zh-TW pages-05` → PASS, 0 errors, 0 warnings.

## Choices outside the glossary (for human review)

- **Fortune role fluid**: `时运流体` / `时运角色流体` → `幸運流體` / `幸運角色流體`, following the project's Taiwan term for Fortune (幸運); this is a fluid role, not the 幸運升級 item.
- **Experience / Time / Portal Fluid**: `經驗流體`, `時間流體`, `傳送流體`; these three fluids have no separate glossary row. Existing glossary stems (生命流體, 時間流體催化劑, 頂級傳送槍) are followed.
- **Paged radial menu**: `分页径向菜单` → `分頁式環狀選單`.
- **JDT solid fuel generator**: `JDT 固体燃料发电机` → `JDT 固體燃料發電機` (generic family reference, no glossary row).
- **Item vs. fluid senders**: in `extended/extended-upgrade`, the source phrase `物品与流体发送器、接收器` is rendered `物品的放置器與接收器、流體的發送器與接收器`, so item senders follow the glossary's deliberate `物品放置器` naming while fluid siblings keep `發送器`.
- **JDT material blocks**: `核源鐵塊`, `烈焰金塊`, `蒼穹晶塊`, `蝕空合金塊` are regular block forms built from the glossary ingot stems; these four block names are not separate glossary rows.
- **Vanilla items outside the project glossary**: `鮮奶桶`, `地獄疙瘩`, `地獄之星`, `凋零骷髏頭顱`, `歌萊果`, `伏聆方塊`, `伏聆觸媒`, `遠古遺骸`, `深板岩鐵礦石`, `地獄金礦石`, `地獄石英礦石` follow standard Taiwan Minecraft usage. Confirm against the mod's bundled zh_tw language file if one becomes available.

---

## zh-TW-pages-06

# zh-TW pages-06 — 術語與人工複核事項

範圍：`.i18n/out/zh-TW/pages-06.json`（13 頁）。自檢 `node tools/i18n/checks.mjs zh-TW pages-06`：PASS（0 errors / 0 warnings）。

## 需要確認的選詞

- **生怪蛋空格**：`machines/infusion-machine` 配方表依 glossary 官方寫法保留空格——「凋零怪 生怪蛋」「終界龍 生怪蛋」；「遠古深海守衛 生怪蛋」無 glossary 條目，沿用 `pages-08` 的同樣空格格式。自訂物品「生命流體蜜蜂生怪蛋」不加空格。
- **排程 tick**：`logistics/factory-packer` 的「计划 Tick」譯為「排程 tick」（scheduled ticks），請確認是否偏好「預定 tick」或「計劃刻」。
- **地獄疙瘩**：`goo/pattern-goo` 的「下界疣」採臺灣原版譯名「地獄疙瘩」，與 `pages-07` 一致。
- **凋零頭顱**：`logistics/range-blocker` 的「凋零之首」（Wither Skull）採臺灣原版「凋零頭顱」。
- **儲物箱**：`goo/pattern-goo` 泛稱的「箱子」譯為原版方塊名「儲物箱」；若指一般容器可改回「箱子」。
- **流體儲存升級**：`upgrades/fluid-storage-upgrade` 標題原文為「存储流体升级」，依 glossary `fluid_storage_upgrade` 統一為「流體儲存升級」。
- **低電位／高電位**：`machines/fluid-mixer` 的「低电平/高电平」依 `pages-04` 慣例譯為「低電位／高電位」。

## glossary 未收錄的名稱

- **磁力吸引單元**（Mekanism Magnetic Attraction Unit）、**物流網路**（Logistics Networks）：未列入 glossary 或 official 表，為暫定譯名，請核對模組官方 zh-TW 字串。
- **灌注機**：頁面標題用泛稱「灌注機」，變體表使用 glossary 的「高級灌注機」「擴展灌注機」。
- **資源蜜蜂**、**生命蜜脾**、**不可自繁殖**：沿用 `pages-07` 與來源語意，非 glossary 條目。

## 格式

- 表格欄寬與分隔線（含 `|---|-----------|-----------|----------|----------|` 這類不對齊分隔線）皆與來源逐字對應；`—` 破折號、`(5 秒)` 半形括號依來源保留。

---

## zh-TW-pages-07

# zh-TW pages-07 — terminology review notes

Unit: `.i18n/out/zh-TW/pages-07.json` (12 pages). Self-check: `node tools/i18n/checks.mjs zh-TW pages-07` → PASS (0 errors, 0 warnings).

## Choices outside the glossary (for human review)

- `遗城隐藏箱` → 遺城隱藏箱；`JDT 传送流体` → JDT 傳送流體；`多态流体` → 多態流體；`资源蜜蜂` → 資源蜜蜂；`生命蜜脾` → 生命蜜脾；`劳工模块` → 勞工模組。No separate glossary rows; chosen to match peer units.
- Vanilla terms outside the glossary: 幽匿块／幽匿催发体 → 伏聆方塊／伏聆觸媒；精准采集 → 絲綢之觸；群系 → 生態域；下界疣 → 地獄疙瘩；刷怪蛋 → 生怪蛋；熔炉 → 熔爐。
- Clone short forms are expanded to full glossary names: 培育舱 → 複製體培育艙；维生站 → 複製體維生站；普通／高级核心 → 普通／高級意識核心；采集／回收／维生模块 → 複製體採集／回收／維生模組；纹铸／地貌流体桶 → 紋鑄／地貌凝膠流體桶。

## Source issue

- `config` section: the body says `再按下表中的实际键名查找`, but no table exists in this unit's section. Translated literally as `再按下表中的實際鍵名查詢`; verify the source or missing table before publishing.

---

## zh-TW-pages-08

# zh-TW pages-08 人工複核事項

- `machines/crystal-incubator` 的「培育礦物母岩」：來源連結文字為「矿化凝胶」，譯為「礦化凝膠」；連結指向 `/goo/rockmarrow-goo.html`，而術語表 `rockmarrow_goo` 的目標名稱為「岩髓凝膠」。請確認應保留「礦化凝膠」，或統一為「岩髓凝膠」。
- `machines/crystal-incubator` 的「运行参数」：「AE2 晶体催生器」譯為「AE2 晶體催生器」，未列入 glossary／official 表，請核對 AE2 官方 zh-TW 名稱。
- `items/crafting-pattern` 的「合成和输出」：原文「其他精华仍使用原有的唯一纯精华配方转化规则」語意較含混，譯為「其他精華仍沿用原有的唯一純精華配方轉化規則」。請確認是否意指「只轉化唯一對應的純精華配方」。
- `items/boss-essences` 的「合成用途」：術語表未收錄遠古深海守衛生怪蛋；譯文依其他生怪蛋條目的格式寫作「遠古深海守衛 生怪蛋」，請確認是否需補入術語表及空格格式。
- 其他取捨：`machines/large-greenhouse` 的 Mystical Agriculture 保留官方英文模組名；泛稱「桶」依 glossary `minecraft:bucket` 譯為「鐵桶」，而「燃液桶」等複合名稱維持術語表寫法。

---

## zh-TW-terms

# Traditional Chinese (Taiwan) (zh-TW) terminology notes — JDT Extras documentation

Scope: `.i18n/out/zh-TW/names.json` (238 JDTE item names) and `.i18n/out/zh-TW/materials.json` (118 external material names). The Simplified Chinese units were the semantic source of truth; English names were used only to disambiguate. No checker or test was modified.

## 1. Official zh-TW names used and verified

### Minecraft: Java Edition (66 `minecraft:*` materials)

- Source consulted: vanilla `assets/minecraft/lang/zh_tw.json` in the `misode/mcmeta` `1.21.4-assets` mirror. All 66 `minecraft:*` values were copied verbatim from that language data; none is a dictionary rendering of the Simplified source.
- Non-literal official strings include: `amethyst_cluster` 紫水晶晶簇, `blaze_rod` 烈焰桿, `bucket` 鐵桶, `cauldron` 鍋釜, `chest` 儲物箱, `compass` 羅盤, `ender_eye` 終界之眼, `ender_pearl` 終界珍珠, `experience_bottle` 經驗瓶, `glass_pane` 玻璃片, `glow_ink_sac` 螢光墨囊, `glowstone_dust` 螢石粉, `golden_carrot` 金胡蘿蔔, `hay_block` 乾草捆, `iron_bars` 鐵柵欄, `iron_hoe` 鐵鋤, `lever` 控制桿, `moss_block` 苔蘚方塊, `polished_andesite` 拋光安山岩, `prismarine_crystals` 海磷晶體, `quartz` 地獄石英, `red_stained_glass` 紅色玻璃, `rooted_dirt` 扎根土, `slime_ball` 史萊姆球, `stick` 木棒.
- The same vanilla file was also used to choose Taiwan terms embedded in JDTE originals: Wither 凋零怪, Ender Dragon 終界龍, Elder Guardian 遠古深海守衛, spawn egg 生怪蛋 (official spacing is kept in 凋零怪 生怪蛋 and 終界龍 生怪蛋), Fortune 幸運, Looting 掠奪, Sharpness 鋒利, torch 火把, apple 蘋果, lightning rod 避雷針. These are official component terms only; the full JDTE names remain proposed renderings.

### Applied Energistics 2 (6 `ae2:*` materials)

- Source: supplied `.i18n/official/zh-TW.json`. All six values were copied verbatim, including spacing: `calculation_processor` 計算處理器, `export_bus` ME輸出匯流排, `import_bus` ME輸入匯流排, `pattern_provider` ME 樣板供應器, `speed_card` 加速卡, `wireless_receiver` 無線接收器.
- The official AE2 form 計算處理器 is kept; 運算處理器 was deliberately not substituted.

### Mystical Agriculture (3 `mysticalagriculture:*` materials)

- Additionally verified against the official repository `BlakeBr0/MysticalAgriculture`, branch `1.21`, `src/main/resources/assets/mysticalagriculture/lang/zh_tw.json`: `inferium_essence` 下級精華, `prosperity_seed_base` 活化種子基底, `prosperity_shard` 活化水晶碎片. All three match the official zh_tw strings exactly.
- Total official zh-TW strings verified verbatim: **75** materials entries (66 vanilla + 6 AE2 + 3 Mystical Agriculture).

## 2. Own renderings and conventions

### Sources without a zh-TW official name

- **JDTE original names:** no official JDTE localization exists; all 238 values in `names.json` are proposed renderings, not official strings.
- **Just Dire Things (42 materials):** JDT only ships `zh_cn`, so its official Simplified strings were converted to Taiwan Traditional glyphs and vocabulary; these are adaptations, not official zh-TW strings.
- **Just Dyna Things (1 material):** no zh-TW file exists. `justdynathings:eclipse_alloy_solar_panel` → 蝕空合金太陽能板 combines JDT's 蝕空合金 with JDTE's 太陽能板 family; it is an own rendering.

### Consistent families

- **Tiers:** The four tier morphemes are consistently 初級, 高級, 擴展, 頂級, including JDT materials. Source stacks such as 擴展高級 are preserved: `extended_clicker` → 擴展高級點擊器, `extended_time_accelerator` → 擴展高級時間加速器.
- **Upgrade and storage:** The upgrade morpheme is always 升級; `upgrade_storage` → 升級儲存器, `advanced_upgrade_storage` → 高級升級儲存器. Storage uses Taiwan 儲存/儲存器, never Mainland 存儲/內存.
- **Goo and fluids:** The gel morpheme is always 凝膠. The four mineral/fuel goo stems are 岩髓, 燼萼, 垂星, 晦潮; JDT's official four are 原初漿凝膠, 烈焰蕾凝膠, 虛空輝凝膠, 暗影脈凝膠. JDTE fluid sources are `…凝膠流體`, buckets `…凝膠流體桶`, soils `…凝膠土壤`; the fluid morpheme is 流體 throughout, 燃液 stays 燃液, and buckets end in 桶.
- **Ore/metal families:** 岩紋鐵, 燼花金, 星稜, 回刻合金 are reused across raw, cluster, ingot and block names. Ingots end in 錠, blocks in 塊, ore clusters in 原礦簇/礦簇 as applicable. The source's variant edge/crystal glyph is normalized to Taiwan standard 稜 (星稜). `celestigem`/`time_crystal` blocks use 塊 as in the mod's names; vanilla block strings remain the official 方塊 forms.
- **Raw materials:** The source's literal 粗- prefix is localized with Taiwan vanilla raw-ore wording 原礦: raw minerals end in `…原礦`, metallic raw clusters in `…原礦簇`, and the four raw coal/ember clusters in `…原礦` (the zh source has no cluster suffix on those four). Thus raw cluster and refined fuel remain distinct, e.g. `raw_flintvein_coal_cluster` 燧脈煤炭原礦 vs `flintvein_coal` 燧脈煤炭.
- **Fuels:** The unrefined prefix is 未精煉的; 燃液 is used for JDTE fuel fluid names and 燃料 for JDT's `fuel_canister`/`large_fuel_canister` (燃料罐).
- **Machines and devices:** Target suffixes follow Taiwan usage: 機, 器, 艙; sensor → 感測器; terminal → 終端機; non-electric gel generator → 產生器; module → 模組; chip → 晶片; network → 網路; settings → 設定; activator → 活化器; glue → 黏膠; sampler → 取樣; stairs → 階梯 (紋鑄階梯); clone → 複製體 (clone family), while `player_clone_module` keeps the source's 分身 in 分身模組.
- **Electricity generators:** The two zh_cn orthographic variants for the electricity-generator word are both normalized to Taiwan 發電機 for every generator producing power: `generator_upgrade`, `extended_generator`, `extended_fluid_generator`, `large_pocket_generator`, and JDT's `generatort1`, `generatorfluidt1`, `pocket_generator`. `advanced_gel_generator`/`extended_gel_generator` process goo rather than generate electricity and are rendered 高級/擴展凝膠產生器.
- **Taiwan vocabulary and glyph choices:** 儲存, 設定, 感測器, 晶片, 模組, 網路, 終端機, 產生器, 螢光, 苔蘚, 稜, 恆星, 並行, 復原, 階梯, 蘋果, 蘿蔔, 精準, 讀取, 掠奪, 鋒利, 熔煉. The Mainland greenhouse compound with 大棚 is shortened to natural Taiwan 溫室: `greenhouse` → 溫室, `large_greenhouse` → 大型溫室. The source fusion morpheme is localized with Taiwan's standard term 核融合: `stellar_fusion_solar_panel` → 恆星核融合太陽能板. `upgrade_smelter` → 升級：熔煉 follows Taiwan's vanilla 熔煉 rather than literal 燒煉.
- **Deliberate source-semantics choices:** `basic/advanced/extended_item_sender` follow the zh source's 物品放置器 → 物品放置器 (not English-driven 發送器); the fluid siblings keep 發送器. `fluid_storage_upgrade` is rendered idiomatically as 流體儲存升級. `ae_crafting_read_upgrade` → AE 合成讀取升級; `ae_extraction_upgrade` → AE 提取升級. `precision_upgrade` → 精準升級. `goo_terminal` → 攜帶式凝膠終端機. JDT `droppert2` is adapted from its zh_cn wording to Taiwan's vanilla dropper term 投擲器 (高級投擲器), matching `extended_dropper` 擴展高級投擲器.
- **Punctuation and spacing:** Fullwidth colon ： is kept in JDT template/upgrade names (模板：…, 升級：…); AE upgrade names keep the space after AE as in the zh source; AE2 official strings keep their own spacing exactly.
- **Coined stems and names:** 岩髓, 燼萼, 垂星, 晦潮, 紋鑄, 折相, 潮幕水閘, 回刻合金 and 星稜 are retained as Traditional renderings of the source coinages. `sampled_stairs` uses 階梯. Proper-name dolls follow the zh source: 星野玩偶; 雲遊玩玩偶 (from the zh_cn name, normalizing the cloud and wander glyphs to 雲 and 遊 and preserving both 玩 glyphs); 麥淇淋玩偶.

## 3. Human-review list — official zh-TW name not verified (281 entries)

Every key below is either an own rendering or a zh_cn adaptation. None has a verified official zh-TW string; inclusion here is not a claim of official status.

### 3.1 All JDTE original names (238 keys in `names.json`)

```text
capacity_upgrade, ultimate_capacity_upgrade, overclock_upgrade, ultimate_overclock_upgrade, underclock_upgrade,
fluid_upgrade, fluid_storage_upgrade, generator_upgrade, range_upgrade, filter_upgrade, creative_upgrade,
fortune_upgrade, precision_upgrade, ae_acceleration_upgrade, ae_crafting_read_upgrade, ae_output_upgrade,
advanced_ae_output_upgrade, ae_extraction_upgrade, entity_acceleration_upgrade, essence_conversion_upgrade,
seed_conversion_upgrade, looting_upgrade, sharpness_upgrade, energy_brewing_upgrade, energy_overload_upgrade,
upgrade_storage, advanced_upgrade_storage, thunderstorm_upgrade, mixing_upgrade, ultimate_mixing_parallel_upgrade,
advanced_essence_conversion_upgrade, ultimate_essence_conversion_upgrade, basic_time_accelerator,
advanced_time_accelerator, extended_time_accelerator, advanced_entity_accelerator, extended_entity_accelerator,
time_freezer, extended_time_freezer, concentrated_solar_panel, singularity_solar_panel, stellar_fusion_solar_panel,
dimensional_collapse_solar_panel, creative_solar_panel, advanced_bio_crusher, extended_bio_crusher,
advanced_bio_extractor, extended_bio_extractor, advanced_gel_generator, extended_gel_generator, basic_glue_activator,
advanced_glue_activator, extended_glue_activator, basic_fluid_stabilizer, advanced_fluid_stabilizer,
extended_fluid_stabilizer, advanced_fluid_mixer, extended_fluid_mixer, advanced_infusion_machine,
extended_infusion_machine, advanced_potion_brewer, loot_fabricator, advanced_life_extractor, extended_life_extractor,
life_breeder, life_synthesis_vat, greenhouse, large_greenhouse, mineral_extractor, large_mineral_extractor,
bio_factory, crystal_incubator, charged_lightning_rod, extended_clicker, extended_generator,
extended_experience_holder, extended_fluid_generator, extended_block_breaker, extended_block_placer,
extended_block_swapper, extended_dropper, extended_sensor, extended_fluid_collector, extended_fluid_placer,
extended_upgrade, basic_item_sender, advanced_item_sender, extended_item_sender, basic_item_receiver,
advanced_item_receiver, extended_item_receiver, basic_fluid_sender, advanced_fluid_sender, extended_fluid_sender,
basic_fluid_receiver, advanced_fluid_receiver, extended_fluid_receiver, advanced_item_collector,
advanced_energy_transmitter, factory_packer, entity_suppressor, range_blocker, creative_energy_cell,
eclipsealloy_wrench, advanced_machine_settings_copier, ultimate_time_wand, time_multitool, ultimate_portal_gun,
big_fluid_tank, large_fuel_canister, large_pocket_generator, large_potion_canister, mineral_survey, crafting_pattern,
time_fluid_catalyst, life_apple, life_fluid_bucket, wither_essence, ender_dragon_essence, elder_guardian_essence,
wither_spawn_egg, ender_dragon_spawn_egg, repair_talisman, factory_package, xingye_fumo, cainiaoyo_fumo,
maiqilin_fumo, engineering_journal, rockmarrow_goo, embercalyx_goo, starpendant_goo, dusktide_goo,
mineral_mother_rock, raw_rockvein_iron_cluster, raw_rockvein_iron, rockvein_iron_ingot, rockvein_iron_block,
raw_ashbloom_gold_cluster, raw_ashbloom_gold, ashbloom_gold_ingot, ashbloom_gold_block, raw_starprism_cluster,
raw_starprism, starprism_ingot, starprism_block, raw_tide_etched_alloy_cluster, raw_tide_etched_alloy,
tide_etched_alloy_ingot, tide_etched_alloy_block, rockmarrow_soil, embercalyx_soil, starpendant_soil, dusktide_soil,
flintvein_coal, raw_flintvein_coal_cluster, flintvein_coal_block, scarlet_ember, raw_scarlet_ember_cluster,
scarlet_ember_block, starcrown_coal, raw_starcrown_coal_cluster, starcrown_coal_block, dusk_eclipse_ember,
raw_dusk_eclipse_ember_cluster, dusk_eclipse_ember_block, dusk_eclipse_fuel_bucket, flintvein_fuel_bucket,
scarlet_fuel_bucket, starcrown_fuel_bucket, unrefined_dusk_eclipse_fuel_bucket, unrefined_flintvein_fuel_bucket,
unrefined_scarlet_fuel_bucket, unrefined_starcrown_fuel_bucket, bio_mother_rock, life_goo, block_sampler,
pattern_goo, pattern_restore_goo, sampled_stairs, morph_goo, phase_block, tide_gate, terrain_goo, glow_goo,
glow_goo_brush, warm_light_torch, blazebloom_goo_fluid_bucket, dusktide_goo_fluid_bucket,
embercalyx_goo_fluid_bucket, glow_goo_fluid_bucket, life_goo_fluid_bucket, morph_goo_fluid_bucket,
parasitic_goo_fluid_bucket, pattern_goo_fluid_bucket, pattern_restore_goo_fluid_bucket, primogel_goo_fluid_bucket,
rockmarrow_goo_fluid_bucket, shadowpulse_goo_fluid_bucket, starpendant_goo_fluid_bucket, terrain_goo_fluid_bucket,
voidshimmer_goo_fluid_bucket, parasitic_goo, goo_brush, goo_controller, goo_terminal, player_clone_module,
clone_chamber, consciousness_core, advanced_consciousness_core, clone_life_support, memory_chip, life_support_module,
harvest_module, recovery_module, life_fluid_source, rockmarrow_goo_fluid_source, embercalyx_goo_fluid_source,
starpendant_goo_fluid_source, dusktide_goo_fluid_source, primogel_goo_fluid_source, blazebloom_goo_fluid_source,
voidshimmer_goo_fluid_source, shadowpulse_goo_fluid_source, life_goo_fluid_source, parasitic_goo_fluid_source,
terrain_goo_fluid_source, pattern_goo_fluid_source, pattern_restore_goo_fluid_source, glow_goo_fluid_source,
morph_goo_fluid_source, unrefined_flintvein_fuel_source, flintvein_fuel_source, unrefined_scarlet_fuel_source,
scarlet_fuel_source, unrefined_starcrown_fuel_source, starcrown_fuel_source, unrefined_dusk_eclipse_fuel_source,
dusk_eclipse_fuel_source
```

### 3.2 Just Dire Things materials adapted from official zh_cn (42 keys; no official zh-TW)

```text
justdirethings:blazegold_ingot, justdirethings:blockbreakert2, justdirethings:blockplacert2,
justdirethings:blockswappert2, justdirethings:celestigem, justdirethings:celestigem_block, justdirethings:clickert2,
justdirethings:coal_t2, justdirethings:coal_t3, justdirethings:droppert2, justdirethings:eclipsealloy_ingot,
justdirethings:eclipsealloy_paxel, justdirethings:energytransmitter, justdirethings:experienceholder,
justdirethings:ferricore_ingot, justdirethings:fluid_canister, justdirethings:fluidcollectort2,
justdirethings:fluidplacert2, justdirethings:fuel_canister, justdirethings:generatorfluidt1,
justdirethings:generatort1, justdirethings:gooblock_tier1, justdirethings:gooblock_tier2,
justdirethings:gooblock_tier3, justdirethings:gooblock_tier4, justdirethings:itemcollector,
justdirethings:machinesettingscopier, justdirethings:pocket_generator, justdirethings:polymorphic_catalyst,
justdirethings:portalgun_v2, justdirethings:potion_canister, justdirethings:sensort2,
justdirethings:template_celestigem, justdirethings:template_eclipsealloy, justdirethings:time_crystal,
justdirethings:time_crystal_block, justdirethings:time_wand, justdirethings:upgrade_blank,
justdirethings:upgrade_instabreak, justdirethings:upgrade_lawnmower, justdirethings:upgrade_oreminer,
justdirethings:upgrade_smelter
```

### 3.3 Just Dyna Things material without any official zh-TW (1 key)

```text
justdynathings:eclipse_alloy_solar_panel
```

### 3.4 Suggested first review targets

- `cainiaoyo_fumo` 雲遊玩玩偶: the key romanization (`cainiaoyo`) differs from both the zh source name and the English label; the rendering follows the zh source, but the doll's official proper-name spelling is unverified.
- Raw family (`raw_rockvein_iron*`, `raw_ashbloom_gold*`, `raw_starprism*`, `raw_tide_etched_alloy*`, `raw_flintvein_coal_cluster`, `raw_scarlet_ember_cluster`, `raw_starcrown_coal_cluster`, `raw_dusk_eclipse_ember_cluster`): 原礦/原礦簇 is a Taiwan-vocabulary adaptation of the source's 粗- prefix, not an official JDTE string; the four coal/ember raw clusters omit 簇 because the zh source does.
- `basic_item_sender`, `advanced_item_sender`, `extended_item_sender`: 物品放置器 follows zh_cn literally although English says Sender; confirm this inconsistency is intended to be preserved in zh-TW.
- Clone family (`clone_chamber`, `clone_life_support`, `life_support_module`, `harvest_module`, `recovery_module`): the clone morpheme is localized as 複製體; confirm whether lore/UI prefers 分身, 複製人或 another term.
- Generator family (`generator_upgrade`, `extended_generator`, `extended_fluid_generator`, `large_pocket_generator`, and JDT `generatort1`, `generatorfluidt1`, `pocket_generator`): unified to 發電機; `advanced_gel_generator`/`extended_gel_generator` use 凝膠產生器.
- Coined names and proper nouns: `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `pattern_*`, `sampled_stairs`, `phase_block`, `tide_gate`, `tide_etched_alloy_*`, `starprism_*`, `cainiaoyo_fumo`, `maiqilin_fumo`, `engineering_journal` (凝膠工程手記 rather than a literal rendering of English Goo Field Notes).
- JDT adaptations: `droppert2` 高級投擲器, `generatort1` 初級煤炭發電機, `generatorfluidt1` 初級燃液發電機, `pocket_generator` 攜帶式發電機, `upgrade_smelter` 升級：熔煉, `experienceholder` 經驗儲存器, `eclipsealloy_paxel` 蝕空合金鎬尖斧, `sensort2` 高級感測器.

---

## zh-TW-ui

# Traditional Chinese (Taiwan) (zh-TW) — interface strings (`ui`) notes

Scope: `.i18n/out/zh-TW/ui.json` (188 keys, identical key set to `.i18n/units/zh/ui.json`). Simplified Chinese was the semantic source of truth; the English unit was used only to confirm how fragments combine in the templates. No checker or test was modified.

## 1. Terminology anchored by the existing zh-TW pack

- Item, block and fluid names follow `.i18n/glossary/zh-TW.md` exactly inside prose: 凝膠工程, 凝膠工程遺城, 生命流體, 時間流體, 晦潮凝膠, 母岩, 大型溫室, 大型礦物提取機, 擴展高級時間加速器, 高級能量傳輸器, 礦物清單, 帶電避雷針, 高級煉藥機, 生物粉碎機, 水晶培育機, 能量傳輸器, 流體混合器, 溫室, 戰利品.
- Taiwan vocabulary fixed by the earlier names/materials and pages passes is reused: 模組, 伺服器, 設定, 預設, 檔案, 資訊, 介面, 支援, 啟用, 連結, 搜尋, 載入, 執行, 儲存, 快取, 網路, 程式碼, 品質, 建立, 取得, 離開, 發電機, 產生器, 感測器, 晶片, 終端機, 模組.
- 文檔 (documentation) is rendered 文件 (Taiwan usage: 技術文件), so 文檔導覽/搜索文檔/閱讀文檔/中文文檔 become 文件導覽/搜尋文件/閱讀文件/中文文件. 配置 is rendered 設定 throughout, matching the `config` unit already shipped.

## 2. Number-suffix fragments

- 個物品, 種流體, 項, 個相關條目, {n} 項: unchanged grammar after the injected number (e.g. `212 個物品 · 26 種流體`, `12 項`, `3 個相關條目`).
- 檔 → 階 (tier) so `4 檔` renders `4 階`, consistent with 一至四階凝膠 already used in the pages pack.
- 步 stays 步 (`3 步`).
- 四檔凝膠 inside the showcase alt text keeps its word numeral 四: 前排是四階凝膠.

## 3. Judgment calls worth a human look

1. 時間機器 (group label) — the English reference abridges the group to "Time & Power", but the Simplified source names it 時間機器, so the literal 時間機器 was kept.
2. 擴展模組文檔 → 擴展模組文件 — kept the 擴展 family (擴展升級, 擴展高級…) rather than an English-driven 附加/擴充.
3. 跳至內文 for 跳到正文 (skip-to-content link); 內文 is the Taiwan term for body copy.
4. 元件 for 組件, 可選聯動 for 可選聯動-adjacent 可選聯動 (column value next to 必需), 版本與相依性 for 版本與依賴. Both 相依 and 依賴 appear in the shipped pages; 相依性 was chosen here as the noun form.
5. 本機設定 for 本地設置 (client-side settings), 世界設定 for 世界配置.
6. 神秘農業 for Mystical Agriculture — no official zh_tw string for the mod name was available to verify; the natural Taiwan rendering was used.
7. 說明提交 for 說明提交 (`Notes commit` table header) is a literal rendering; it may read better as 說明檔提交 if the surrounding table allows.
8. The `查看` + page title + `使用說明` assembly was checked against `tools/lib/pages.mjs`; it renders as `↑ 查看大型溫室使用說明`, which needs no spacing in Chinese.
