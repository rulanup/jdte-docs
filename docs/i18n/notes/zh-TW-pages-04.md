# zh-TW review notes — pages-04

Scope: `.i18n/out/zh-TW/pages-04.json` (13 pages). Glossary and official names were applied wherever supplied. Self-check `node tools/i18n/checks.mjs zh-TW pages-04`: PASS, 0 errors, 0 warnings.

## Terminology choices for maintainer review

- **Vanilla Minecraft terms localized to Taiwan usage**: 精准采集 → 絲綢之觸 (in upgrades/precision-upgrade prose; the upgrade name itself stays 精準升級), 护甲/护甲韧性 → 盔甲/盔甲韌性 (items/life-apple), 群系 → 生態域 (items/mineral-survey), 回响碎片 → 回音碎片 (kubejs). These are not fixed by the supplied glossary; they follow Taiwan Minecraft terminology.
- **蚀空合金模板 → 「模板：蝕空合金」** (upgrades/ultimate-essence-conversion-upgrade): the source reverses the word order of `justdirethings:template_eclipsealloy`, whose official zh-TW name in the lookup is 模板：蝕空合金. Quotation marks were added only to keep the colon-containing name readable in the list.
- **Generic 桶 is not rendered as 鐵桶**: in time/time-freezer (管線或桶子), machines/fluid-stabilizer (流體桶) and goo/network (木桶, 第一個桶) the source uses 桶 generically for buckets/barrels, not as a mention of `minecraft:bucket`; forcing the official item name 鐵桶 would change the meaning.
- **Upgrade shorthand**: prose occurrences of 超频/顶级超频/降频 without 升级 (time/time-accelerator, time/time-freezer, machines/fluid-stabilizer, logistics/item-sender, upgrades) are rendered 超頻/頂級超頻/降頻. Full names such as 降频升级, 时运升级, 掠夺升级 and 创造升级 use the glossary forms 降頻升級, 幸運升級, 掠奪升級, 創造升級.
- **样板供应器 → ME 樣板供應器**: the official name includes the ME prefix, so it was used in time/time-accelerator's AE2 Grid paragraph.
- **Unlisted lore/UI terms** (not in the glossary; chosen from the Chinese source and consistent within this unit): 凝胶工程遗城/遗城 → 凝膠工程遺城/遺城, 折相门 → 折相門, 荧光涂层 → 螢光塗層, 便携终端 → 攜帶式終端機 (full item name 攜帶式凝膠終端機 per glossary), 高速锯木工厂 → 高速鋸木工廠, 汇流节点 → 匯流節點, 高电平/低电平 → 高電位/低電位, 普通温室 → 普通溫室.
