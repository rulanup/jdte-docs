# ru · pages-04 — review items

Self-check: `node tools/i18n/checks.mjs ru pages-04` → PASS (0 errors, 0 warnings).

## Terminology sources
- Item/upgrade names follow `.i18n/glossary/ru.md` verbatim, e.g. `Улучшение: Творческий режим`, `Улучшение: Предельный разгон`, `Расширенный продвинутый ускоритель времени`, `Фиксатор времени`, `Стабилизатор жидкости`, `Отправитель предметов`, `Минеральный отчёт`, `Яблоко жизни`, `Контроллер сети геля`, `Портативный терминал геля`.
- Card names inside prose decline only the first word (`с Улучшением: Разгон`), matching `.i18n/out/ru/pages-01..03.json`.
- `молекулярные сборщики` and `ЦП изготовления` come from the official AE2 `ru_ru.json` (`Молекулярный сборщик`, `ЦП изготовления`); `Полиморфная жидкость` / `Полиморфный катализатор` / `Временная жидкость` from the official JDT `ru_ru.json`.
- `tick` is kept in Latin (as in pages-01..03), not `тик`.

## Review items (human confirmation)
- `凝胶工程遗城` → `Гелевые руины`, copied from the earlier ru pages-02 rendering; no glossary entry exists.
- `凝胶网络控制器` page: UI labels are guesses from the Chinese wording — `«Предметы»`, `«Наследование типа»`, `«Ввод ингредиентов»`, output strategies `«По очереди» / «Поровну» / «Ближайшие» / «Баланс запасов»`, `«Автоопределение»`. Align with the actual in-game ru_ru if the mod ships one.
- `快速锯木工厂` heading rendered as `Быстрая лесопилка` (it is an applied layout example, not a machine name).
- `MSPT` and the lifecycle event names `Server Start / Level Start / Level End / Server End` are left in Latin.
- `服务器 MSPT 过高时` → `Высокий MSPT сервера` (no unit added).
