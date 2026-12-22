# Traditional Chinese (Taiwan) (zh-TW) terminology notes — JDT Extras documentation

Scope: `.i18n/out/zh-TW/names.json` (238 JDTE item names) and `.i18n/out/zh-TW/materials.json` (118 external material names). The Simplified Chinese units were the semantic source of truth; English names were used only to disambiguate. No checker or test was modified.

## 1. Official zh-TW names used and verified

### Minecraft: Java Edition (66 `minecraft:*` materials)

- Source consulted: vanilla `assets/minecraft/lang/zh_tw.json` in the `misode/mcmeta` `1.21.4-assets` mirror. All 66 `minecraft:*` values were copied verbatim from that language data; none is a dictionary rendering of the Simplified source.
- Non-literal official strings include: `amethyst_cluster` 紫水晶晶簇, `blaze_rod` 烈焰桿, `bucket` 鐵桶, `cauldron` 鍋釜, `chest` 儲物箱, `compass` 羅盤, `ender_eye` 終界之眼, `ender_pearl` 終界珍珠, `experience_bottle` 經驗瓶, `glass_pane` 玻璃片, `glow_ink_sac` 螢光墨囊, `glowstone_dust` 螢石粉, `golden_carrot` 金胡蘿蔔, `hay_block` 乾草捆, `iron_bars` 鐵柵欄, `iron_hoe` 鐵鋤, `lever` 控制桿, `moss_block` 苔蘚方塊, `polished_andesite` 拋光安山岩, `prismarine_crystals` 海磷晶體, `quartz` 地獄石英, `red_stained_glass` 紅色玻璃, `rooted_dirt` 扎根土, `slime_ball` 史萊姆球, `stick` 木棒.
- The same vanilla file was also used to choose Taiwan terms embedded in JDTE originals: Wither 凋零怪, Ender Dragon 終界龍, Elder Guardian 遠古深海守衛, spawn egg 生怪蛋 (official spacing is kept in 凋零怪 生怪蛋 and 終界龍 生怪蛋), Fortune 幸運, Looting 掠奪, Sharpness 鋒利, torch 火把, apple 蘋果, lightning rod 避雷針. These are official component terms only; the full JDTE names remain proposed renderings.

### Applied Energistics 2 (6 `ae2:*` materials)

- Source: supplied `.i18n/official/zh-TW.json`. All six values were copied verbatim, including spacing: `calculation_processor` 計算處理器, `export_bus` ME輸出匯流排, `import_bus` ME輸入匯流排, `pattern_provider` ME 樣板供應器, `speed_card` 加速卡, `wireless_receiver` 無線接收器.
- The official AE2 form 計算處理器 is kept; 運算處理器 was deliberately not substituted.

### Mystical Agriculture (3 `mysticalagriculture:*` materials)

- Additionally verified against the official repository `BlakeBr0/MysticalAgriculture`, branch `1.21`, `src/main/resources/assets/mysticalagriculture/lang/zh_tw.json`: `inferium_essence` 下級精華, `prosperity_seed_base` 活化種子基底, `prosperity_shard` 活化水晶碎片. All three match the official zh_tw strings exactly.
- Total official zh-TW strings verified verbatim: **75** materials entries (66 vanilla + 6 AE2 + 3 Mystical Agriculture).

## 2. Own renderings and conventions

### Sources without a zh-TW official name

- **JDTE original names:** no official JDTE localization exists; all 238 values in `names.json` are proposed renderings, not official strings.
- **Just Dire Things (42 materials):** JDT only ships `zh_cn`, so its official Simplified strings were converted to Taiwan Traditional glyphs and vocabulary; these are adaptations, not official zh-TW strings.
- **Just Dyna Things (1 material):** no zh-TW file exists. `justdynathings:eclipse_alloy_solar_panel` → 蝕空合金太陽能板 combines JDT's 蝕空合金 with JDTE's 太陽能板 family; it is an own rendering.

### Consistent families

