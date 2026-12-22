# Russian (ru) terminology notes — JDT Extras

Scope: `.i18n/out/ru/names.json` (238 JDTE item/block/fluid names) and `.i18n/out/ru/materials.json` (118 external material names). Simplified Chinese was the semantic source of truth; English was used only to disambiguate. No online sources were consulted or cited: every source statement below comes from local files that were read.

## 1. Official sources used

### Just Dire Things (JDT)

- Source: `.i18n/official/ru.json` and the full official file `D:/mc-mod/JustDireThings-1.21.1/JustDireThings-1.21.1/build/resources/main/assets/justdirethings/lang/ru_ru.json` (the same file is present under `src/main/resources`).
- **All 42 `justdirethings:*` materials use the official Russian value verbatim.** All 42 rows in the extracted lookup were cross-checked against the full `ru_ru.json`: zero mismatches. This includes the non-literal and mixed-script names: `Слиток Blazegold`, `Блок Celestigem`, `Слиток Ferricore`, `Слиток сплава Eclipse`, `Паксель из сплава Eclipse`, `Уголь Blaze Ember`, `Уголь Voidflame`, `Уголь Eclipse Ember`, `Primogel Goo`, `Blazebloom Goo`, `VoidShimmer Goo`, `Shadowpulse Goo`, `Хранитель опыта`, `Карманный генератор`, `Копировщик настроек машин`, `Продвинутая портал-пушка`, `Временной жезл`, `Временной кристалл`.
- Official JDT Russian base names reused inside JDTE renderings (the JDTE items themselves have no official keys): **кликер**, **разрушитель блоков**, **установщик блоков**, **обменник блоков**, **дроппер**, **сенсор**, **сборщик жидкости**, **установщик жидкости**, **угольный генератор**, **генератор топлива**, **хранитель опыта**, **сборщик предметов**, **передатчик энергии**, **копировщик настроек машин**, **временной жезл**, **портал-пушка**, **сплав Eclipse**, **временная жидкость**, **ключ** (`ferricore_wrench` = `Ключ из Ferricore`). The official `Улучшение: …` card pattern is reused for JDTE upgrade cards.
- Official JDT goo stems kept in their official Latin spelling in JDTE fluid names: `Primogel`, `Blazebloom`, `VoidShimmer`, `Shadowpulse` (from `Primogel Goo`, `Blazebloom Goo`, `VoidShimmer Goo`, `Shadowpulse Goo`). The generic word in JDTE fluid names is Russian `гель`.

### Applied Energistics 2 (AE2)

- Source: `.i18n/official/ru.json` and `D:/mc-mod/Applied-Energistics-2-main/build/resources/main/assets/ae2/lang/ru_ru.json`.
- **All 6 `ae2:*` materials use the official value verbatim**, with zero mismatches against the full file: `Вычислительный процессор`, `МЭ шина экспорта`, `Мэ шина импорта`, `МЭ поставщик шаблонов`, `Карта ускорения`, `Беспроводной приёмник`. The official inconsistent capitalization `Мэ` in `Мэ шина импорта` is preserved as required.

### Vanilla Minecraft: Java Edition

- Source: the official `minecraft/lang/ru_ru.json` object in the local Mojang asset store. All 66 `minecraft:*` materials were read from the official 1.21.1 Russian language object (`assets/indexes/17.json` -> object hash `8d81bdbc4031979cead97c051218198c9d2e6d20`). The same 66 item/block keys were also compared with the official Russian objects for 1.21.8 (index `26`) and 26.1.2 (index `30`); all 66 values were identical across the three versions.
- **All 66 `minecraft:*` materials are the official in-game strings verbatim**, not dictionary translations. Examples that differ from literal or colloquial names: `Эндер-жемчуг`, `Плавильная печь`, `Око Эндера`, `Пузырёк опыта`, `Светящийся чернильный мешок`, `Светокаменная пыль`, `Золотое яблоко`, `Золотая морковь`, `Точило`, `Сноп сена`, `Железные прутья`, `Железная мотыга`, `Поводок`, `Громоотвод`, `Магнетит`, `Блок мха`, `Наблюдатель`, `Кристалл призмарина`, `Незерский кварц`, `Красное стекло`, `Редстоуновая пыль`, `Корнистая земля`, `Сгусток слизи`, `Липкий поршень`, `Тонированное стекло`, `Лианы`, `Ведро воды`, `Пшеница`.
- **Terminology discrepancy with the task brief:** the brief listed `Жемчуг Края` and `Доменная печь` as examples of official terms. The extracted official Java Edition Russian strings in all three local versions are `Эндер-жемчуг` (`item.minecraft.ender_pearl`) and `Плавильная печь` (`block.minecraft.blast_furnace`), not those variants. The official strings were used here. If the project deliberately prefers the brief variants, that would be a manual override of official data.
- Official vanilla terminology also reused in JDTE originals: enchantments `Удача` (Fortune), `Добыча` (Looting), `Острота` (Sharpness); `Творческий режим` (Creative); `Зельеварка` (Brewing Stand); `Громоотвод` (Lightning Rod); `Факел` (Torch); `Яблоко` (Apple); boss names `Визер`, `Эндер-дракон`, `Древний страж`; spawn-egg pattern `Яйцо призыва …`.

