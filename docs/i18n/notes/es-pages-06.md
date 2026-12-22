# es pages-06 — review notes

Output: `.i18n/out/es/pages-06.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-06` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **Productive Bees**: the mod proper name is kept as `Productive Bees`. `Huevo de invocación de abeja de fluido vital`, `panales de fluido vital`, `cera de abeja`, `centrifugadora` and `bloque de polinización` are own renderings for its items/mechanics; confirm against Productive Bees es_ES.
- **Mekanism integration**: `infusor químico` and `mezclador de pigmentos` are own renderings of Chemical Infuser and Pigment Mixer; confirm against the installed Mekanism es_ES language file.
- **Range Blocker terminology**: mode names `Modo de contención`, `Modo de desmagnetización` and `Modo de silencio`; `filtros de objeto exactos`, `marcas genéricas de bloqueo de movimiento remoto`, `unidad de atracción magnética de Mekanism` and `ticket de chunk entre dimensiones` are descriptive translations. Confirm in-game UI wording.
- **Repair Talisman**: `Irrompible (Unbreakable)` keeps the English component name in parentheses as in the source; config keys `jdte.repairTalisman`, `amountPerCycle`, `cycleInterval` and `energyPerDurability` are byte-for-byte.
- **Pattern goo and goo fluids**: `Gel de restauración de patrones` and `Escaleras con patrón` follow the glossary; `fluido de gel`, `fluido de gel luminiscente` and `Masa de gel` are generic/derived renderings. `Muestreador de bloques` and `Pincel de gel luminiscente` follow the glossary.
- **Upgrade labels in tables**: short labels (`Overclock`, `Underclock`, `Creativa`, `Capacidad`, `Fluidos`, `Mezcla en paralelo`, etc.) mirror the source's abbreviated column; the full glossary names are used in prose.
