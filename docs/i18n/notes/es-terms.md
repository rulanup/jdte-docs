# Spanish (es-ES) terminology notes

Scope: `.i18n/out/es/names.json` (238 entries) and `.i18n/out/es/materials.json` (118 entries). Target: Minecraft Java Edition 1.21.1, Spanish (Spain) reference, neutral peninsular wording understandable across the Spanish-speaking community. Item names are noun phrases in sentence case; acronyms and registered IDs are unchanged; no digits or tier labels were added.

## Official sources used

- **AE2, 6 material entries:** copied verbatim from the supplied `.i18n/official/es.json` (official AE2 es_ES names). The unaccented spelling `Procesador de Calculo` is retained exactly as supplied; `ME Bus de Exportación`, `ME Bus de Importación`, `Proveedor de Patrones ME`, `Tarjeta de Aceleración` and `Receptor Inalámbrico` are likewise official forms.
- **Vanilla Minecraft Java Edition 1.21.1 es_ES, 66 material entries:** the item/block names were checked against the vanilla `assets/minecraft/lang/es_es.json` strings in the `InventivetalentDev/minecraft-assets` repository, branch `1.21.1` (raw.githubusercontent.com). This is a community mirror of the game assets, not a Mojang-hosted citation. Mojang's piston-meta version/asset metadata was used only to confirm the 1.21.1 version and asset pointer; the text values below were read from the mirror. The mirror spellings are not silently presented as directly retrieved from a Mojang URL.
- **Just Dire Things / Just Dyna Things:** no official Spanish localization was supplied. English official JDT names were used only to disambiguate the Simplified Chinese source; the Spanish forms are our own renderings. **Just Dyna Things** has one entry here, sharing the JDT `Eclipse Alloy` stem.
- **Mystical Agriculture:** no official Spanish localization was supplied or consulted; its three entries are our own renderings from the Chinese semantic source.

## House forms required by the brief versus the consulted vanilla mirror

These four vanilla entries follow the forms explicitly requested for this site; they are the first items to confirm against the runtime version, because the consulted 1.21.1 mirror uses different spelling/capitalization. The other 62 vanilla entries match the mirror verbatim.

| Material ID | Form used here | Consulted mirror showed |
|---|---|---|
| `minecraft:blaze_rod` | Varilla de blaze | Vara de blaze |
| `minecraft:hopper` | Embudo | Tolva |
| `minecraft:ender_pearl` | Perla de Ender | Perla de ender |
| `minecraft:ender_eye` | Ojo de Ender | Ojo de ender |

The first three follow the brief's examples directly. `Ojo de Ender` is aligned by analogy with the brief's `Perla de Ender` capitalization; the brief did not name that item explicitly. `minecraft:wheat` uses the item string `Trigo`, not the crop-block string.

## Own-rendering conventions