### Mystical Agriculture

- `.i18n/official/ru.json` has no Mystical Agriculture rows. The installed official mod build `MysticalAgriculture-1.21.1-8.0.24.jar` was found to contain `assets/mysticalagriculture/lang/ru_ru.json`; its `en_us.json` and `zh_cn.json` names for the three keys match the input files.
- **All 3 `mysticalagriculture:*` materials use those official Russian item strings verbatim:** `inferium_essence` -> `Инфериевая эссенция`, `prosperity_seed_base` -> `Семенная основа процветания`, `prosperity_shard` -> `Осколок процветания`. These came from the local official mod jar, not from an invented or online citation.

### Just Dyna Things

- No official Russian localization is available for Just Dyna Things. The installed build `justdynathings-1.20.4.jar` inspected locally contains only `en_us`, `pt_br` and `zh_cn` language files.
- `justdynathings:eclipse_alloy_solar_panel` is therefore an **own rendering**: `Солнечная панель из сплава Eclipse`. It uses the official JDT alloy name `сплав Eclipse`; it is the only material entry whose official name was not verified.

## 2. Own-rendering conventions (JDTE originals)

- **Status.** No official JDTE Russian localization is available (the JDTE source language folder contains only `en_us.json` and `zh_cn.json`). All 238 values in `names.json` are proposed renderings, not official strings. They are nominative noun phrases in sentence case; proper names and official Latin brands keep their capitalization. Russian `ё` is written consistently (`Ёмкость`, `приёмник`, `уголёк`/`уголька`, `звёздный`, `тёплого`). The only acronym present in these names is `AE`; no digits or tier labels were added.
- **Tier morphemes.** 初级 -> `Базовый/Базовая`; 高级 -> `Продвинутый/Продвинутая/Продвинутое` (matching official JDT `Продвинутый` for Advanced/T2); 扩展 -> `Расширенный/Расширенная/Расширенное`; 顶级 -> `Предельный/Предельная/Предельное`; 大型/大 -> `Большой/Большая`. These words are kept consistent across machines, cards, cores and tools.
- **Upgrade cards.** 升级 -> `Улучшение`, following the official JDT `Улучшение: …` colon pattern for cards 001–025 and 028–032. Examples: `Улучшение: Ёмкость`, `Улучшение: Предельный разгон`, `Улучшение: Считывание крафта AE`, `Улучшение: Вывод в AE`, `Улучшение: Извлечение из AE`, `Улучшение: Острота`. `upgrade_storage` / `advanced_upgrade_storage` are storage items, not effect cards: `Хранилище улучшений` / `Продвинутое хранилище улучшений`. `extended_upgrade` is `Расширенное улучшение`.
- **Stacked Extended + Advanced.** Where the Chinese source explicitly contains both 扩展 and 高级, both are retained: `Расширенный продвинутый …` for `extended_time_accelerator`, `extended_clicker`, `extended_block_breaker`, `extended_block_placer`, `extended_block_swapper`, `extended_dropper`, `extended_sensor`, `extended_fluid_collector`, `extended_fluid_placer`. This is deliberate, though stylistically heavy. The other Extended items have only 扩展 in Chinese and use only `Расширенный …`.
- **Official JDT machine bases.** Extended/advanced JDTE machines are built on the official Russian nouns above: `Расширенный продвинутый кликер`, `… разрушитель блоков`, `… установщик блоков`, `… обменник блоков`, `… дроппер`, `… сенсор`, `… сборщик жидкости`, `… установщик жидкости`; `Расширенный угольный генератор`; `Расширенный генератор топлива`; `Расширенный хранитель опыта`; `Продвинутый сборщик предметов`; `Продвинутый передатчик энергии`; `Продвинутый копировщик настроек машин`; `Предельный временной жезл`; `Предельная портал-пушка`. `extended_generator` and `extended_fluid_generator` deliberately use the official semantic bases `угольный генератор` and `генератор топлива`, not a literal calque of 煤炭发电器/燃液发电器.
- **Other machines and tools.** Established or transparent technical nouns: `Фиксатор времени`, `Солнечная панель концентрации / сингулярности / звёздного синтеза / коллапса измерений`, `Биодробитель`, `Биоэкстрактор`, `Генератор геля`, `Активатор клея`, `Стабилизатор жидкости`, `Смеситель жидкостей`, `Инфузионная машина`, `Продвинутая зельеварка`, `Фабрикатор добычи`, `Экстрактор жизни`, `Размножитель жизни`, `Бак синтеза жизни`, `Теплица`, `Большая теплица`, `Экстрактор минералов`, `Большой экстрактор минералов`, `Биофабрика`, `Инкубатор кристаллов`, `Заряженный громоотвод`, `Подавитель сущностей`, `Блокиратор радиуса действия`, `Творческая энергоячейка`, `Временной мультитул`, `Минеральный отчёт`, `Шаблон крафта`, `Катализатор временной жидкости`, `Талисман починки`. 粘胶 is rendered `клей` (`активатор клея`) to distinguish it from 凝胶 `гель`. `Ключ из сплава Eclipse` follows the official JDT `Ключ из Ferricore` wrench term rather than adding `гаечный`. `Катализатор временной жидкости` follows official `Катализатор портал-жидкости` and `Временная жидкость`. `Творческая энергоячейка` is an own JDTE coinage, not the AE2 official `Творческое энергохранилище`. `Талисман починки` uses the official Mending term `Починка`.
- **Transcreations for transparent-but-nonliteral titles.** `mineral_survey` -> `Минеральный отчёт` (a recorded survey report, not literal `список`); `factory_package` -> `Упакованная фабрика`, paired with `factory_packer` -> `Упаковщик фабрик`; `engineering_journal` -> `Записки гелевого инженера`; `recovery_module` -> `Модуль подбора предметов клона` (the English documentation says this module collects nearby drops); `harvest_module` -> `Модуль сбора урожая клона`; `life_support_module` -> `Модуль жизнеобеспечения клона`; `clone_life_support` -> `Станция жизнеобеспечения клона`.
- **Goo / gel family.** 凝胶 -> `гель` everywhere in JDTE originals. 凝胶流体 -> `жидкий гель`; buckets use `Ведро жидкого геля …`, fluid sources use `Жидкий гель …` (or `Жидкий … гель` when the name has an adjective). Semantic goos: `Гель жизни`, `Узорный гель`, `Узорный восстанавливающий гель`, `Гель формы`, `Гель рельефа`, `Светящийся гель`, `Паразитический гель`. 纹铸 is rendered by the family `Узорный/Узорные`: `pattern_goo` -> `Узорный гель`, `pattern_restore_goo` -> `Узорный восстанавливающий гель`, `sampled_stairs` -> `Узорные ступени`. Related items: `Кисть для светящегося геля`, `Кисть для паразитического геля`, `Фазовый блок`, `Приливный шлюз`, `Факел тёплого света`, `Пробоотборник блоков`, `Контроллер сети геля`, `Портативный терминал геля`. 便携 in `goo_terminal` is explicitly retained as `Портативный`.
- **JDT goo stems in JDTE fluids.** Official Latin stems `Primogel`, `Blazebloom`, `VoidShimmer`, `Shadowpulse` are used unchanged with Russian `гель`: `Жидкий гель Primogel`, `Ведро жидкого геля Blazebloom`, etc. This follows the official JDT practice of keeping these names in Latin.
- **Invented mineral names — practical Cyrillic transcription.** These are provisional spellings, not official names. Stems: Rockmarrow -> `Рокмарроу` (`Гель Рокмарроу`, `Почва Рокмарроу`); Rockvein -> `Роквейн` -> adjective `роквейновый` (`роквейновое железо`); Embercalyx -> `Эмберкаликс`; Ashbloom -> `Эшблум` -> `эшблумский` (`эшблумское золото`); Starpendant -> `Старпендант`; Starprism -> `старпризм` (declined: `старпризма`); Dusktide -> `Дасктайд`; Tide-Etched -> `Тайд-Этчед` in the official alloy pattern `сплав Тайд-Этчед`; Flintvein -> `Флинтвейн` -> `флинтвейновый`; Starcrown -> `Старкраун` -> `старкрауновый`.
- **Scarlet Ember / Dusk Eclipse Ember — translated, not transcribed.** These two transparent descriptive ember names are rendered semantically: `Алый уголёк` and `Уголёк сумрачного затмения` (genitive `уголька`, with the fleeting vowel). Their derivatives follow the same meaning: `алое топливо`, `топливо сумрачного затмения`, `Неочищенное алое топливо`, `Неочищенное топливо сумрачного затмения`. This is a deliberate mixed convention (opaque mineral brands are transcribed; transparent ember descriptions are translated) and a review point.
- **Raw materials, clusters, ingots, blocks.** Modded raw forms follow official JDT `Сырой …` (not vanilla `Рудное железо`): `Сырое роквейновое железо`, `Сырое эшблумское золото`, `Сырой старпризм`, `Сырой сплав Тайд-Этчед`. Clusters follow official `Кластер …` with genitive: `Кластер сырого роквейнового железа`, `Кластер сырого эшблумского золота`, `Кластер сырого старпризма`, `Кластер сырого сплава Тайд-Этчед`, `Кластер сырого флинтвейнового угля`, `Кластер сырого старкраунового угля`, `Кластер сырого алого уголька`, `Кластер сырого уголька сумрачного затмения`. Ingots use `Слиток …` (`Слиток роквейнового железа`, `Слиток эшблумского золота`, `Слиток старпризма`, `Слиток сплава Тайд-Этчед`); blocks use `Блок …` (`Блок роквейнового железа`, `Блок эшблумского золота`, `Блок старпризма`, `Блок сплава Тайд-Этчед`, `Блок флинтвейнового угля`, `Блок старкраунового угля`, `Блок алого уголька`, `Блок уголька сумрачного затмения`). Soils use official `Почва Primogel` as the model: `Почва Рокмарроу`, `Почва Эмберкаликс`, `Почва Старпендант`, `Почва Дасктайд`.
- **Fuel family.** Coal forms are adjective + `уголь`: `Флинтвейновый уголь`, `Старкрауновый уголь`; fuels are `Флинтвейновое топливо`, `Алое топливо`, `Старкрауновое топливо`, `Топливо сумрачного затмения`. Unrefined forms follow official JDT `Неочищенное топливо …`; buckets follow official `Ведро [неочищенного] топлива …` / Russian adjective genitive: `Ведро неочищенного флинтвейнового топлива`, `Ведро алого топлива`, etc. Fluid sources are the same fuel name without `Ведро`.
- **Life family.** 生命 is rendered with the natural genitive `жизни` in `Гель жизни`, `Жидкость жизни`, `Яблоко жизни`, `Экстрактор жизни`, `Размножитель жизни`, `Бак синтеза жизни`, while 维生 uses the established compound `жизнеобеспечение`. `bio_mother_rock` -> `Биологическая материнская порода`, `mineral_mother_rock` -> `Минеральная материнская порода` (geological `материнская порода`). Boss names and spawn eggs reuse the official vanilla strings listed above.
- **Fumo dolls.** Treated as proper names with a provisional Cyrillic transcription: `Фумо Синъе`, `Фумо Юньювань`, `Фумо Майцилинь`. The reading of `云游玩` / `Yunyouwan` and the intended name origin of the three dolls are uncertain; these are top-priority native-speaker checks.