- **Tiers:** The four tier morphemes are consistently 初級, 高級, 擴展, 頂級, including JDT materials. Source stacks such as 擴展高級 are preserved: `extended_clicker` → 擴展高級點擊器, `extended_time_accelerator` → 擴展高級時間加速器.
- **Upgrade and storage:** The upgrade morpheme is always 升級; `upgrade_storage` → 升級儲存器, `advanced_upgrade_storage` → 高級升級儲存器. Storage uses Taiwan 儲存/儲存器, never Mainland 存儲/內存.
- **Goo and fluids:** The gel morpheme is always 凝膠. The four mineral/fuel goo stems are 岩髓, 燼萼, 垂星, 晦潮; JDT's official four are 原初漿凝膠, 烈焰蕾凝膠, 虛空輝凝膠, 暗影脈凝膠. JDTE fluid sources are `…凝膠流體`, buckets `…凝膠流體桶`, soils `…凝膠土壤`; the fluid morpheme is 流體 throughout, 燃液 stays 燃液, and buckets end in 桶.
- **Ore/metal families:** 岩紋鐵, 燼花金, 星稜, 回刻合金 are reused across raw, cluster, ingot and block names. Ingots end in 錠, blocks in 塊, ore clusters in 原礦簇/礦簇 as applicable. The source's variant edge/crystal glyph is normalized to Taiwan standard 稜 (星稜). `celestigem`/`time_crystal` blocks use 塊 as in the mod's names; vanilla block strings remain the official 方塊 forms.
- **Raw materials:** The source's literal 粗- prefix is localized with Taiwan vanilla raw-ore wording 原礦: raw minerals end in `…原礦`, metallic raw clusters in `…原礦簇`, and the four raw coal/ember clusters in `…原礦` (the zh source has no cluster suffix on those four). Thus raw cluster and refined fuel remain distinct, e.g. `raw_flintvein_coal_cluster` 燧脈煤炭原礦 vs `flintvein_coal` 燧脈煤炭.
- **Fuels:** The unrefined prefix is 未精煉的; 燃液 is used for JDTE fuel fluid names and 燃料 for JDT's `fuel_canister`/`large_fuel_canister` (燃料罐).
- **Machines and devices:** Target suffixes follow Taiwan usage: 機, 器, 艙; sensor → 感測器; terminal → 終端機; non-electric gel generator → 產生器; module → 模組; chip → 晶片; network → 網路; settings → 設定; activator → 活化器; glue → 黏膠; sampler → 取樣; stairs → 階梯 (紋鑄階梯); clone → 複製體 (clone family), while `player_clone_module` keeps the source's 分身 in 分身模組.
- **Electricity generators:** The two zh_cn orthographic variants for the electricity-generator word are both normalized to Taiwan 發電機 for every generator producing power: `generator_upgrade`, `extended_generator`, `extended_fluid_generator`, `large_pocket_generator`, and JDT's `generatort1`, `generatorfluidt1`, `pocket_generator`. `advanced_gel_generator`/`extended_gel_generator` process goo rather than generate electricity and are rendered 高級/擴展凝膠產生器.
- **Taiwan vocabulary and glyph choices:** 儲存, 設定, 感測器, 晶片, 模組, 網路, 終端機, 產生器, 螢光, 苔蘚, 稜, 恆星, 並行, 復原, 階梯, 蘋果, 蘿蔔, 精準, 讀取, 掠奪, 鋒利, 熔煉. The Mainland greenhouse compound with 大棚 is shortened to natural Taiwan 溫室: `greenhouse` → 溫室, `large_greenhouse` → 大型溫室. The source fusion morpheme is localized with Taiwan's standard term 核融合: `stellar_fusion_solar_panel` → 恆星核融合太陽能板. `upgrade_smelter` → 升級：熔煉 follows Taiwan's vanilla 熔煉 rather than literal 燒煉.
- **Deliberate source-semantics choices:** `basic/advanced/extended_item_sender` follow the zh source's 物品放置器 → 物品放置器 (not English-driven 發送器); the fluid siblings keep 發送器. `fluid_storage_upgrade` is rendered idiomatically as 流體儲存升級. `ae_crafting_read_upgrade` → AE 合成讀取升級; `ae_extraction_upgrade` → AE 提取升級. `precision_upgrade` → 精準升級. `goo_terminal` → 攜帶式凝膠終端機. JDT `droppert2` is adapted from its zh_cn wording to Taiwan's vanilla dropper term 投擲器 (高級投擲器), matching `extended_dropper` 擴展高級投擲器.
- **Punctuation and spacing:** Fullwidth colon ： is kept in JDT template/upgrade names (模板：…, 升級：…); AE upgrade names keep the space after AE as in the zh source; AE2 official strings keep their own spacing exactly.
- **Coined stems and names:** 岩髓, 燼萼, 垂星, 晦潮, 紋鑄, 折相, 潮幕水閘, 回刻合金 and 星稜 are retained as Traditional renderings of the source coinages. `sampled_stairs` uses 階梯. Proper-name dolls follow the zh source: 星野玩偶; 雲遊玩玩偶 (from the zh_cn name, normalizing the cloud and wander glyphs to 雲 and 遊 and preserving both 玩 glyphs); 麥淇淋玩偶.

