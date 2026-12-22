# de pages-07 — human-review notes

Unit: `pages-07` (12 pages). Self-check: `node tools/i18n/checks.mjs de pages-07` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- Clone feature UI/prose: **Einstiegskörper** (入门身体), **Klonterminal** (克隆终端), **Aufnahme-Panel** (录制面板), **Gedächtnischip**, **Klonkörper**, **Klon-Inventar**. Proposed UI labels: **Übernehmen** (接管), **Zurück zum Originalkörper** (回本体), **Aufnahme** (录制), **Zurückrufen** (回收), **Arbeitsmodule starten** (运行劳工模块). Check against the actual mod UI.
- Greenhouse/add-on terms: **Gewächshausmatrix** and **Gewächshausmatrix-Controller** (JDTE-Matrix), **Pflanzenvorlagen**, **Sporenblüten**, **Topfpflanzen**. `Gel-Flüssigkeits-Eimer` was avoided in the page title in favour of **Eimer für Gel-Flüssigkeiten**; individual bucket names follow the glossary.
- Creative Energy Cell toggles: **Sekundentransfer**, **Transferlimit ignorieren**; **Integer-Obergrenze** for the integer cap. **JDT-Portalflüssigkeit** follows the earlier Portalflüssigkeit decision; **Polymorphe Flüssigkeit**, **Wandelgel-Flüssigkeit** and **Felsmark-Gel-Flüssigkeit** follow the glossary/earlier units.
- Vanilla/modded terms not all present in the supplied glossary: **Sculk-Katalysator**, **Kakaobohnen**, **Rote Bete**, **Netherwarze**, **Sporenblüten**, **Behutsamkeit**, **Schmelzofen**, **Ofen**, **Werkbank**, **Amboss**, **Werfer**. Please spot-check the vanilla strings against the target Java Edition language data.

## Numbers / formatting decisions
- German thousands dots and decimal commas are used throughout (8.000 mB, 400.000 mB, 6.400.000, 0,1 %, 0,5 mB). Percent signs have a space; all `**...**` pairs were verified to render as `<strong>` with `marked`.
- Source code spans, URLs, anchor fragments, table separators, lists and the `{{example0}}` placeholder are unchanged. The four Han-containing formula spans are not in this unit.
- `config#修改前先确认文件` mentions a table below, although the source body only provides a bullet list of scopes. The German retains the source's reference to the table below; no table was added.
