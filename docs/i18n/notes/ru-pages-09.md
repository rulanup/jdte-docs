# ru — pages-09: human review items

Self-check: `node tools/i18n/checks.mjs ru pages-09` → PASS (0 errors, 0 warnings).

## Invented structure lore names (no official source)
The `ruins` page names three structures that exist only in this documentation:
- 破穹培养院 → «Разрушенный питомник Небесного свода»
- 熔胶铸炉 → «литейная печь геля»
- 折相星仪 → «фазовый звёздный инструмент»
These need a native-speaker/author decision. Elsewhere the page uses «приливный шлюз» (tide_gate), «фазовый блок» (phase_block), «узорный гель» (pattern_goo) per the glossary.

## Other unverified renderings
- 聚合注入器 (Draconic Evolution fusion injector) → «инжектор слияния», chosen from the API name `IFusionInjector`; Draconic Evolution kept in English.
- 培养流体 (culture fluid) → «питательная жидкость»; 蛙明灯 → «лягушкосвет»; 粘液球 (panda slimeball) → «слизь панды».
- 抢夺升级 / 抢夺 → «Улучшение: Добыча» / «добыча», matching glossary looting_upgrade.
- 高级能量传输器 base prose uses «Продвинутый передатчик энергии» (official name for justdirethings:energytransmitter).

## Preserved technical content
- Code spans kept byte-for-byte: `jdte`, `IGridTickable`, `jdte-ae`, `X`, `X - 1`, `1 + Σ(Xᵢ - 1)`, `IFusionInjector`, `jdte.advancedEnergyTransmitter`, `worldgen/structure_set/gel_ruins_*.json`, `loot_table/chests/gel_ruins/`, locate commands.
- All numeric values reproduced (19.2.17+, 1024x/1023/4096, 2,000,000,000 FE, 268,435,456 FE, 1200/5000 blocks, 144×144, 55/30/15 etc.).
