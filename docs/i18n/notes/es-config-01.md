# es config-01 — review notes

- Output: `.i18n/out/es/config-01.json`. Self-check: `node tools/i18n/checks.mjs es config-01` → PASS, 0 errors, 0 warnings.

## Item for human confirmation

- **`common/timeAccelerator.ultimateTimeWandBaseCostMultiplier.desc`** is English-only in the source: “Ultimate Time Wand base multiplier cost multiplier”. It is rendered as “Multiplicador de coste del multiplicador base del Bastón temporal supremo”. Confirm the intended UI wording, since the English comment is terse and could also be read as a cost multiplier applied to a base multiplier. The other English-only Ultimate Time Wand comments are unambiguous and were translated directly (mB, FE, ticks and fractional-cost settlement).

## Consistency choices (no action requested unless terminology changes)

- `overclock` / `underclock` remain gaming loanwords, matching the existing Spanish docs and `es-terms.md`.
- The three extended-tier Ultimate Time Wand names use the glossary item `Bastón temporal supremo`; `Mejora de overclock`, `Mejora creativa`, `Mejora de aceleración AE` and `Mejora de elaboración energética` use their exact glossary forms.
- Spanish decimal comma is used in prose (`0,2`, `1,0`) while the numeric values and units remain unchanged.
