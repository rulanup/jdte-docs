# zh-TW pages-05 — terminology review notes

Unit: `.i18n/out/zh-TW/pages-05.json` (13 pages). Self-check: `node tools/i18n/checks.mjs zh-TW pages-05` → PASS, 0 errors, 0 warnings.

## Choices outside the glossary (for human review)

- **Fortune role fluid**: `时运流体` / `时运角色流体` → `幸運流體` / `幸運角色流體`, following the project's Taiwan term for Fortune (幸運); this is a fluid role, not the 幸運升級 item.
- **Experience / Time / Portal Fluid**: `經驗流體`, `時間流體`, `傳送流體`; these three fluids have no separate glossary row. Existing glossary stems (生命流體, 時間流體催化劑, 頂級傳送槍) are followed.
- **Paged radial menu**: `分页径向菜单` → `分頁式環狀選單`.
- **JDT solid fuel generator**: `JDT 固体燃料发电机` → `JDT 固體燃料發電機` (generic family reference, no glossary row).
- **Item vs. fluid senders**: in `extended/extended-upgrade`, the source phrase `物品与流体发送器、接收器` is rendered `物品的放置器與接收器、流體的發送器與接收器`, so item senders follow the glossary's deliberate `物品放置器` naming while fluid siblings keep `發送器`.
- **JDT material blocks**: `核源鐵塊`, `烈焰金塊`, `蒼穹晶塊`, `蝕空合金塊` are regular block forms built from the glossary ingot stems; these four block names are not separate glossary rows.
- **Vanilla items outside the project glossary**: `鮮奶桶`, `地獄疙瘩`, `地獄之星`, `凋零骷髏頭顱`, `歌萊果`, `伏聆方塊`, `伏聆觸媒`, `遠古遺骸`, `深板岩鐵礦石`, `地獄金礦石`, `地獄石英礦石` follow standard Taiwan Minecraft usage. Confirm against the mod's bundled zh_tw language file if one becomes available.
