# ru · pages-06 — review items

Self-check: `node tools/i18n/checks.mjs ru pages-06` → PASS (0 errors, 0 warnings). Three numeral drops were fixed (`3 倍` had become `трёхкратный` in `machines/fluid-mixer#升级效果` and `machines/infusion-machine#升级效果`; `每修复 1 点耐久` had become a word in `items/repair-talisman#随身修复`).

## Terminology sources
- Glossary names used verbatim: `Смеситель жидкостей`, `Инфузионная машина`, `Упаковщик фабрик`, `Блокиратор радиуса действия`, `Большая канистра для топлива`, `Талисман починки`, `Узорный гель`, `Пробоотборник блоков`, `Яйца призыва` (from `wither_spawn_egg` / `ender_dragon_spawn_egg`).
- Official JDT names: `Жидкость жизни`, `Временная жидкость`, `Катализатор временной жидкости`, `Слиток сплава Eclipse`, `Ключ из сплава Eclipse`, `Карманный генератор`.
- `tick` stays Latin; boss names `Визер`, `Эндер-дракон`, `Древний страж` follow the official vanilla strings.

## Review items (human confirmation)
- `资源蜜蜂` in the infusion recipe table is rendered as `мод Resourceful Bees` — the mod identity is inferred from the Chinese nickname and is the highest-risk guess on this unit; also `生命流体蜜蜂` → `пчела жидкости жизни`, `生命蜜脾` → `медовые соты жизни`.
- `Simple Magnets`, `Sophisticated`, `Productive Bees`, `Mekanism`, `AE2`, `Unbreakable` are kept in Latin.
- `非生物实体` is rendered as `неживые сущности` (projectile-style targets), not as "non-entity"; confirm the intended semantics in the range-blocker UI.
- `Mekanism 磁力吸引单元` → `Блок притяжения Mekanism` (no official name found locally).
- Fluid roles: `功能凝胶流体` → `Функциональные гелевые жидкости`; `复原凝胶` → `восстанавливающий гель` (glossary `pattern_restore_goo` = `Узорный восстанавливающий гель`).