## 3. Official name not verified — human-review list

### Materials (1 entry)

- `justdynathings:eclipse_alloy_solar_panel` -> `Солнечная панель из сплава Eclipse` (no official Just Dyna Things Russian file; own rendering).
- The other 117 material entries are official strings verified from the local files listed in section 1 (42 JDT + 6 AE2 + 66 vanilla + 3 Mystical Agriculture).

### JDTE names (all 238 entries)

Every entry below is an unverified own rendering: no official JDTE Russian localization was available. The complete register is given so each of the 238 entries in `names.json` is explicitly on the review list.

#### Upgrade cards and upgrade storage (001–032)

- `capacity_upgrade` -> Улучшение: Ёмкость
- `ultimate_capacity_upgrade` -> Улучшение: Предельная ёмкость
- `overclock_upgrade` -> Улучшение: Разгон
- `ultimate_overclock_upgrade` -> Улучшение: Предельный разгон
- `underclock_upgrade` -> Улучшение: Понижение частоты
- `fluid_upgrade` -> Улучшение: Жидкость
- `fluid_storage_upgrade` -> Улучшение: Хранение жидкости
- `generator_upgrade` -> Улучшение: Генератор
- `range_upgrade` -> Улучшение: Радиус действия
- `filter_upgrade` -> Улучшение: Фильтр
- `creative_upgrade` -> Улучшение: Творческий режим
- `fortune_upgrade` -> Улучшение: Удача
- `precision_upgrade` -> Улучшение: Точность
- `ae_acceleration_upgrade` -> Улучшение: Ускорение AE
- `ae_crafting_read_upgrade` -> Улучшение: Считывание крафта AE
- `ae_output_upgrade` -> Улучшение: Вывод в AE
- `advanced_ae_output_upgrade` -> Улучшение: Продвинутый вывод в AE
- `ae_extraction_upgrade` -> Улучшение: Извлечение из AE
- `entity_acceleration_upgrade` -> Улучшение: Ускорение сущностей
- `essence_conversion_upgrade` -> Улучшение: Преобразование эссенций
- `seed_conversion_upgrade` -> Улучшение: Преобразование семян
- `looting_upgrade` -> Улучшение: Добыча
- `sharpness_upgrade` -> Улучшение: Острота
- `energy_brewing_upgrade` -> Улучшение: Варка на энергии
- `energy_overload_upgrade` -> Улучшение: Энергетическая перегрузка
- `upgrade_storage` -> Хранилище улучшений
- `advanced_upgrade_storage` -> Продвинутое хранилище улучшений
- `thunderstorm_upgrade` -> Улучшение: Гроза
- `mixing_upgrade` -> Улучшение: Параллельное смешивание
- `ultimate_mixing_parallel_upgrade` -> Улучшение: Предельное параллельное смешивание
- `advanced_essence_conversion_upgrade` -> Улучшение: Продвинутое преобразование эссенций
- `ultimate_essence_conversion_upgrade` -> Улучшение: Предельное преобразование эссенций