## 3. Human-review list — official zh-TW name not verified (281 entries)

Every key below is either an own rendering or a zh_cn adaptation. None has a verified official zh-TW string; inclusion here is not a claim of official status.

### 3.1 All JDTE original names (238 keys in `names.json`)

```text
capacity_upgrade, ultimate_capacity_upgrade, overclock_upgrade, ultimate_overclock_upgrade, underclock_upgrade,
fluid_upgrade, fluid_storage_upgrade, generator_upgrade, range_upgrade, filter_upgrade, creative_upgrade,
fortune_upgrade, precision_upgrade, ae_acceleration_upgrade, ae_crafting_read_upgrade, ae_output_upgrade,
advanced_ae_output_upgrade, ae_extraction_upgrade, entity_acceleration_upgrade, essence_conversion_upgrade,
seed_conversion_upgrade, looting_upgrade, sharpness_upgrade, energy_brewing_upgrade, energy_overload_upgrade,
upgrade_storage, advanced_upgrade_storage, thunderstorm_upgrade, mixing_upgrade, ultimate_mixing_parallel_upgrade,
advanced_essence_conversion_upgrade, ultimate_essence_conversion_upgrade, basic_time_accelerator,
advanced_time_accelerator, extended_time_accelerator, advanced_entity_accelerator, extended_entity_accelerator,
time_freezer, extended_time_freezer, concentrated_solar_panel, singularity_solar_panel, stellar_fusion_solar_panel,
dimensional_collapse_solar_panel, creative_solar_panel, advanced_bio_crusher, extended_bio_crusher,
advanced_bio_extractor, extended_bio_extractor, advanced_gel_generator, extended_gel_generator, basic_glue_activator,
advanced_glue_activator, extended_glue_activator, basic_fluid_stabilizer, advanced_fluid_stabilizer,
extended_fluid_stabilizer, advanced_fluid_mixer, extended_fluid_mixer, advanced_infusion_machine,
extended_infusion_machine, advanced_potion_brewer, loot_fabricator, advanced_life_extractor, extended_life_extractor,
life_breeder, life_synthesis_vat, greenhouse, large_greenhouse, mineral_extractor, large_mineral_extractor,
bio_factory, crystal_incubator, charged_lightning_rod, extended_clicker, extended_generator,
extended_experience_holder, extended_fluid_generator, extended_block_breaker, extended_block_placer,
extended_block_swapper, extended_dropper, extended_sensor, extended_fluid_collector, extended_fluid_placer,
extended_upgrade, basic_item_sender, advanced_item_sender, extended_item_sender, basic_item_receiver,
advanced_item_receiver, extended_item_receiver, basic_fluid_sender, advanced_fluid_sender, extended_fluid_sender,
basic_fluid_receiver, advanced_fluid_receiver, extended_fluid_receiver, advanced_item_collector,
advanced_energy_transmitter, factory_packer, entity_suppressor, range_blocker, creative_energy_cell,
eclipsealloy_wrench, advanced_machine_settings_copier, ultimate_time_wand, time_multitool, ultimate_portal_gun,
big_fluid_tank, large_fuel_canister, large_pocket_generator, large_potion_canister, mineral_survey, crafting_pattern,
time_fluid_catalyst, life_apple, life_fluid_bucket, wither_essence, ender_dragon_essence, elder_guardian_essence,
wither_spawn_egg, ender_dragon_spawn_egg, repair_talisman, factory_package, xingye_fumo, cainiaoyo_fumo,
maiqilin_fumo, engineering_journal, rockmarrow_goo, embercalyx_goo, starpendant_goo, dusktide_goo,
mineral_mother_rock, raw_rockvein_iron_cluster, raw_rockvein_iron, rockvein_iron_ingot, rockvein_iron_block,
raw_ashbloom_gold_cluster, raw_ashbloom_gold, ashbloom_gold_ingot, ashbloom_gold_block, raw_starprism_cluster,
raw_starprism, starprism_ingot, starprism_block, raw_tide_etched_alloy_cluster, raw_tide_etched_alloy,
tide_etched_alloy_ingot, tide_etched_alloy_block, rockmarrow_soil, embercalyx_soil, starpendant_soil, dusktide_soil,
flintvein_coal, raw_flintvein_coal_cluster, flintvein_coal_block, scarlet_ember, raw_scarlet_ember_cluster,
scarlet_ember_block, starcrown_coal, raw_starcrown_coal_cluster, starcrown_coal_block, dusk_eclipse_ember,
raw_dusk_eclipse_ember_cluster, dusk_eclipse_ember_block, dusk_eclipse_fuel_bucket, flintvein_fuel_bucket,
scarlet_fuel_bucket, starcrown_fuel_bucket, unrefined_dusk_eclipse_fuel_bucket, unrefined_flintvein_fuel_bucket,
unrefined_scarlet_fuel_bucket, unrefined_starcrown_fuel_bucket, bio_mother_rock, life_goo, block_sampler,
pattern_goo, pattern_restore_goo, sampled_stairs, morph_goo, phase_block, tide_gate, terrain_goo, glow_goo,
glow_goo_brush, warm_light_torch, blazebloom_goo_fluid_bucket, dusktide_goo_fluid_bucket,
embercalyx_goo_fluid_bucket, glow_goo_fluid_bucket, life_goo_fluid_bucket, morph_goo_fluid_bucket,
parasitic_goo_fluid_bucket, pattern_goo_fluid_bucket, pattern_restore_goo_fluid_bucket, primogel_goo_fluid_bucket,
rockmarrow_goo_fluid_bucket, shadowpulse_goo_fluid_bucket, starpendant_goo_fluid_bucket, terrain_goo_fluid_bucket,
voidshimmer_goo_fluid_bucket, parasitic_goo, goo_brush, goo_controller, goo_terminal, player_clone_module,
clone_chamber, consciousness_core, advanced_consciousness_core, clone_life_support, memory_chip, life_support_module,
harvest_module, recovery_module, life_fluid_source, rockmarrow_goo_fluid_source, embercalyx_goo_fluid_source,
starpendant_goo_fluid_source, dusktide_goo_fluid_source, primogel_goo_fluid_source, blazebloom_goo_fluid_source,
voidshimmer_goo_fluid_source, shadowpulse_goo_fluid_source, life_goo_fluid_source, parasitic_goo_fluid_source,
terrain_goo_fluid_source, pattern_goo_fluid_source, pattern_restore_goo_fluid_source, glow_goo_fluid_source,
morph_goo_fluid_source, unrefined_flintvein_fuel_source, flintvein_fuel_source, unrefined_scarlet_fuel_source,
scarlet_fuel_source, unrefined_starcrown_fuel_source, starcrown_fuel_source, unrefined_dusk_eclipse_fuel_source,
dusk_eclipse_fuel_source
```