- **Upgrade** (upgrade morpheme) -> `Mejora`; `Upgrade Storage` -> `Almacén de mejoras` (a portable case; alternative review term: `Estuche de mejoras`). `Extended Upgrade` is the legacy conversion card: `Mejora de ampliación`.
- **Tiers:** basic -> `básico/a`; advanced -> `avanzado/a`; extended -> `ampliado/a`; ultimate -> `supremo/a`; large -> `gran`. Where the Chinese source names both extended and advanced, both are kept postnominally: `avanzado/a ampliado/a` (for example `Acelerador temporal avanzado ampliado`, `Clicador avanzado ampliado`). `extended_entity_accelerator`, `extended_generator`, etc. have only the extended modifier in the source and therefore only `ampliado/a`.
- **Modifier order:** `[head noun] + [de complement] + [avanzado/a] + [ampliado/a]`; ultimate is `supremo/a` at the end of the upgrade name. Gender and number agree with the head noun.
- **Upgrade names:** `overclock` and `underclock` are kept as established gaming loanwords (`Mejora de overclock`, `Mejora de underclock`); alternatives are `sobrefrecuencia` / `subfrecuencia`. `Looting`, `Sharpness` and `Fortune` use the official enchantment words shown by the vanilla language data: `botín`, `filo`, `fortuna`. `Energy Brewing Upgrade` is rendered functionally as `Mejora de elaboración energética`; `Mixing Parallel Upgrade` as `Mejora de mezcla en paralelo`.
- **Machines:** `Trituradora biológica`, `Extractor biológico`, `Generador de gel`, `Activador de pegamento`, `Estabilizador de fluidos`, `Mezclador de fluidos`, `Máquina de infusión`, `Elaborador de pociones`, `Fabricador de botín`, `Extractor de vida`, `Criador de vida`, `Cuba de síntesis de vida`, `Incubadora de cristales`, `Fábrica biológica`, `Empaquetadora de fábrica`, `Pararrayos cargado`, `Acelerador temporal`, `Congelador temporal`, `Multiherramienta temporal`, `Bastón temporal`, `Pistola de portales`.
- **Goo family:** goo -> `gel`. Named varieties: Rockmarrow -> `médula rocosa`; Embercalyx -> `cáliz de ascuas`; Starpendant -> `estrella colgante`; Dusktide -> `marea crepuscular`; Primogel -> `gel primigenio`; Blazebloom -> `flor de blaze`; VoidShimmer -> `resplandor del vacío`; Shadowpulse -> `pulso sombrío`. Special varieties: Life -> `gel vital`; Pattern -> `gel de patrones`; Pattern Restore -> `gel de restauración de patrones`; Morph -> `gel de formas`; Terrain -> `gel de terreno`; Glow -> `gel luminiscente`; Parasitic -> `gel parasitario`. Soil -> `Tierra de gel de ...`; fluid -> `Fluido de gel de ...`; bucket -> `Cubo de fluido de gel de ...`. `Gel Generator` is `Generador de gel`; the overlap with goo is intentional and follows the Chinese source.
- **Metals and fuels:** Rockvein Iron -> `hierro de veta rocosa`; Ashbloom Gold -> `oro de flor de ceniza`; Starprism -> `prisma estelar`; Tide-Etched Alloy -> `aleación grabada por la marea`; Flintvein Coal -> `carbón de veta de pedernal`; Scarlet Ember -> `ascua escarlata`; Starcrown Coal -> `carbón de corona estelar`; Dusk Eclipse Ember -> `ascua de eclipse crepuscular`. Liquid fuel -> `carburante`; raw -> `en bruto`; ingot -> `Lingote de ...`; block -> `Bloque de ...`. Metallic raw clusters named as clusters in the Chinese source use `Cúmulo de ... en bruto`; raw coal/ember names do not add a cluster noun because the Chinese values do not name one. Unrefined liquid fuel names put `sin refinar` after the fuel name.
- **JDT coinages:** Ferricore -> `ferricor` (adapted coined metal, `Lingote de ferricor`); Celestigem -> `celestigema` (`Bloque de celestigema`, `Plantilla: celestigema`); Blazegold -> `oro de blaze`; Eclipse Alloy -> `aleación Eclipse`; Blaze Ember -> `ascua de blaze`; Voidflame Coal -> `carbón de llama del vacío`. `Paxel` is retained as the established modded-tool loanword. `Clicador` is the agent noun for the Clicker machines.
- **Life and clones:** Life Fluid -> `fluido vital`; Life Apple -> `Manzana vital`; Life Goo -> `gel vital`. Clone terms use `clonación` / `clones`: `Módulo de clonación`, `Cámara de clonación`, `Estación de soporte vital para clones`, and `Módulo de ... para clones`.
- **Source-language discipline:** where Chinese and English titles differ, the Chinese value controlled. For example the item-sender entries literally use the Chinese 'item placer' noun, hence `Colocador de objetos`; see the review note below. The JDT official `Dropper` is mapped to vanilla `Soltador`; `Dyna` is represented only by its solar-panel entry.

## Top uncertainties for human review