#### Time, solar, biological, fluid, processing, and mineral machines (033–072)

- `basic_time_accelerator` -> Базовый ускоритель времени
- `advanced_time_accelerator` -> Продвинутый ускоритель времени
- `extended_time_accelerator` -> Расширенный продвинутый ускоритель времени
- `advanced_entity_accelerator` -> Продвинутый ускоритель сущностей
- `extended_entity_accelerator` -> Расширенный ускоритель сущностей
- `time_freezer` -> Фиксатор времени
- `extended_time_freezer` -> Расширенный фиксатор времени
- `concentrated_solar_panel` -> Солнечная панель концентрации
- `singularity_solar_panel` -> Солнечная панель сингулярности
- `stellar_fusion_solar_panel` -> Солнечная панель звёздного синтеза
- `dimensional_collapse_solar_panel` -> Солнечная панель коллапса измерений
- `creative_solar_panel` -> Творческая солнечная панель
- `advanced_bio_crusher` -> Продвинутый биодробитель
- `extended_bio_crusher` -> Расширенный биодробитель
- `advanced_bio_extractor` -> Продвинутый биоэкстрактор
- `extended_bio_extractor` -> Расширенный биоэкстрактор
- `advanced_gel_generator` -> Продвинутый генератор геля
- `extended_gel_generator` -> Расширенный генератор геля
- `basic_glue_activator` -> Базовый активатор клея
- `advanced_glue_activator` -> Продвинутый активатор клея
- `extended_glue_activator` -> Расширенный активатор клея
- `basic_fluid_stabilizer` -> Базовый стабилизатор жидкости
- `advanced_fluid_stabilizer` -> Продвинутый стабилизатор жидкости
- `extended_fluid_stabilizer` -> Расширенный стабилизатор жидкости
- `advanced_fluid_mixer` -> Продвинутый смеситель жидкостей
- `extended_fluid_mixer` -> Расширенный смеситель жидкостей
- `advanced_infusion_machine` -> Продвинутая инфузионная машина
- `extended_infusion_machine` -> Расширенная инфузионная машина
- `advanced_potion_brewer` -> Продвинутая зельеварка
- `loot_fabricator` -> Фабрикатор добычи
- `advanced_life_extractor` -> Продвинутый экстрактор жизни
- `extended_life_extractor` -> Расширенный экстрактор жизни
- `life_breeder` -> Размножитель жизни
- `life_synthesis_vat` -> Бак синтеза жизни
- `greenhouse` -> Теплица
- `large_greenhouse` -> Большая теплица
- `mineral_extractor` -> Экстрактор минералов
- `large_mineral_extractor` -> Большой экстрактор минералов
- `bio_factory` -> Биофабрика
- `crystal_incubator` -> Инкубатор кристаллов

