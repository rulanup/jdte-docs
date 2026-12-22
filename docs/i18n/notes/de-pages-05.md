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