1. **Vanilla house forms (4):** `Varilla de blaze`, `Embudo`, `Perla de Ender`, `Ojo de Ender` differ from the consulted mirror; see the table above. Decide whether the site wants the brief's forms or the exact strings of the runtime jar.
2. **Item senders versus item placers:** `basic/advanced/extended_item_sender` are rendered `Colocador de objetos ...` from the Chinese source's placer wording. The English official names and documented function are *Item Sender*, and the fluid siblings are `Emisor de fluidos`. A player-facing terminology review should decide whether to keep the literal Chinese-based `Colocador` or switch the whole item family to `Emisor de objetos`.
3. **Stacked tier modifiers:** `avanzado/a ampliado/a` is transparent and consistent but long in UI (especially `Acelerador temporal avanzado ampliado`, `Recolector de fluidos avanzado ampliado`, `Intercambiador de bloques avanzado ampliado`). Confirm readability or choose a shorter extended-tier convention across all items.
4. **Invented goo names:** `médula rocosa`, `cáliz de ascuas`, `estrella colgante`, `marea crepuscular`, `primigenio`, `flor de blaze`, `resplandor del vacío`, `pulso sombrío`, `gel de formas`, `gel de patrones` are evocative own translations with no official Spanish precedent. In particular `flor de blaze` (Blazebloom), `gel de formas` (Morph Goo) and `gel de restauración de patrones` (Pattern Restore Goo) are the most likely to receive alternative proposals.
5. **Invented metal/alloy names:** `ferricor`, `celestigema`, `oro de blaze`, `aleación Eclipse`, `hierro de veta rocosa`, `oro de flor de ceniza`, `prisma estelar`, `aleación grabada por la marea`, `ascua escarlata`, `ascua de blaze`, `ascua de eclipse crepuscular`, `carbón de corona estelar`, `carbón de llama del vacío`. Confirm whether to adapt/translate the JDT coinages or retain more English proper-name forms such as Ferricore/Celestigem/Blazegold in running prose.
6. **Fuel and fluid vocabulary:** `carburante` for the liquid-fuel family (alternatives: `combustible líquido`, `combustible`) and `Cubo de fluido de gel de ...` for the bucket family (correct but long). `Cristal temporal` for Time Crystal versus gem words `celestigema` / `prisma estelar` follows the distinct source words.
7. **Function-sensitive names:** `Cuba de síntesis de vida` (Life Synthesis Vat; a vat/tank, not a literal cabin), `Criador de vida` (Life Breeder), `Almacén de mejoras` (portable upgrade case), `Estudio mineral` (Mineral Survey document), `Elaborador de pociones` (Advanced Potion Brewer), `Multiherramienta temporal` (Time Multitool), `Terminal de gel portátil` (Goo Terminal; portable is explicit in Chinese), `Fabricador de botín` (Loot Fabricator) and `Empaquetadora de fábrica` (Factory Packer) are plausible but have no official Spanish confirmation.
8. **Boss spawn eggs and collectibles:** `Huevo de invocación de Wither` / `Huevo de invocación de Enderdragón` are noun phrases built for these JDTE items; vanilla es_ES displays spawn eggs as verb phrases (`Generar Wither`, `Generar Enderdragón`). `Fumo de Xingye`, `Fumo de Yunyouwan`, `Fumo de Maiqilin` keep romanized proper names from the official English auxiliary; confirm preferred capitalization/transliteration of the creator names.
9. **Mystical Agriculture (3):** `Esencia inferior`, `Base de semilla de prosperidad`, `Fragmento de cristal de prosperidad` are unverified own renderings; check against the Spanish pack localization preferred by the project. `Paxel`, `Clicador`, `overclock` and `underclock` are deliberate modded/gaming loanwords.

## Human-review list: every entry without a verified official Spanish name

All 238 `names.json` entries are original JDTE item names with no official localization. The following inventory records the current rendering of each for review.

### Names: upgrades (32)

