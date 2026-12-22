# zh-TW pages-01 — 術語與人工複核事項

範圍：`.i18n/out/zh-TW/pages-01.json`（12 頁）。自檢 `node tools/i18n/checks.mjs zh-TW pages-01`：PASS（0 errors / 0 warnings）。

## 術語表以外的選詞

- **生物粉碎機**：glossary 只有 `advanced_bio_crusher` 高級生物粉碎機／`extended_bio_crusher` 擴展生物粉碎機；正文泛稱沿用「生物粉碎機」，未寫成高級或擴展版。
- **精准采集 → 絲綢之觸**：`goo/catalyzed-coal` 的「精准采集可保留矿簇」與 `pages-07` 同段落譯法一致，採臺灣原版附魔名「絲綢之觸」；升級物品名仍為「精準升級」。
- **linking 輸入槽**：`upgrades/ae-crafting-read-upgrade` 保留 AE2 介面原文 `linking`，僅譯「輸入槽」；glossary 未收錄此槽位名。
- **能力檢視**：`time/solar-panels` 的「`Integer.MAX_VALUE` FE 能力视图」譯為「FE 能力檢視」，為 NeoForge capability 的意譯，請確認是否改用「能力檢視表」或保留 capability 英文。
- **餵醒凝膠**：`goo/catalyzed-coal` 原文「喂醒凝胶，在相邻面放入对应煤炭块」語序不順，譯為「先把凝膠餵醒，再在相鄰面放入對應煤炭塊」，語意未增減。
- **蝕空燼質塊**：`goo/catalyzed-coal` 列表中的「蚀空烬质块」無 glossary 條目（對應 Eclipse Ember），依 `justdirethings:eclipsealloy` 系列的「蝕空」詞根譯為「蝕空燼質塊」。

## 其他

- `machines/potion-brewer` 的三條公式程式碼片段已依指示翻譯中文詞，保留反引號、`× ÷ =`、`experienceFluidPerPoint` 以外的數字；`1 tick`、`4`、`PotionBrewing` 等技術片段逐字保留。
- `logistics/item-collector` 的 `jdte.advancedItemCollector`、`meDirectTransferEnabled`、`ME_STORAGE` 等鍵名與識別碼未更動。
