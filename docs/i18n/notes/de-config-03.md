# de config-03 — human-review notes

Unit `config-03`; output `.i18n/out/de/config-03.json`. Self-check `node tools/i18n/checks.mjs de config-03` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Range Blocker modes follow existing German page wording: **Eindämmungsmodus** (围困), **Entmagnetisierungsmodus** (退磁), **Stummschaltungsmodus** (消音). Confirm these match the in-game mode names.
- `maxPendingWork` (greenhouse): the English in-source description “work debt” is rendered literally as **Arbeitsschuld** (“Maximal gespeicherte Arbeitsschuld pro Pflanzslot”). If a more idiomatic term is preferred, **Arbeitsrückstand** would be the alternative.
- `regularGrowthAcceleratorsAt8x`: “ordinary budding blocks” is rendered **gewöhnliche knospende Blöcke**; existing pages use **Muttergestein** for the mod's own blocks. Confirm the generic wording covers vanilla and modded budding blocks.
- **8x / 10 Ticks**, **100 / 100 / 10 %**, **0,1 / 5-fach**, **1 / 0**, **1-60** and all FE/mB values were preserved. In-source English descriptions were translated; `randomTick` is kept as written.