### 3.2 Just Dire Things materials adapted from official zh_cn (42 keys; no official zh-TW)

```text
justdirethings:blazegold_ingot, justdirethings:blockbreakert2, justdirethings:blockplacert2,
justdirethings:blockswappert2, justdirethings:celestigem, justdirethings:celestigem_block, justdirethings:clickert2,
justdirethings:coal_t2, justdirethings:coal_t3, justdirethings:droppert2, justdirethings:eclipsealloy_ingot,
justdirethings:eclipsealloy_paxel, justdirethings:energytransmitter, justdirethings:experienceholder,
justdirethings:ferricore_ingot, justdirethings:fluid_canister, justdirethings:fluidcollectort2,
justdirethings:fluidplacert2, justdirethings:fuel_canister, justdirethings:generatorfluidt1,
justdirethings:generatort1, justdirethings:gooblock_tier1, justdirethings:gooblock_tier2,
justdirethings:gooblock_tier3, justdirethings:gooblock_tier4, justdirethings:itemcollector,
justdirethings:machinesettingscopier, justdirethings:pocket_generator, justdirethings:polymorphic_catalyst,
justdirethings:portalgun_v2, justdirethings:potion_canister, justdirethings:sensort2,
justdirethings:template_celestigem, justdirethings:template_eclipsealloy, justdirethings:time_crystal,
justdirethings:time_crystal_block, justdirethings:time_wand, justdirethings:upgrade_blank,
justdirethings:upgrade_instabreak, justdirethings:upgrade_lawnmower, justdirethings:upgrade_oreminer,
justdirethings:upgrade_smelter
```

