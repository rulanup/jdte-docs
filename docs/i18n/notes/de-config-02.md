# de config-02 — human-review notes

Unit `config-02`; output `.i18n/out/de/config-02.json`. Self-check `node tools/i18n/checks.mjs de config-02` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Chinese was treated as authoritative where the English reference differs: `disabledBlocks` keeps only the Chinese rule (no extra example); `showFumoDolls` uses the glossary names **Xingye-Fumo, Yunyouwan-Fumo, Maiqilin-Fumo**; `disabledRecipes` keeps `greenhouse` and `greenhouse/wheat` verbatim.
- `transferBudgetPerTick` and `meExtractionLimitPerTick` are labelled **pro Vorgang**, following the Chinese “每次操作” and existing page wording, although the keys contain `PerTick`. Confirm that the labels match the actual in-game behavior.
- Technical prose choices not in the glossary: **Wurzelentitäten / Bäume ihrer Passagiere**, **Verschiebe-Hooks**, **ME-Entnahmelimit**, **Scheduler-Lauf**, **Nicht-Luft-Block**. Check these against the author's preferred UI wording.
- In-source English descriptions (e.g. `blocksPerTick`, `maxAxis`, `maxVolume`, `timeFluidPerBatch`, `playerChargeMaxCallsPerItem`) were translated in full; word numerals such as “four times” became **Vierfache**, without adding digits.
