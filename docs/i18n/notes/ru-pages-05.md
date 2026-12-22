# ru · pages-05 — review items

Self-check: `node tools/i18n/checks.mjs ru pages-05` → PASS (0 errors, 0 warnings). One error was fixed: `upgrades/fluid-upgrade.intro` had `двойному базовому` instead of a digit `2` (source `2 倍`); now `равен базовому, умноженному на 2`.

## Terminology sources
- Glossary names used verbatim: `Бак синтеза жизни`, `Экстрактор минералов`, `Расширенное улучшение`, `Предельная портал-пушка`, `Упакованная фабрика`, `Гель Рокмарроу`, `Гель рельефа`, `Паразитический гель и покрытие`, `Минеральный отчёт`, `Упаковщик фабрик`, `Активатор клея`, `Инкубатор кристаллов`.
- Vanilla terms taken from the official Russian strings: `Блок скалка`, `Катализатор скалка`, `Плод хоруса`, `Незерский нарост`, `Огненный порошок`, `Эндер-жемчуг`, `Блок Celestigem`, `Блок Blazegold`, `Блок Ferricore`, `Древние обломки`, `Незерская золотая руда`, `Незерская кварцевая руда`, `Поводок`, `Ведро молока`.
- `2000 万 FE` in `machines/life-synthesis-vat` is rendered as `20,000,000 FE` (same value, keeps the numeric comparison intact).
- `tick` stays Latin, as in pages-01..04.

## Review items (human confirmation)
- `矿化凝胶` (page title of `goo/rockmarrow-goo`) is coined as `Минерализующий гель`; no glossary or official string exists.
- `时运角色流体 / 加速角色流体` rendered as `Жидкость роли удачи / Жидкость роли ускорения`. This is a descriptive rendering of the internal "role fluid" concept; confirm whether the docs prefer `жидкость-модификатор`.
- `催化煤炭` → `катализированный уголь`; `粘胶激活器` keeps the glossary `активатор клея`.
- `凝胶工程遗城` → `Гелевые руины` (same choice as pages-02/04).
- `高级能量传输器` uses the official `Продвинутый передатчик энергии`; `创造能量单元` uses the glossary `Творческая энергоячейка`.
