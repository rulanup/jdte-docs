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