| Key | Current Spanish rendering |
|---|---|
| `capacity_upgrade` | Mejora de capacidad |
| `ultimate_capacity_upgrade` | Mejora de capacidad suprema |
| `overclock_upgrade` | Mejora de overclock |
| `ultimate_overclock_upgrade` | Mejora de overclock suprema |
| `underclock_upgrade` | Mejora de underclock |
| `fluid_upgrade` | Mejora de fluidos |
| `fluid_storage_upgrade` | Mejora de almacenamiento de fluidos |
| `generator_upgrade` | Mejora de generador |
| `range_upgrade` | Mejora de alcance |
| `filter_upgrade` | Mejora de filtro |
| `creative_upgrade` | Mejora creativa |
| `fortune_upgrade` | Mejora de fortuna |
| `precision_upgrade` | Mejora de precisión |
| `ae_acceleration_upgrade` | Mejora de aceleración AE |
| `ae_crafting_read_upgrade` | Mejora de lectura de fabricación AE |
| `ae_output_upgrade` | Mejora de salida AE |
| `advanced_ae_output_upgrade` | Mejora de salida AE avanzada |
| `ae_extraction_upgrade` | Mejora de extracción AE |
| `entity_acceleration_upgrade` | Mejora de aceleración de entidades |
| `essence_conversion_upgrade` | Mejora de conversión de esencia |
| `seed_conversion_upgrade` | Mejora de conversión de semillas |
| `looting_upgrade` | Mejora de botín |
| `sharpness_upgrade` | Mejora de filo |
| `energy_brewing_upgrade` | Mejora de elaboración energética |
| `energy_overload_upgrade` | Mejora de sobrecarga de energía |
| `upgrade_storage` | Almacén de mejoras |
| `advanced_upgrade_storage` | Almacén de mejoras avanzado |
| `thunderstorm_upgrade` | Mejora de tormenta eléctrica |
| `mixing_upgrade` | Mejora de mezcla en paralelo |
| `ultimate_mixing_parallel_upgrade` | Mejora de mezcla en paralelo suprema |
| `advanced_essence_conversion_upgrade` | Mejora de conversión de esencia avanzada |
| `ultimate_essence_conversion_upgrade` | Mejora de conversión de esencia suprema |

### Names: accelerators, solar panels and production machines (41)

| Key | Current Spanish rendering |
|---|---|
| `basic_time_accelerator` | Acelerador temporal básico |
| `advanced_time_accelerator` | Acelerador temporal avanzado |
| `extended_time_accelerator` | Acelerador temporal avanzado ampliado |
| `advanced_entity_accelerator` | Acelerador de entidades avanzado |
| `extended_entity_accelerator` | Acelerador de entidades ampliado |
| `time_freezer` | Congelador temporal |
| `extended_time_freezer` | Congelador temporal ampliado |
| `concentrated_solar_panel` | Panel solar concentrado |
| `singularity_solar_panel` | Panel solar de singularidad |
| `stellar_fusion_solar_panel` | Panel solar de fusión estelar |
| `dimensional_collapse_solar_panel` | Panel solar de colapso dimensional |
| `creative_solar_panel` | Panel solar creativo |
| `advanced_bio_crusher` | Trituradora biológica avanzada |
| `extended_bio_crusher` | Trituradora biológica ampliada |
| `advanced_bio_extractor` | Extractor biológico avanzado |
| `extended_bio_extractor` | Extractor biológico ampliado |
| `advanced_gel_generator` | Generador de gel avanzado |
| `extended_gel_generator` | Generador de gel ampliado |
| `basic_glue_activator` | Activador de pegamento básico |
| `advanced_glue_activator` | Activador de pegamento avanzado |
| `extended_glue_activator` | Activador de pegamento ampliado |
| `basic_fluid_stabilizer` | Estabilizador de fluidos básico |
| `advanced_fluid_stabilizer` | Estabilizador de fluidos avanzado |
| `extended_fluid_stabilizer` | Estabilizador de fluidos ampliado |
| `advanced_fluid_mixer` | Mezclador de fluidos avanzado |
| `extended_fluid_mixer` | Mezclador de fluidos ampliado |
| `advanced_infusion_machine` | Máquina de infusión avanzada |
| `extended_infusion_machine` | Máquina de infusión ampliada |
| `advanced_potion_brewer` | Elaborador de pociones avanzado |
| `loot_fabricator` | Fabricador de botín |
| `advanced_life_extractor` | Extractor de vida avanzado |
| `extended_life_extractor` | Extractor de vida ampliado |
| `life_breeder` | Criador de vida |
| `life_synthesis_vat` | Cuba de síntesis de vida |
| `greenhouse` | Invernadero |
| `large_greenhouse` | Gran invernadero |
| `mineral_extractor` | Extractor de minerales |
| `large_mineral_extractor` | Gran extractor de minerales |
| `bio_factory` | Fábrica biológica |
| `crystal_incubator` | Incubadora de cristales |
| `charged_lightning_rod` | Pararrayos cargado |

