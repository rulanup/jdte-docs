# zh-TW — config-01 review notes

Output: `.i18n/out/zh-TW/config-01.json` (11 sections, 96 options, 165 leaf fields). Self-check: `node tools/i18n/checks.mjs zh-TW config-01` → `PASS config-01` (0 errors, 0 warnings).

## Items for human review

- **AE 返回升級／回流 (`common/aeOutput`)** — The source calls this upgrade 「AE 返回升级」 and the glossary entry `ae_output_upgrade` is 「AE 輸出升級」. The source wording was kept: title 「AE 返回升級設定」, `returnInterval` 「返回間隔（刻）」, desc uses 「AE 返回升級」. Confirm whether the config reference should instead use the glossary item name 「AE 輸出升級」.
- **維生流體 (`server/clones.lifePerSecond`)** — The source label is 「维生流体消耗（mB/秒）」. It was rendered with the glossary fluid name as 「生命流體消耗（mB/秒）」 because the clone documentation says the upkeep fluid is 生命流體 and the English reference says Life Fluid. The energy label stays descriptive: 「維生能耗（FE/秒）」. Confirm that the fluid should be named 生命流體 rather than literally 維生流體.
- **幸運流體／經驗流體 (`common/mineralExtractor`)** — Neither fluid is in the glossary. 「时运流体」 follows the official enchantment term 幸運 (cf. 幸運升級) as 「幸運流體」; 「经验/时间流体容量」 is 「經驗/時間流體容量」. Confirm the in-game fluid names.
- **資源蜜蜂 (`common/bioFactory.processFluidPerCycle`)** — Rendered from the Chinese source as 「資源蜜蜂」 rather than keeping the English mod name Productive Bees. Confirm the preferred proper noun.
- **In-source English comments** — `ultimateTimeWandBaseCostMultiplier.desc` ("Ultimate Time Wand base multiplier cost multiplier") is rendered interpretively as 「頂級時間手杖的基礎時間流體消耗倍率」, with the energy counterpart as 「頂級時間手杖的 FE 基礎消耗倍率」. The `lifeBreeder` comments use 「生物刻」「生物年齡」「繁殖冷卻時間」「生物時間」 for biological tick/age/cooldown/time; a native check of these phrases is welcome.

## Conventions applied

- Time words follow Taiwan usage: 刻 for tick, 毫秒 for ms, 秒 for seconds; 「此刻」 was avoided so it cannot be read as "right now".
- Source word numerals (每次、每個、一個、一次、每張、每輪、兩次) stay words; only source digits appear. Trailing punctuation mirrors the source.
- Glossary names used verbatim include 過濾升級、範圍升級、初級/高級/擴展高級時間加速器、頂級時間手杖、超頻升級、創造升級、AE 加速升級、戰利品製造機、掠奪升級、礦物提取機、高級煉藥機、能量釀造升級、生物工廠、生命繁育器、凝膠產生器、多功能時間工具、ME 樣板供應器、烈焰粉 and the 複製體 clone family. 資料包 is used for data packs and 網路封包 for network packets.
