# de pages-09 — human-review notes

Unit: `pages-09` (13 pages). Self-check: `node tools/i18n/checks.mjs de pages-09` → PASS, 0 errors, 0 warnings.

## Terms not covered by the glossary (own renderings — please confirm)
- Entity Accelerator: **Geister-Spawn-Eier** for ghost spawn eggs; **KI- und Bewegungsunterdrückung**, **Kollisionsschub**, **Vermehrungs-Abklingzeit**, **Trankeffekte**. Upgrade names follow the glossary.
- Bio Factory: **Kulturflüssigkeit** for 培养流体, **Blütenflüssigkeit** for Productive Bees flowering fluid, **Produktivitätsgen**, **Fortgeschrittene Bienenstöcke** for Advanced Beehives, **Honigwabenblöcke**, **Panda-Schleimbälle**, **Katzengeschenke**, **Froschlichter**, **Ziegenhörner**, **Verdächtige Suppe**, **Lebensflüssigkeits-Honigwaben**. Please check the vanilla item names and the Productive Bees terms against the actual game/mod strings.
- Energy Transmitter: **Fusionsinjektor** for 聚合注入器 (Draconic Evolution), **Energie-Disks**, **NBT abgleichen** and **Spieler-Schaltfläche** as proposed UI labels, **Integer-Obergrenze**, **Kreativmodus-Administrator**. `IFusionInjector`, `jdte.advancedEnergyTransmitter` and all numeric budgets are unchanged.
- Glow Goo / goo fluid: **Leuchtbeschichtung**, **Gelansammlung**, **Leuchtgel-Versuchstisch**, **Leuchtgelschichten**, **Katalysatorrinne**. The `fluids/goo` title is **Mineralisierung und JDT-Gel-Flüssigkeiten**, consistent with the visible links in pages-07/pages-08.
- Ruin proper names are own renderings: **Zersplittertes Konservatorium** (破穹培养院), **Gel-Schmelzwerk** (熔胶铸炉), **Phasen-Orrery** (折相星仪). Other ruin terms: **Absetzbecken**, **Wartungstruhe**, **Musterwerkstatt**, **Anzuchtregale**, **Begrenzungsbox**, **Gelstropfen**, **Rauchtürme**, **Vorheizöfen**, **Test-Gezeitenschleusen**, **Sternringe**, **Gelkern**, **Kristallpodeste**, **Aussichtsplattformen**. Please confirm the names with the author or in-game language data.
- Vanilla terms used in prose: **Antiker Schutt**, **Steinziegel**, **Netherwarze**, **Lava**, **Phasentüren**, **Gezeitenschleusen**, **Froschlichter**, **Ziegenhörner**, **Verdächtige Suppe**, **Schneebälle**, **Honigwaben**.

## Numbers / formatting decisions
- German thousands dots and decimal commas are used (2.000.000.000 FE, 268.435.456 FE, 1.000.000 mB, 12.000 Spielticks, 55 %, 0,5 mB). All `**...**` pairs were verified to render as `<strong>` with `marked`.
- All code spans (including `X`, `X - 1`, `1 + Σ(Xᵢ - 1)`, `IGridTickable`, `LivingEntity`, `IFusionInjector`, tags, loot/structure paths and commands), links/anchors and table separators are preserved exactly.
- The ruins intro says both ruins (两座遗城) have the long stairs, while three dimensional variants are described; German follows the source wording **In beiden Ruinen**. The source percentages and the order vollständig / teilweise / unbesetzt are preserved.