### Names: extended and legacy items (12)

| Key | Current Spanish rendering |
|---|---|
| `extended_clicker` | Clicador avanzado ampliado |
| `extended_generator` | Generador de carbón ampliado |
| `extended_experience_holder` | Almacén de experiencia ampliado |
| `extended_fluid_generator` | Generador de carburante ampliado |
| `extended_block_breaker` | Rompebloques avanzado ampliado |
| `extended_block_placer` | Colocador de bloques avanzado ampliado |
| `extended_block_swapper` | Intercambiador de bloques avanzado ampliado |
| `extended_dropper` | Soltador avanzado ampliado |
| `extended_sensor` | Sensor avanzado ampliado |
| `extended_fluid_collector` | Recolector de fluidos avanzado ampliado |
| `extended_fluid_placer` | Colocador de fluidos avanzado ampliado |
| `extended_upgrade` | Mejora de ampliación |

### Names: logistics, tools and portable containers (29)

| Key | Current Spanish rendering |
|---|---|
| `basic_item_sender` | Colocador de objetos básico |
| `advanced_item_sender` | Colocador de objetos avanzado |
| `extended_item_sender` | Colocador de objetos ampliado |
| `basic_item_receiver` | Receptor de objetos básico |
| `advanced_item_receiver` | Receptor de objetos avanzado |
| `extended_item_receiver` | Receptor de objetos ampliado |
| `basic_fluid_sender` | Emisor de fluidos básico |
| `advanced_fluid_sender` | Emisor de fluidos avanzado |
| `extended_fluid_sender` | Emisor de fluidos ampliado |
| `basic_fluid_receiver` | Receptor de fluidos básico |
| `advanced_fluid_receiver` | Receptor de fluidos avanzado |
| `extended_fluid_receiver` | Receptor de fluidos ampliado |
| `advanced_item_collector` | Recolector de objetos avanzado |
| `advanced_energy_transmitter` | Transmisor de energía avanzado |
| `factory_packer` | Empaquetadora de fábrica |
| `entity_suppressor` | Supresor de entidades |
| `range_blocker` | Bloqueador de alcance |
| `creative_energy_cell` | Celda de energía creativa |
| `eclipsealloy_wrench` | Llave inglesa de aleación Eclipse |
| `advanced_machine_settings_copier` | Copiador de configuración de máquinas avanzado |
| `ultimate_time_wand` | Bastón temporal supremo |
| `time_multitool` | Multiherramienta temporal |
| `ultimate_portal_gun` | Pistola de portales suprema |
| `big_fluid_tank` | Gran tanque de fluidos |
| `large_fuel_canister` | Gran bidón de combustible |
| `large_pocket_generator` | Gran generador portátil |
| `large_potion_canister` | Gran frasco de pociones |
| `mineral_survey` | Estudio mineral |
| `crafting_pattern` | Patrón de fabricación |

### Names: catalysts, essences, collectibles and journal (14)

| Key | Current Spanish rendering |
|---|---|
| `time_fluid_catalyst` | Catalizador de fluido temporal |
| `life_apple` | Manzana vital |
| `life_fluid_bucket` | Cubo de fluido vital |
| `wither_essence` | Esencia de Wither |
| `ender_dragon_essence` | Esencia de Enderdragón |
| `elder_guardian_essence` | Esencia de guardián anciano |
| `wither_spawn_egg` | Huevo de invocación de Wither |
| `ender_dragon_spawn_egg` | Huevo de invocación de Enderdragón |
| `repair_talisman` | Talismán de reparación |
| `factory_package` | Paquete de fábrica |
| `xingye_fumo` | Fumo de Xingye |
| `cainiaoyo_fumo` | Fumo de Yunyouwan |
| `maiqilin_fumo` | Fumo de Maiqilin |
| `engineering_journal` | Cuaderno de ingeniería del gel |

### Names: goo, ores, alloys and fuels (45)

