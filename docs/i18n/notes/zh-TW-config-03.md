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
