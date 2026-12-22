# es pages-02 — review notes

Output: `.i18n/out/es/pages-02.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-02` → PASS, 0 errors, 0 warnings.

## Non-glossary terms and choices for human confirmation

- **矿化凝胶** → `gel mineralizado` (generic category in link text, matching pages-01). **原始煤炭** → `carbón primigenio`, the same JDT tier written 原初煤炭 in pages-01.
- **神秘农业** → `Mystical Agriculture`; **Applied Flux**, `AE2`, `NeoForge`, `EMI`, `JEI` and `FTB Ultimine` are kept as proper names.
- **凝胶工程遗城** → `ruinas de ingeniería del gel`; **遗城试验田** → `parcelas de prueba de las ruinas`; **克隆体** → `clon`.
- **源水** → `agua fuente`; `FluidDrop` is retained as the mechanic name. **自动 I/O** → `E/S automática`.
- **时间流体** → `fluido temporal`; **生命流体** → glossary `Fluido vital`.
- **Módulo de cosecha para clones** for **采集模块** follows the glossary `harvest_module`; **Cámara de clonación** for **克隆培育舱** follows `clone_chamber`.
- **普通温室** → `Invernadero normal`; **大型温室** → `Gran invernadero`; **高级版/顶级版** of conversion cards → `avanzada` / `suprema`.
- Vanilla mob/product names follow standard es_ES forms (`Vaca`, `Oveja`, `Gallina`, `verruga del Nether`, `bayas dulces`, `caña de azúcar`, `bambú`).
- Note: `machines/gel-generator` uses **carbón primigenio** in the Fortune list; if JDT's official Spanish raw-coal name differs, update it here and in pages-01/03 together.