| Key | Current Spanish rendering |
|---|---|
| `rockmarrow_goo` | Gel de médula rocosa |
| `embercalyx_goo` | Gel de cáliz de ascuas |
| `starpendant_goo` | Gel de estrella colgante |
| `dusktide_goo` | Gel de marea crepuscular |
| `mineral_mother_rock` | Roca madre mineral |
| `raw_rockvein_iron_cluster` | Cúmulo de hierro de veta rocosa en bruto |
| `raw_rockvein_iron` | Hierro de veta rocosa en bruto |
| `rockvein_iron_ingot` | Lingote de hierro de veta rocosa |
| `rockvein_iron_block` | Bloque de hierro de veta rocosa |
| `raw_ashbloom_gold_cluster` | Cúmulo de oro de flor de ceniza en bruto |
| `raw_ashbloom_gold` | Oro de flor de ceniza en bruto |
| `ashbloom_gold_ingot` | Lingote de oro de flor de ceniza |
| `ashbloom_gold_block` | Bloque de oro de flor de ceniza |
| `raw_starprism_cluster` | Cúmulo de prisma estelar en bruto |
| `raw_starprism` | Prisma estelar en bruto |
| `starprism_ingot` | Lingote de prisma estelar |
| `starprism_block` | Bloque de prisma estelar |
| `raw_tide_etched_alloy_cluster` | Cúmulo de aleación grabada por la marea en bruto |
| `raw_tide_etched_alloy` | Aleación grabada por la marea en bruto |
| `tide_etched_alloy_ingot` | Lingote de aleación grabada por la marea |
| `tide_etched_alloy_block` | Bloque de aleación grabada por la marea |
| `rockmarrow_soil` | Tierra de gel de médula rocosa |
| `embercalyx_soil` | Tierra de gel de cáliz de ascuas |
| `starpendant_soil` | Tierra de gel de estrella colgante |
| `dusktide_soil` | Tierra de gel de marea crepuscular |
| `flintvein_coal` | Carbón de veta de pedernal |
| `raw_flintvein_coal_cluster` | Carbón de veta de pedernal en bruto |
| `flintvein_coal_block` | Bloque de carbón de veta de pedernal |
| `scarlet_ember` | Ascua escarlata |
| `raw_scarlet_ember_cluster` | Ascua escarlata en bruto |
| `scarlet_ember_block` | Bloque de ascua escarlata |
| `starcrown_coal` | Carbón de corona estelar |
| `raw_starcrown_coal_cluster` | Carbón de corona estelar en bruto |
| `starcrown_coal_block` | Bloque de carbón de corona estelar |
| `dusk_eclipse_ember` | Ascua de eclipse crepuscular |
| `raw_dusk_eclipse_ember_cluster` | Ascua de eclipse crepuscular en bruto |
| `dusk_eclipse_ember_block` | Bloque de ascua de eclipse crepuscular |
| `dusk_eclipse_fuel_bucket` | Cubo de carburante de eclipse crepuscular |
| `flintvein_fuel_bucket` | Cubo de carburante de veta de pedernal |
| `scarlet_fuel_bucket` | Cubo de carburante escarlata |
| `starcrown_fuel_bucket` | Cubo de carburante de corona estelar |
| `unrefined_dusk_eclipse_fuel_bucket` | Cubo de carburante de eclipse crepuscular sin refinar |
| `unrefined_flintvein_fuel_bucket` | Cubo de carburante de veta de pedernal sin refinar |
| `unrefined_scarlet_fuel_bucket` | Cubo de carburante escarlata sin refinar |
| `unrefined_starcrown_fuel_bucket` | Cubo de carburante de corona estelar sin refinar |

### Names: special goo, networks, clones and modules (41)

