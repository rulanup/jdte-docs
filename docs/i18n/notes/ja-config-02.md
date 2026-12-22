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
