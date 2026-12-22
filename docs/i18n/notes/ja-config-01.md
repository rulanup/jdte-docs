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
