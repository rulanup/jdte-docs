# ru — ui: human review items

Self-check: `node tools/i18n/checks.mjs ru ui` → PASS (0 errors, 0 warnings).

## Count fragments (number is prepended by the template)
- 个物品 → «предметов», 种流体 → «жидкостей», 项 → «записей», 档 → «уровней», 步 → «шагов», 个相关条目 → «связанных записей», «找到 {n} 项» → «Найдено {n} записей», «{n} 项» → «{n} записей».
- These are genitive plural forms. They are correct for 5+ but wrong for 1 and 2–4 («3 записей»). Russian needs pluralization logic in `tools/lib/locales.mjs` or a neutral abbreviation («шт.») if small counts can occur.

## Split fragments
- `查看` + page title + `使用说明` (pages.mjs overview link) is rendered «Перейти к руководству «{title}»»: `查看` = «Перейти к руководству «», `使用说明` = «»». Nested guillemets are possible — if the visual result is poor, replace with «Открыть раздел «{title}»».
- `中文文档` and `扩展模组文档` are title suffixes: rendered «— документация» and «— документация дополнения» so that «JDT Extras — документация» / «Just Dire Things — документация дополнения» stay grammatical.

## Style
- Categories follow the Chinese source (e.g. 时间机器 → «Машины времени»; the English reference liberally says "Time & Power"). 升级卡 → «Улучшения» (plural, nav-level).
- 神秘农业, KubeJS, ID, ME, AE2, JEI kept as-is; «404» untouched (not a translatable key value).
- `装饰玩偶` carries the option key `showFumoDolls` verbatim.
