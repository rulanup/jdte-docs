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