#### Extended JDT-base machines (073–084)

- `charged_lightning_rod` -> Заряженный громоотвод
- `extended_clicker` -> Расширенный продвинутый кликер
- `extended_generator` -> Расширенный угольный генератор
- `extended_experience_holder` -> Расширенный хранитель опыта
- `extended_fluid_generator` -> Расширенный генератор топлива
- `extended_block_breaker` -> Расширенный продвинутый разрушитель блоков
- `extended_block_placer` -> Расширенный продвинутый установщик блоков
- `extended_block_swapper` -> Расширенный продвинутый обменник блоков
- `extended_dropper` -> Расширенный продвинутый дроппер
- `extended_sensor` -> Расширенный продвинутый сенсор
- `extended_fluid_collector` -> Расширенный продвинутый сборщик жидкости
- `extended_fluid_placer` -> Расширенный продвинутый установщик жидкости

#### Extended Upgrade, logistics, energy, packing, and utility devices (085–105)

- `extended_upgrade` -> Расширенное улучшение
- `basic_item_sender` -> Базовый отправитель предметов
- `advanced_item_sender` -> Продвинутый отправитель предметов
- `extended_item_sender` -> Расширенный отправитель предметов
- `basic_item_receiver` -> Базовый приёмник предметов
- `advanced_item_receiver` -> Продвинутый приёмник предметов
- `extended_item_receiver` -> Расширенный приёмник предметов
- `basic_fluid_sender` -> Базовый отправитель жидкости
- `advanced_fluid_sender` -> Продвинутый отправитель жидкости
- `extended_fluid_sender` -> Расширенный отправитель жидкости
- `basic_fluid_receiver` -> Базовый приёмник жидкости
- `advanced_fluid_receiver` -> Продвинутый приёмник жидкости
- `extended_fluid_receiver` -> Расширенный приёмник жидкости
- `advanced_item_collector` -> Продвинутый сборщик предметов
- `advanced_energy_transmitter` -> Продвинутый передатчик энергии
- `factory_packer` -> Упаковщик фабрик
- `entity_suppressor` -> Подавитель сущностей
- `range_blocker` -> Блокиратор радиуса действия
- `creative_energy_cell` -> Творческая энергоячейка
- `eclipsealloy_wrench` -> Ключ из сплава Eclipse
- `advanced_machine_settings_copier` -> Продвинутый копировщик настроек машин