### 3.3 Just Dyna Things material without any official zh-TW (1 key)

```text
justdynathings:eclipse_alloy_solar_panel
```

### 3.4 Suggested first review targets

- `cainiaoyo_fumo` 雲遊玩玩偶: the key romanization (`cainiaoyo`) differs from both the zh source name and the English label; the rendering follows the zh source, but the doll's official proper-name spelling is unverified.
- Raw family (`raw_rockvein_iron*`, `raw_ashbloom_gold*`, `raw_starprism*`, `raw_tide_etched_alloy*`, `raw_flintvein_coal_cluster`, `raw_scarlet_ember_cluster`, `raw_starcrown_coal_cluster`, `raw_dusk_eclipse_ember_cluster`): 原礦/原礦簇 is a Taiwan-vocabulary adaptation of the source's 粗- prefix, not an official JDTE string; the four coal/ember raw clusters omit 簇 because the zh source does.
- `basic_item_sender`, `advanced_item_sender`, `extended_item_sender`: 物品放置器 follows zh_cn literally although English says Sender; confirm this inconsistency is intended to be preserved in zh-TW.
- Clone family (`clone_chamber`, `clone_life_support`, `life_support_module`, `harvest_module`, `recovery_module`): the clone morpheme is localized as 複製體; confirm whether lore/UI prefers 分身, 複製人或 another term.
- Generator family (`generator_upgrade`, `extended_generator`, `extended_fluid_generator`, `large_pocket_generator`, and JDT `generatort1`, `generatorfluidt1`, `pocket_generator`): unified to 發電機; `advanced_gel_generator`/`extended_gel_generator` use 凝膠產生器.
- Coined names and proper nouns: `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `pattern_*`, `sampled_stairs`, `phase_block`, `tide_gate`, `tide_etched_alloy_*`, `starprism_*`, `cainiaoyo_fumo`, `maiqilin_fumo`, `engineering_journal` (凝膠工程手記 rather than a literal rendering of English Goo Field Notes).
- JDT adaptations: `droppert2` 高級投擲器, `generatort1` 初級煤炭發電機, `generatorfluidt1` 初級燃液發電機, `pocket_generator` 攜帶式發電機, `upgrade_smelter` 升級：熔煉, `experienceholder` 經驗儲存器, `eclipsealloy_paxel` 蝕空合金鎬尖斧, `sensort2` 高級感測器.
