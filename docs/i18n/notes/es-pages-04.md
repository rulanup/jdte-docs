# es pages-04 — review notes

Output: `.i18n/out/es/pages-04.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-04` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **AE2 Molecular Assembler** → `Ensamblador molecular` (used in the Grid acceleration section). It is not in the supplied glossary or official names file; the choice follows the common Spanish AE2 rendering.
- **Goo network interface labels** are functional translations and should be checked against the in-game es_ES UI: `nodo de convergencia` for 汇流节点; «Acelerar», «Heredar del mismo tipo», «Localizar», «Ingredientes de entrada», «Detección automática», «Por turnos», «Reparto equitativo», «Más cercano primero» and «Equilibrar existencias».
- **Ore blocks** use vanilla es_ES `mena` where the source names an ore: `mena de hierro` in the goo introduction. Some earlier Spanish units use `mineral de hierro` in running prose; harmonise across units if desired.
- **Derived names not in the glossary**: `bloque de ferricor`, `fluido polimórfico`, `fluido temporal` and `catalizador polimórfico` follow the glossary stems and decisions recorded in `es-pages-02.md` / `es-pages-03.md`.
- **Recipe/UI wording**: `cofres ocultos de las ruinas` for 遗城隐藏箱; `Mejora de overclock normal` for 普通超频; `plantilla` for 模板 in the creative-upgrade caveat.
