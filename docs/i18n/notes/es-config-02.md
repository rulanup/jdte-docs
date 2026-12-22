# es config-02 — review notes

- Output: `.i18n/out/es/config-02.json`. Self-check: `node tools/i18n/checks.mjs es config-02` → PASS, 0 errors, 0 warnings.

## Items for human confirmation

- **`common/entitySuppressor.removeExistingEntities.desc`** is English-only in the source: “Periodically remove matching existing entities while Block Entities mode is active”. It is translated literally as “Elimina periódicamente las entidades existentes que coincidan mientras el modo de entidades de bloque esté activo”. This conflicts with the existing Spanish `logistics/entity-suppressor` page, which says `removeExistingEntities` acts in the “Impedir entidades” mode. Confirm the intended mode in the source; the translation follows the assigned config source.
- **`common/factoryPacker.maxUncompressedBytes.name`**: Chinese source says `包裹最大加载字节数`; rendered as `Bytes máximos del paquete al cargarse`. The key name suggests an uncompressed-size limit. Confirm whether the UI label should instead say `sin comprimir`; no desc was supplied.
- **`protectTamed`** is rendered `Proteger entidades domadas`, matching the existing `Supresor de entidades` docs. The existing `Bloqueador de alcance` page uses `domesticadas` for the same idea. Consider unifying the two page translations if a single term is preferred.

## Source-driven details retained

- `bioCrusherOutputSlotsPerCapacityUpgradeMultiplier.desc` keeps all Chinese figures: base 9 slots, default multiplier 2, and `+18` slots per upgrade. The English auxiliary omitted the `+18`.
- `blocksPerTick.desc` uses the word `cuatro` for the source word “four”; `maxAxis` and `maxVolume` keep `65` and `65536`; the server range keeps `1` to `60`.
- Item sender names use the glossary forms `Colocador de objetos avanzado/ampliado`; fluid senders use `Emisor de fluidos avanzado/ampliado`.
