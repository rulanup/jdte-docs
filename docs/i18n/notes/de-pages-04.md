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
