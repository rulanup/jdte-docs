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