| Key | Current Spanish rendering |
|---|---|
| `bio_mother_rock` | Roca madre biológica |
| `life_goo` | Gel vital |
| `block_sampler` | Muestreador de bloques |
| `pattern_goo` | Gel de patrones |
| `pattern_restore_goo` | Gel de restauración de patrones |
| `sampled_stairs` | Escaleras con patrón |
| `morph_goo` | Gel de formas |
| `phase_block` | Bloque de fase |
| `tide_gate` | Compuerta de marea |
| `terrain_goo` | Gel de terreno |
| `glow_goo` | Gel luminiscente |
| `glow_goo_brush` | Pincel de gel luminiscente |
| `warm_light_torch` | Antorcha de luz cálida |
| `blazebloom_goo_fluid_bucket` | Cubo de fluido de gel de flor de blaze |
| `dusktide_goo_fluid_bucket` | Cubo de fluido de gel de marea crepuscular |
| `embercalyx_goo_fluid_bucket` | Cubo de fluido de gel de cáliz de ascuas |
| `glow_goo_fluid_bucket` | Cubo de fluido de gel luminiscente |
| `life_goo_fluid_bucket` | Cubo de fluido de gel vital |
| `morph_goo_fluid_bucket` | Cubo de fluido de gel de formas |
| `parasitic_goo_fluid_bucket` | Cubo de fluido de gel parasitario |
| `pattern_goo_fluid_bucket` | Cubo de fluido de gel de patrones |
| `pattern_restore_goo_fluid_bucket` | Cubo de fluido de gel de restauración de patrones |
| `primogel_goo_fluid_bucket` | Cubo de fluido de gel primigenio |
| `rockmarrow_goo_fluid_bucket` | Cubo de fluido de gel de médula rocosa |
| `shadowpulse_goo_fluid_bucket` | Cubo de fluido de gel de pulso sombrío |
| `starpendant_goo_fluid_bucket` | Cubo de fluido de gel de estrella colgante |
| `terrain_goo_fluid_bucket` | Cubo de fluido de gel de terreno |
| `voidshimmer_goo_fluid_bucket` | Cubo de fluido de gel de resplandor del vacío |
| `parasitic_goo` | Gel parasitario |
| `goo_brush` | Pincel de gel parasitario |
| `goo_controller` | Controlador de red de gel |
| `goo_terminal` | Terminal de gel portátil |
| `player_clone_module` | Módulo de clonación |
| `clone_chamber` | Cámara de clonación |
| `consciousness_core` | Núcleo de conciencia |
| `advanced_consciousness_core` | Núcleo de conciencia avanzado |
| `clone_life_support` | Estación de soporte vital para clones |
| `memory_chip` | Chip de memoria |
| `life_support_module` | Módulo de soporte vital para clones |
| `harvest_module` | Módulo de cosecha para clones |
| `recovery_module` | Módulo de recuperación para clones |

### Names: fluids and liquid fuels (24)

| Key | Current Spanish rendering |
|---|---|
| `life_fluid_source` | Fluido vital |
| `rockmarrow_goo_fluid_source` | Fluido de gel de médula rocosa |
| `embercalyx_goo_fluid_source` | Fluido de gel de cáliz de ascuas |
| `starpendant_goo_fluid_source` | Fluido de gel de estrella colgante |
| `dusktide_goo_fluid_source` | Fluido de gel de marea crepuscular |
| `primogel_goo_fluid_source` | Fluido de gel primigenio |
| `blazebloom_goo_fluid_source` | Fluido de gel de flor de blaze |
| `voidshimmer_goo_fluid_source` | Fluido de gel de resplandor del vacío |
| `shadowpulse_goo_fluid_source` | Fluido de gel de pulso sombrío |
| `life_goo_fluid_source` | Fluido de gel vital |
| `parasitic_goo_fluid_source` | Fluido de gel parasitario |
| `terrain_goo_fluid_source` | Fluido de gel de terreno |
| `pattern_goo_fluid_source` | Fluido de gel de patrones |
| `pattern_restore_goo_fluid_source` | Fluido de gel de restauración de patrones |
| `glow_goo_fluid_source` | Fluido de gel luminiscente |
| `morph_goo_fluid_source` | Fluido de gel de formas |
| `unrefined_flintvein_fuel_source` | Carburante de veta de pedernal sin refinar |
| `flintvein_fuel_source` | Carburante de veta de pedernal |
| `unrefined_scarlet_fuel_source` | Carburante escarlata sin refinar |
| `scarlet_fuel_source` | Carburante escarlata |
| `unrefined_starcrown_fuel_source` | Carburante de corona estelar sin refinar |
| `starcrown_fuel_source` | Carburante de corona estelar |
| `unrefined_dusk_eclipse_fuel_source` | Carburante de eclipse crepuscular sin refinar |
| `dusk_eclipse_fuel_source` | Carburante de eclipse crepuscular |

