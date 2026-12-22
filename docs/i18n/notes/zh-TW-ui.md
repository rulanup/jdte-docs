# Traditional Chinese (Taiwan) (zh-TW) — interface strings (`ui`) notes

Scope: `.i18n/out/zh-TW/ui.json` (188 keys, identical key set to `.i18n/units/zh/ui.json`). Simplified Chinese was the semantic source of truth; the English unit was used only to confirm how fragments combine in the templates. No checker or test was modified.

## 1. Terminology anchored by the existing zh-TW pack

- Item, block and fluid names follow `.i18n/glossary/zh-TW.md` exactly inside prose: 凝膠工程, 凝膠工程遺城, 生命流體, 時間流體, 晦潮凝膠, 母岩, 大型溫室, 大型礦物提取機, 擴展高級時間加速器, 高級能量傳輸器, 礦物清單, 帶電避雷針, 高級煉藥機, 生物粉碎機, 水晶培育機, 能量傳輸器, 流體混合器, 溫室, 戰利品.
- Taiwan vocabulary fixed by the earlier names/materials and pages passes is reused: 模組, 伺服器, 設定, 預設, 檔案, 資訊, 介面, 支援, 啟用, 連結, 搜尋, 載入, 執行, 儲存, 快取, 網路, 程式碼, 品質, 建立, 取得, 離開, 發電機, 產生器, 感測器, 晶片, 終端機, 模組.
- 文檔 (documentation) is rendered 文件 (Taiwan usage: 技術文件), so 文檔導覽/搜索文檔/閱讀文檔/中文文檔 become 文件導覽/搜尋文件/閱讀文件/中文文件. 配置 is rendered 設定 throughout, matching the `config` unit already shipped.

## 2. Number-suffix fragments

- 個物品, 種流體, 項, 個相關條目, {n} 項: unchanged grammar after the injected number (e.g. `212 個物品 · 26 種流體`, `12 項`, `3 個相關條目`).
- 檔 → 階 (tier) so `4 檔` renders `4 階`, consistent with 一至四階凝膠 already used in the pages pack.
- 步 stays 步 (`3 步`).
- 四檔凝膠 inside the showcase alt text keeps its word numeral 四: 前排是四階凝膠.

## 3. Judgment calls worth a human look

1. 時間機器 (group label) — the English reference abridges the group to "Time & Power", but the Simplified source names it 時間機器, so the literal 時間機器 was kept.
2. 擴展模組文檔 → 擴展模組文件 — kept the 擴展 family (擴展升級, 擴展高級…) rather than an English-driven 附加/擴充.
3. 跳至內文 for 跳到正文 (skip-to-content link); 內文 is the Taiwan term for body copy.
4. 元件 for 組件, 可選聯動 for 可選聯動-adjacent 可選聯動 (column value next to 必需), 版本與相依性 for 版本與依賴. Both 相依 and 依賴 appear in the shipped pages; 相依性 was chosen here as the noun form.
5. 本機設定 for 本地設置 (client-side settings), 世界設定 for 世界配置.
6. 神秘農業 for Mystical Agriculture — no official zh_tw string for the mod name was available to verify; the natural Taiwan rendering was used.
7. 說明提交 for 說明提交 (`Notes commit` table header) is a literal rendering; it may read better as 說明檔提交 if the surrounding table allows.
8. The `查看` + page title + `使用說明` assembly was checked against `tools/lib/pages.mjs`; it renders as `↑ 查看大型溫室使用說明`, which needs no spacing in Chinese.