#### Tools, portable items, consumables, boss items, and collectibles (106–128)

- `ultimate_time_wand` -> Предельный временной жезл
- `time_multitool` -> Временной мультитул
- `ultimate_portal_gun` -> Предельная портал-пушка
- `big_fluid_tank` -> Большой резервуар для жидкости
- `large_fuel_canister` -> Большая канистра для топлива
- `large_pocket_generator` -> Большой карманный генератор
- `large_potion_canister` -> Большая канистра для зелий
- `mineral_survey` -> Минеральный отчёт
- `crafting_pattern` -> Шаблон крафта
- `time_fluid_catalyst` -> Катализатор временной жидкости
- `life_apple` -> Яблоко жизни
- `life_fluid_bucket` -> Ведро жидкости жизни
- `wither_essence` -> Эссенция визера
- `ender_dragon_essence` -> Эссенция Эндер-дракона
- `elder_guardian_essence` -> Эссенция Древнего стража
- `wither_spawn_egg` -> Яйцо призыва визера
- `ender_dragon_spawn_egg` -> Яйцо призыва Эндер-дракона
- `repair_talisman` -> Талисман починки
- `factory_package` -> Упакованная фабрика
- `xingye_fumo` -> Фумо Синъе
- `cainiaoyo_fumo` -> Фумо Юньювань
- `maiqilin_fumo` -> Фумо Майцилинь
- `engineering_journal` -> Записки гелевого инженера

#### Mineral goo, soil, raw, refined, block, and solid-fuel families (129–174)

