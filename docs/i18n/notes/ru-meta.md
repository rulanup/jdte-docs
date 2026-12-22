# ru — releases + summaries: human review items

Self-check: `node tools/i18n/checks.mjs ru releases summaries` → PASS (0 errors, 0 warnings).

## Naming decisions worth confirming
- **劳工模块** (labor modules, 1.0.0.0 notes) has no glossary entry → «рабочие модули». Confirm against the 1.0 item language files.
- **分身** → «клоны»; **分身模块** → glossary «Модуль клона»; **记忆芯片** → «Микросхема памяти»; **意识核心** → «Ядро сознания».
- **烬花金锭** → glossary «Слиток эшблумского золота» (4 ingots kept as `4 слитка`).
- **凝胶工程手记** → «Записки гелевого инженера» (glossary `engineering_journal`).
- **引雷针** → «громоотвод» (glossary «Заряженный громоотвод»).

## Mods / proper names kept Latin
- Sunwell, Eternal Starlight, Curios, AE2, JEI, FE, ME. «Предельное улучшение преобразования эссенций», «Предельное улучшение «Разгон»/«Ёмкость»» follow the glossary upgrade names.

## Numbers
- `12` template slots (1.0.0.0), `14` redrawn item textures (0.6.4.5) preserved; summaries keep `16x/32x`, `64x/128x`, `8` slots + `1024x`, `20` slots × `64` cards, `36` slots, `8` upgrade slots, `4` ingots.
- Multipliers are written `16x` (no multiplication sign) to match the Chinese source and to stay checker-safe; the English reference uses `16×`.
