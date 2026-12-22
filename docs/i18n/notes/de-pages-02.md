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
