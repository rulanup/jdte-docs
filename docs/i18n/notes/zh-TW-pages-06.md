# zh-TW pages-06 — 術語與人工複核事項

範圍：`.i18n/out/zh-TW/pages-06.json`（13 頁）。自檢 `node tools/i18n/checks.mjs zh-TW pages-06`：PASS（0 errors / 0 warnings）。

## 需要確認的選詞

- **生怪蛋空格**：`machines/infusion-machine` 配方表依 glossary 官方寫法保留空格——「凋零怪 生怪蛋」「終界龍 生怪蛋」；「遠古深海守衛 生怪蛋」無 glossary 條目，沿用 `pages-08` 的同樣空格格式。自訂物品「生命流體蜜蜂生怪蛋」不加空格。
- **排程 tick**：`logistics/factory-packer` 的「计划 Tick」譯為「排程 tick」（scheduled ticks），請確認是否偏好「預定 tick」或「計劃刻」。
- **地獄疙瘩**：`goo/pattern-goo` 的「下界疣」採臺灣原版譯名「地獄疙瘩」，與 `pages-07` 一致。
- **凋零頭顱**：`logistics/range-blocker` 的「凋零之首」（Wither Skull）採臺灣原版「凋零頭顱」。
- **儲物箱**：`goo/pattern-goo` 泛稱的「箱子」譯為原版方塊名「儲物箱」；若指一般容器可改回「箱子」。
- **流體儲存升級**：`upgrades/fluid-storage-upgrade` 標題原文為「存储流体升级」，依 glossary `fluid_storage_upgrade` 統一為「流體儲存升級」。
- **低電位／高電位**：`machines/fluid-mixer` 的「低电平/高电平」依 `pages-04` 慣例譯為「低電位／高電位」。

## glossary 未收錄的名稱

- **磁力吸引單元**（Mekanism Magnetic Attraction Unit）、**物流網路**（Logistics Networks）：未列入 glossary 或 official 表，為暫定譯名，請核對模組官方 zh-TW 字串。
- **灌注機**：頁面標題用泛稱「灌注機」，變體表使用 glossary 的「高級灌注機」「擴展灌注機」。
- **資源蜜蜂**、**生命蜜脾**、**不可自繁殖**：沿用 `pages-07` 與來源語意，非 glossary 條目。

## 格式

- 表格欄寬與分隔線（含 `|---|-----------|-----------|----------|----------|` 這類不對齊分隔線）皆與來源逐字對應；`—` 破折號、`(5 秒)` 半形括號依來源保留。
