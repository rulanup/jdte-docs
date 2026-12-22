# de pages-08 — human-review notes

Unit: `pages-08` (13 pages). Self-check: `node tools/i18n/checks.mjs de pages-08` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- AE/Glue terms: **Bindungs-Eingabeslot**, **AE2 Drahtloser Zugangspunkt** (aligned with earlier units), **Kleberblöcke** for 粘胶方块. The activator variants use the glossary names Einfacher/Fortgeschrittener/Erweiterter Kleber-Aktivator.
- Crystal Incubator: **AE2-Kristallwachstumsbeschleuniger** for AE2 crystal growth accelerators, **Muttergesteins-Cache**, **Lastspitzen**, **Operationsbudget**, **Aktivierungskosten**. These are technical renderings, not official AE2 strings.
- Crafting Pattern: **Probenfeld**, **Ergebnisfeld**, **Neuner-Raster**, **Rezept aufzeichnen**, **Schablone leeren**, **Ausgabepuffer**. The source table shorthand 时运/精准 was rendered with the glossary upgrade names **Glücks-Upgrade** / **Präzisions-Upgrade**.
- Misc: **Kleber-Aktivator** page title (glossary supplies the three tier names), **Brennstoff-Eimer**, **Raffinierverfahren**, **Blocklichtstärke**; **Fertig** and **Esc** are the proposed UI labels for the Warm Light Torch. **Mineralisiertes Gel** is used for 矿化凝胶, matching the earlier title Mineralisiertes Gel und Mineralien-Muttergestein.
- Vanilla/modded terms not all present in the supplied glossary: **Netherwarze**, **Kakaobohnen**, **Rote Bete**, **Sporenblüten**, **Vanilla-Glück**, **Vanilla-Behutsamkeit**, **Schmiedetisch**, **Werkbank**, **Amboss**, **Schmelzofen**, **Werfer**. Please spot-check these against the target language data.

## Numbers / formatting decisions
- German thousands dots and decimal commas are used (50.000 FE, 64.000 mB, 6.400.000, 0,5 mB, 1,5-Fache). All `**...**` pairs were verified to render as `<strong>` with `marked`.
- All placeholders (`{{LargeGreenhouse.INPUT_SLOTS}}` twice, `{{LargeGreenhouse.STRUCTURE_WORK_MULTIPLIER}}`, `{{example0}}`), code spans, links/anchors and table separators are preserved. No formula spans occur in this unit.
- `machines/life-extractor#功能`, `items/boss-essences#精华类型` remain heading-only empty bodies as in the source.