- `rockmarrow_goo` -> Гель Рокмарроу
- `embercalyx_goo` -> Гель Эмберкаликс
- `starpendant_goo` -> Гель Старпендант
- `dusktide_goo` -> Гель Дасктайд
- `mineral_mother_rock` -> Минеральная материнская порода
- `raw_rockvein_iron_cluster` -> Кластер сырого роквейнового железа
- `raw_rockvein_iron` -> Сырое роквейновое железо
- `rockvein_iron_ingot` -> Слиток роквейнового железа
- `rockvein_iron_block` -> Блок роквейнового железа
- `raw_ashbloom_gold_cluster` -> Кластер сырого эшблумского золота
- `raw_ashbloom_gold` -> Сырое эшблумское золото
- `ashbloom_gold_ingot` -> Слиток эшблумского золота
- `ashbloom_gold_block` -> Блок эшблумского золота
- `raw_starprism_cluster` -> Кластер сырого старпризма
- `raw_starprism` -> Сырой старпризм
- `starprism_ingot` -> Слиток старпризма
- `starprism_block` -> Блок старпризма
- `raw_tide_etched_alloy_cluster` -> Кластер сырого сплава Тайд-Этчед
- `raw_tide_etched_alloy` -> Сырой сплав Тайд-Этчед
- `tide_etched_alloy_ingot` -> Слиток сплава Тайд-Этчед
- `tide_etched_alloy_block` -> Блок сплава Тайд-Этчед
- `rockmarrow_soil` -> Почва Рокмарроу
- `embercalyx_soil` -> Почва Эмберкаликс
- `starpendant_soil` -> Почва Старпендант
- `dusktide_soil` -> Почва Дасктайд
- `flintvein_coal` -> Флинтвейновый уголь
- `raw_flintvein_coal_cluster` -> Кластер сырого флинтвейнового угля
- `flintvein_coal_block` -> Блок флинтвейнового угля
- `scarlet_ember` -> Алый уголёк
- `raw_scarlet_ember_cluster` -> Кластер сырого алого уголька
- `scarlet_ember_block` -> Блок алого уголька
- `starcrown_coal` -> Старкрауновый уголь
- `raw_starcrown_coal_cluster` -> Кластер сырого старкраунового угля
- `starcrown_coal_block` -> Блок старкраунового угля
- `dusk_eclipse_ember` -> Уголёк сумрачного затмения
- `raw_dusk_eclipse_ember_cluster` -> Кластер сырого уголька сумрачного затмения
- `dusk_eclipse_ember_block` -> Блок уголька сумрачного затмения
- `dusk_eclipse_fuel_bucket` -> Ведро топлива сумрачного затмения
- `flintvein_fuel_bucket` -> Ведро флинтвейнового топлива
- `scarlet_fuel_bucket` -> Ведро алого топлива
- `starcrown_fuel_bucket` -> Ведро старкраунового топлива
- `unrefined_dusk_eclipse_fuel_bucket` -> Ведро неочищенного топлива сумрачного затмения
- `unrefined_flintvein_fuel_bucket` -> Ведро неочищенного флинтвейнового топлива
- `unrefined_scarlet_fuel_bucket` -> Ведро неочищенного алого топлива
- `unrefined_starcrown_fuel_bucket` -> Ведро неочищенного старкраунового топлива
- `bio_mother_rock` -> Биологическая материнская порода

#### Life, pattern, morph, terrain, glow, and parasitic goo families (175–203)

- `life_goo` -> Гель жизни
- `block_sampler` -> Пробоотборник блоков
- `pattern_goo` -> Узорный гель
- `pattern_restore_goo` -> Узорный восстанавливающий гель
- `sampled_stairs` -> Узорные ступени
- `morph_goo` -> Гель формы
- `phase_block` -> Фазовый блок
- `tide_gate` -> Приливный шлюз
- `terrain_goo` -> Гель рельефа
- `glow_goo` -> Светящийся гель
- `glow_goo_brush` -> Кисть для светящегося геля
- `warm_light_torch` -> Факел тёплого света
- `blazebloom_goo_fluid_bucket` -> Ведро жидкого геля Blazebloom
- `dusktide_goo_fluid_bucket` -> Ведро жидкого геля Дасктайд
- `embercalyx_goo_fluid_bucket` -> Ведро жидкого геля Эмберкаликс
- `glow_goo_fluid_bucket` -> Ведро жидкого светящегося геля
- `life_goo_fluid_bucket` -> Ведро жидкого геля жизни
- `morph_goo_fluid_bucket` -> Ведро жидкого геля формы
- `parasitic_goo_fluid_bucket` -> Ведро жидкого паразитического геля
- `pattern_goo_fluid_bucket` -> Ведро жидкого узорного геля
- `pattern_restore_goo_fluid_bucket` -> Ведро жидкого узорного восстанавливающего геля
- `primogel_goo_fluid_bucket` -> Ведро жидкого геля Primogel
- `rockmarrow_goo_fluid_bucket` -> Ведро жидкого геля Рокмарроу
- `shadowpulse_goo_fluid_bucket` -> Ведро жидкого геля Shadowpulse
- `starpendant_goo_fluid_bucket` -> Ведро жидкого геля Старпендант
- `terrain_goo_fluid_bucket` -> Ведро жидкого геля рельефа
- `voidshimmer_goo_fluid_bucket` -> Ведро жидкого геля VoidShimmer
- `parasitic_goo` -> Паразитический гель
- `goo_brush` -> Кисть для паразитического геля

#### Goo network and clone systems (204–214)

