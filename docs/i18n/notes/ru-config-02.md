# ru — config-02: human review items

Self-check: `node tools/i18n/checks.mjs ru config-02` → PASS (0 errors, 0 warnings).

## Naming decisions worth confirming
- **混沌守卫 / 混沌守卫水晶** (Draconic Evolution Chaos Guardian) → «Страж Хаоса» / «кристаллы Стража Хаоса». No official Russian string was available for the add-on; verify against the Draconic Evolution ru_ru if the site links to it.
- **传送流体** (Portal Fluid) → «портал-жидкость», by analogy with the official JDT «Катализатор портал-жидкости». Not in the glossary.
- **应用通量 ME 能源存储** → «ME-хранилище энергии Applied Flux»; mod name kept Latin.
- **Block Entities mode** (English in-source comment, `removeExistingEntities`) → «режим блоков-сущностей»; no official term exists.
- **FakePlayer** kept Latin (attribution wording is technical).

## Numeric/mechanical details kept
- `9` base output slots, `2x` default multiplier and `+18` slots per Capacity Upgrade card (zh source adds these details; the English reference omits them).
- `1000 B` default portal-fluid tank, `0.5 = 50 %` looting chance, `65`/`65536` legacy safety limits, `1–60` second server range.

## Source notes
- 顶级传送枪 = glossary «Предельная портал-пушка»; 生命合成舱 = «Бак синтеза жизни»; 工厂打包机 = «Упаковщик фабрик».
- `world/serverconfig/jdte/time-accelerator-server.toml` preserved verbatim in both tooltips.
