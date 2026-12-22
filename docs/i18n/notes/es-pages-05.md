# es pages-05 — review notes

Output: `.i18n/out/es/pages-05.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-05` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **Portal gun family**: `puntos de portal` for 传送点, `fluido de portal` for 传送流体 and `proyectiles de portal` for 传送弹 are own renderings, consistent with the glossary name `Pistola de portales suprema`. Confirm against JDT's Spanish tooltip if one exists.
- **Smelter upgrade**: `Mejora: fundición de JDT` uses the external-material glossary target `Mejora: fundición` for `justdirethings:upgrade_smelter`; the Chinese source calls it JDT's original smelting upgrade.
- **Ore blocks**: `mena de hierro`, `mena de hierro de pizarra profunda`, `mena de oro del Nether` and `mena de cuarzo del Nether` use vanilla es_ES ore terminology (`mena`), not the supplied glossary (which has no ore entries). Align with earlier units if they use `mineral` in prose.
- **Derived names**: `bloque de ferricor`, `bloque de oro de blaze`, `bloque de celestigema`, `bloque de aleación Eclipse` and `Activador de pegamento` are composed from the glossary material stems and prior unit decisions.
- **Life Synthesis Vat**: `medios de cultivo` for 培养基, `fluido nutriente` for 养分流体 and `E/S automática` for 自动 I/O follow the register of earlier units. The tier labels keep the source's parenthetical English (`Planta (Plant)`, `Proteína (Protein)`, `Enriquecido (Enriched)`).
- **Mekanism integration**: `infusor químico` for Chemical Infuser and `mezclador de pigmentos` for Pigment Mixer are own renderings; confirm against the installed Mekanism es_ES language file.
- **Gel network cross-reference**: `conexiones del controlador` / `cableado` wording refers to the goo network controller; the detailed UI labels are in `es-pages-04.md`.
