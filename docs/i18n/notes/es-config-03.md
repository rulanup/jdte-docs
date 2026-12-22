# es config-03 — review notes

- Output: `.i18n/out/es/config-03.json`. Self-check: `node tools/i18n/checks.mjs es config-03` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **Item sender wording in `common/senderReceiver`**: the source labels are `物品发送器` (item sender), but the authoritative glossary and existing Spanish item pages render that family as `Colocador de objetos` (`Colocador de objetos avanzado`, `Colocador de objetos ampliado`). Those exact forms are used here. Fluid devices use `Emisor de fluidos avanzado/ampliado` and `Receptor de fluidos`. This follows the glossary but is worth a UI terminology check because `es-terms.md` already flags the `Colocador` versus `Emisor` choice.
- **`protectTamed`** is rendered `Proteger entidades domadas`, matching the existing `Supresor de entidades` docs; the existing `Bloqueador de alcance` page uses `domesticadas`. Consider unifying if desired.

## Source-driven details retained

- `repairTalisman.energyPerDurability.desc` keeps the source digit in `por cada 1 punto de durabilidad reparado` (Chinese `每修复 1 点耐久`), even though ordinary Spanish prose could omit it.
- `lifeExtractor.fluidPerHealth.desc` keeps `0,1` and the final `5`-times multiplier; `highHealthLossPercent.desc` keeps both `100` thresholds and default `10`.
- `crystalIncubator.regularGrowthAcceleratorsAt8x` keeps `8x`, `randomTick`, and `10 ticks`; the greenhouse tier percentage keeps `nivel 1`.
- The local singleplayer tooltips keep the `1` to `60` second range and explicitly state that they never modify dedicated or remote multiplayer servers.