- `goo_controller` -> Контроллер сети геля
- `goo_terminal` -> Портативный терминал геля
- `player_clone_module` -> Модуль клона
- `clone_chamber` -> Камера клонирования
- `consciousness_core` -> Ядро сознания
- `advanced_consciousness_core` -> Продвинутое ядро сознания
- `clone_life_support` -> Станция жизнеобеспечения клона
- `memory_chip` -> Микросхема памяти
- `life_support_module` -> Модуль жизнеобеспечения клона
- `harvest_module` -> Модуль сбора урожая клона
- `recovery_module` -> Модуль подбора предметов клона

#### Goo and life fluid sources (215–230)

- `life_fluid_source` -> Жидкость жизни
- `rockmarrow_goo_fluid_source` -> Жидкий гель Рокмарроу
- `embercalyx_goo_fluid_source` -> Жидкий гель Эмберкаликс
- `starpendant_goo_fluid_source` -> Жидкий гель Старпендант
- `dusktide_goo_fluid_source` -> Жидкий гель Дасктайд
- `primogel_goo_fluid_source` -> Жидкий гель Primogel
- `blazebloom_goo_fluid_source` -> Жидкий гель Blazebloom
- `voidshimmer_goo_fluid_source` -> Жидкий гель VoidShimmer
- `shadowpulse_goo_fluid_source` -> Жидкий гель Shadowpulse
- `life_goo_fluid_source` -> Жидкий гель жизни
- `parasitic_goo_fluid_source` -> Жидкий паразитический гель
- `terrain_goo_fluid_source` -> Жидкий гель рельефа
- `pattern_goo_fluid_source` -> Жидкий узорный гель
- `pattern_restore_goo_fluid_source` -> Жидкий узорный восстанавливающий гель
- `glow_goo_fluid_source` -> Жидкий светящийся гель
- `morph_goo_fluid_source` -> Жидкий гель формы

#### Fuel fluid sources (231–238)

- `unrefined_flintvein_fuel_source` -> Неочищенное флинтвейновое топливо
- `flintvein_fuel_source` -> Флинтвейновое топливо
- `unrefined_scarlet_fuel_source` -> Неочищенное алое топливо
- `scarlet_fuel_source` -> Алое топливо
- `unrefined_starcrown_fuel_source` -> Неочищенное старкрауновое топливо
- `starcrown_fuel_source` -> Старкрауновое топливо
- `unrefined_dusk_eclipse_fuel_source` -> Неочищенное топливо сумрачного затмения
- `dusk_eclipse_fuel_source` -> Топливо сумрачного затмения

### Highest-risk items for native-speaker / terminology review

- **Fumo proper names:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` (provisional Cyrillic readings).
- **Invented mineral stems and spellings:** `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `rockvein_*`, `ashbloom_*`, `starprism_*`, `tide_etched_alloy_*`, `flintvein_*`, `starcrown_*`, and the Scarlet/Dusk Eclipse Ember family. Check in particular `Рокмарроу`, `Эмберкаликс`, `Старпендант`, `Дасктайд`, `Тайд-Этчед`, `роквейновый`, `эшблумский`, `старкрауновый`, and the translated `Алый уголёк` / `Уголёк сумрачного затмения`.
- **Stacked tiers:** the nine `Расширенный продвинутый …` names (deliberately preserving both 扩展 and 高级) may be judged too heavy; a shorter house style would use only `Расширенный …`.
- **New machine/device coinages:** `биодробитель`, `биоэкстрактор`, `инфузионная машина`, `зельеварка`, `фабрикатор добычи`, `размножитель жизни`, `бак синтеза жизни`, `фиксатор времени`, `блокиратор радиуса действия`, `подавитель сущностей`, `пробоотборник блоков`, `творческая энергоячейка`, `контроллер сети геля`, `приливный шлюз`, `узорный гель` family.
- **Transcreations / functional interpretations:** `Минеральный отчёт`, `Упакованная фабрика`, `Записки гелевого инженера`, `Модуль подбора предметов клона`, `Временной мультитул`. The name `recovery_module` is especially worth checking against the intended in-game wording.
- **Upgrade card wording:** review `Улучшение: Жидкость`, `Улучшение: Генератор`, `Улучшение: Гроза`, `Улучшение: Творческий режим`, `Улучшение: Варка на энергии`, and `Улучшение: Предельное параллельное смешивание`. Check whether the official colon pattern should apply to all cards and whether `Расширенное улучшение` is the desired non-colon exception.
- **Just Dyna Things:** `justdynathings:eclipse_alloy_solar_panel` -> `Солнечная панель из сплава Eclipse` is the only material without official verification.
- **Brief vs. official vanilla strings:** if reviewers expect `Жемчуг Края` / `Доменная печь` from the brief instead of extracted official `Эндер-жемчуг` / `Плавильная печь`, that is a policy decision. The delivered file follows the official Java Edition language data.
