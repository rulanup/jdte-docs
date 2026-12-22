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
