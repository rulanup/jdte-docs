# ru — config-01: human review items

Self-check: `node tools/i18n/checks.mjs ru config-01` → PASS (0 errors, 0 warnings).

## Naming decisions worth confirming
- **AE 返回升级** (unit `common/aeOutput`) is rendered «улучшение возврата в AE», not the glossary card name «Улучшение: Вывод в AE». The Chinese source calls it a *return* upgrade, so the section reads «Настройки улучшения возврата в AE». If the in-game card is the AE Output Upgrade, switch to the glossary name.
- **顶级时间手杖** uses the glossary name «Предельный временной жезл» (genitive forms «Предельного временного жезла» in prose).
- **时间加速器 / 时间定格器** families use the glossary «ускоритель времени», «фиксатор времени»; «扩展高级» = «расширенный продвинутый».

## Terms kept in Latin / as-is
- `MSPT`, `Grid` (AE2 lifecycle sentence), `JDTE-AE`, `JEI`, `FakePlayer`, `AE2`, config path `world/serverconfig/jdte/time-accelerator-server.toml`.
- 毫秒 = «мс» (per style guide), 刻/тик = «тик», `mB` and `FE` unchanged.

## Source notes
- Several `desc` values are English code comments in the Chinese source (Ultimate Time Wand options). They were translated faithfully; the English reference is also English, so no extra facts were added.
- `1/2/5 倍` tier multipliers and `1.0`/`30 秒`/`6000  ticks`/`250`/`200`/`300` ms values are preserved exactly.