### Materials: Just Dire Things and Just Dyna Things (43 entries, own renderings)

| Material ID | Current Spanish rendering |
|---|---|
| `justdirethings:blazegold_ingot` | Lingote de oro de blaze |
| `justdirethings:blockbreakert2` | Rompebloques avanzado |
| `justdirethings:blockplacert2` | Colocador de bloques avanzado |
| `justdirethings:blockswappert2` | Intercambiador avanzado |
| `justdirethings:celestigem` | Celestigema |
| `justdirethings:celestigem_block` | Bloque de celestigema |
| `justdirethings:clickert2` | Clicador avanzado |
| `justdirethings:coal_t2` | Ascua de blaze |
| `justdirethings:coal_t3` | Carbón de llama del vacío |
| `justdirethings:droppert2` | Soltador avanzado |
| `justdirethings:eclipsealloy_ingot` | Lingote de aleación Eclipse |
| `justdirethings:eclipsealloy_paxel` | Paxel de aleación Eclipse |
| `justdirethings:energytransmitter` | Transmisor de energía |
| `justdirethings:experienceholder` | Almacén de experiencia |
| `justdirethings:ferricore_ingot` | Lingote de ferricor |
| `justdirethings:fluid_canister` | Bidón de fluidos |
| `justdirethings:fluidcollectort2` | Recolector de fluidos avanzado |
| `justdirethings:fluidplacert2` | Colocador de fluidos avanzado |
| `justdirethings:fuel_canister` | Bidón de combustible |
| `justdirethings:generatorfluidt1` | Generador de carburante básico |
| `justdirethings:generatort1` | Generador de carbón básico |
| `justdirethings:gooblock_tier1` | Gel primigenio |
| `justdirethings:gooblock_tier2` | Gel de flor de blaze |
| `justdirethings:gooblock_tier3` | Gel de resplandor del vacío |
| `justdirethings:gooblock_tier4` | Gel de pulso sombrío |
| `justdirethings:itemcollector` | Recolector de objetos |
| `justdirethings:machinesettingscopier` | Copiador de configuración de máquinas |
| `justdirethings:pocket_generator` | Generador portátil |
| `justdirethings:polymorphic_catalyst` | Catalizador polimórfico |
| `justdirethings:portalgun_v2` | Pistola de portales avanzada |
| `justdirethings:potion_canister` | Frasco de pociones |
| `justdirethings:sensort2` | Sensor avanzado |
| `justdirethings:template_celestigem` | Plantilla: celestigema |
| `justdirethings:template_eclipsealloy` | Plantilla: aleación Eclipse |
| `justdirethings:time_crystal` | Cristal temporal |
| `justdirethings:time_crystal_block` | Bloque de cristal temporal |
| `justdirethings:time_wand` | Bastón temporal |
| `justdirethings:upgrade_blank` | Mejora: en blanco |
| `justdirethings:upgrade_instabreak` | Mejora: ruptura instantánea |
| `justdirethings:upgrade_lawnmower` | Mejora: cortacésped |
| `justdirethings:upgrade_oreminer` | Mejora: minería de minerales |
| `justdirethings:upgrade_smelter` | Mejora: fundición |
| `justdynathings:eclipse_alloy_solar_panel` | Panel solar de aleación Eclipse |

### Materials: Mystical Agriculture (3 entries, own renderings)

| Material ID | Current Spanish rendering |
|---|---|
| `mysticalagriculture:inferium_essence` | Esencia inferior |
| `mysticalagriculture:prosperity_seed_base` | Base de semilla de prosperidad |
| `mysticalagriculture:prosperity_shard` | Fragmento de cristal de prosperidad |

## Verification

Self-check executed from the repository root: `node tools/i18n/checks.mjs es names materials`. Result: `PASS names` and `PASS materials`, with 0 errors and 0 warnings for both units. Checker and tests were not modified.
