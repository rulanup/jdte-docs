# es pages-01 — review notes

Output: `.i18n/out/es/pages-01.json` (12 pages). Self-check: `node tools/i18n/checks.mjs es pages-01` → PASS, 0 errors, 0 warnings.

## Non-glossary terms and choices for human confirmation

- **矿化凝胶** → `gel mineralizado` (generic category in link text; individual tier names follow the glossary).
- **原初煤炭** / **原始煤炭** → `carbón primigenio` (same JDT coal tier; the same rendering is reused in pages-02 and pages-03). The block is `Bloque de carbón primigenio`.
- **蚀空烬质** → `Ascua de Eclipse`; derived block `Bloque de ascua de Eclipse`. The non-glossary fuel blocks were composed from the glossary material names: `Bloque de ascua de blaze`, `Bloque de carbón de llama del vacío`, `Bloque de ascua escarlata`, `Bloque de carbón de corona estelar`, `Bloque de ascua de eclipse crepuscular`.
- **时间流体** → `fluido temporal` (base name taken from the glossary entry `Catalizador de fluido temporal`); used consistently across the three units. **经验流体** is handled in pages-03 as `fluido de experiencia`.
- **催化煤炭** → `Carbón catalizado`; link text **燃液精炼** → `Refinado de carburante`; **粗煤簇** → `cúmulo de carbón en bruto`.
- **锤击** / **连锁砍树** → `Martillo` / `Tala en cadena` (ability names; confirm against the Spanish in-game tooltips).
- Example potion chain **水瓶 -> 粗制药水 -> 强化药水 -> 延长药水** → `frasco de agua -> poción rudimentaria -> poción reforzada -> poción prolongada`. The three potion names are functional renderings, not verified official es_ES strings.
- Vanilla enchantment names use `Fortuna` and `Toque de seda`; `Botín` and `Filo` are used in later units.
- **Modes of the lightning rod**: `Overclock` / `Overclock supremo` are kept as gaming loanwords, matching the glossary's `Mejora de overclock suprema`.
