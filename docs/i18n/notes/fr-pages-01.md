# fr — pages-01 review notes

- Output: `.i18n/out/fr/pages-01.json` (12 pages). Required check: PASS pages-01, 0 errors, 0 warnings.
- Terminology authority: followed `.i18n/glossary/fr.md` and the verified vanilla names recorded in `fr-terms.md` (for example `Alambic`, `Fourneau`, `Établi`, `Toucher de soie`, `Fortune`, `Butin`, `Tranchant`) rather than the illustrative forms in the translation brief.
- Recurring own rendering: JDT Time Fluid → `Fluide temporel` (capitalized as a named fluid), used consistently with later units. Human review may confirm the preferred in-game French capitalization.
- `linking` in the AE crafting read upgrade intro is kept as the literal slot label from the source; confirm it matches the French AE2 UI if that slot name is localized.
- Non-glossary JDT fuel-block names in `goo/catalyzed-coal`: `Bloc de charbon primordial` (原初煤炭块), `Bloc de braise de Blaze` (烈焰烬质块), `Bloc de charbon de flamme du vide` (虚炎煤炭块), `Bloc de braise d'éclipse` (蚀空烬质块). These are composed from the glossary stems for the JDT items; only the JDTE fuel-block names themselves are listed in the glossary.
- Potion-brewer formula spans were localized inside the backticks as `coût en fluide de la Baguette temporelle JDT × 2 ÷ 3`, `coût = coût complet de 400 ticks × ticks économisés ÷ 400`, and `256 × coût en fluide de la Baguette temporelle JDT ÷ 384`. Operators, numbers and the variable-free wording were preserved; `1 tick` and all technical spans are byte-for-byte unchanged.
