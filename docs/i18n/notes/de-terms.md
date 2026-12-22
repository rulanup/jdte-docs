# German (de) terminology notes — JDT Extras documentation

Scope: `.i18n/out/de/names.json` (238 JDTE item/block/fluid names) and `.i18n/out/de/materials.json` (118 external material names). Simplified Chinese was the semantic source of truth; the official English names were used only to disambiguate. Registered IDs are unchanged; no digits or tier labels were added; no value contains Han characters.

## 1. Official sources used

### Minecraft: Java Edition — vanilla `de_de` (66 of 66 `minecraft:*` materials)

- All 66 vanilla materials are the official in-game German item/block strings from the vanilla language data `assets/minecraft/lang/de_de.json`, Java Edition **1.21.4** assets, fetched from the `misode/mcmeta` mirror at ref `1.21.4-assets` (`https://raw.githubusercontent.com/misode/mcmeta/1.21.4-assets/assets/minecraft/lang/de_de.json`). Each value was read from `item.minecraft.<id>` where that string exists, otherwise from `block.minecraft.<id>` (e.g. `wheat` → item string `Weizen`, not the crop block string). These are in-game names, not dictionary translations.
- Non-literal or easily mistranslated strings verified in that file include: `redstone` → **Redstone-Staub**; `experience_bottle` → **Erfahrungsfläschchen**; `ender_eye` → **Enderauge**; `glow_ink_sac` → **Leuchttintenbeutel**; `glowstone_dust` → **Leuchtsteinstaub**; `quartz` → **Netherquarz**; `lodestone` → **Leitstein**; `lead` → **Leine**; `clay_ball` → **Tonklumpen**; `hay_block` → **Strohballen**; `grindstone` → **Schleifstein**; `rooted_dirt` → **Wurzelerde**; `tinted_glass` → **Getöntes Glas**; `red_stained_glass` → **Rotes Glas**; `polished_andesite` → **Polierter Andesit**; `golden_apple` → **Goldener Apfel**; `golden_carrot` → **Goldene Karotte**; `water_bucket` → **Wassereimer**; `blue_ice` → **Blaueis**; `slime_ball` → **Schleimball**; `prismarine_crystals` → **Prismarinkristalle**; `amethyst_cluster` → **Amethysthaufen**; `amethyst_shard` → **Amethystscherbe**; `glass_pane` → **Glasscheibe**; `iron_bars` → **Eisengitter**; `iron_hoe` → **Eisenhacke**; `diamond_pickaxe` → **Diamantspitzhacke**; `shears` → **Schere**; `stick` → **Stock**.
- Direction-sensitive pairs were taken exactly as the data gives them: `dispenser` → **Werfer**, `dropper` → **Spender**; `sticky_piston` → **Klebriger Kolben** (the 1.21.4 vanilla string; the shorthand “Klebkolben” does not appear in this data), `piston` → **Kolben**.
- Other official vanilla strings reused as building blocks inside JDTE renderings (the JDTE items themselves are not officially localized): entities Wither **Wither**, Ender Dragon **Enderdrache**, Elder Guardian **Großwächter**; spawn eggs **Wither-Spawn-Ei**, **Enderdrachen-Spawn-Ei**; enchantments Fortune **Glück**, Looting **Plünderung**, Sharpness **Schärfe** (→ `Glücks-Upgrade`, `Plünderungs-Upgrade`, `Schärfe-Upgrade`); **Blitzableiter** (lightning rod → `Geladener Blitzableiter`); **Fackel** (torch → `Warmlichtfackel`); **Braustand** (brewing stand).

### Applied Energistics 2 — official German values (6 of 6 `ae2:*` materials)

- Source: `.i18n/official/de.json` (the official AE2 German strings already extracted for this task). Used verbatim, including spacing and hyphenation:
  - `ae2:calculation_processor` → **Kalkulationsprozessor**
  - `ae2:export_bus` → **ME-Exportbus**
  - `ae2:import_bus` → **ME-Importbus**
  - `ae2:pattern_provider` → **ME Schablonen-Provider**
  - `ae2:speed_card` → **Beschleunigungskarte**
  - `ae2:wireless_receiver` → **Drahtlosempfänger**
- Upstream AE2 German (`AppliedEnergistics/Applied-Energistics-2`, branch `main`, `src/main/resources/assets/ae2/lang/de_de.json`) was read for terminology only. It uses **Fertigung** for crafting and **Schablone** for pattern (e.g. `item.ae2.crafting_pattern` = “Fertigungsschablone”, `gui.ae2.CraftingStatus` = “Fertigungsstatus”). This informed the JDTE renderings `crafting_pattern` → **Fertigungsschablone** and `ae_crafting_read_upgrade` → **AE-Fertigungs-Lese-Upgrade**; those two are not official AE2 or JDTE item names.

### Mystical Agriculture — official repository German file (3 of 3 `mysticalagriculture:*` materials)

- Not present in the supplied `.i18n/official/de.json`; fetched from the official upstream repository `BlakeBr0/MysticalAgriculture`, branch `26.1`, `src/main/resources/assets/mysticalagriculture/lang/de_de.json` (`https://raw.githubusercontent.com/BlakeBr0/MysticalAgriculture/26.1/src/main/resources/assets/mysticalagriculture/lang/de_de.json`). Item strings used verbatim:
  - `mysticalagriculture:inferium_essence` → **Inferiumessenz**
  - `mysticalagriculture:prosperity_seed_base` → **Prosperiumsamenbasis**
  - `mysticalagriculture:prosperity_shard` → **Prosperiumsplitter**
- If the project accepts only values from the supplied `.i18n/official/` extracts, these three should be re-confirmed; they are official upstream strings, not inventions.

### Just Dire Things, Just Dyna Things and JDT Extras

- No official German language file was supplied for JDT, JDT Dyna Things or JDTE. **All 238 values in `names.json` are own renderings**, not official in-game strings. **The 42 `justdirethings:*` and the single `justdynathings:*` material names are also own renderings**, based on the official English JDT names and natural German Minecraft-mod terminology. No source citation is claimed for them.

## 2. Own-rendering conventions

### Tiers and upgrades

- **Tier adjectives:** 初级 → **Einfach-** (Einfacher/Einfache/Einfaches); 高级 → **Fortgeschritten-**; 扩展 → **Erweitert-**; 顶级 → **Ultimativ-**; 大型 → **Groß-** (Großer/Großes); 创造 → **Kreativ-**; 未精炼的 → **unraffiniert** (dative `unraffiniertem` after `mit`). In JDT material names 初级 (Simple/T1) → Einfacher and 高级 (T2) → Fortgeschrittener.
- **Stacked 扩展高级:** the Chinese source explicitly says 扩展高级 in `extended_time_accelerator`, `extended_clicker`, `extended_block_breaker`, `extended_block_placer`, `extended_block_swapper`, `extended_dropper`, `extended_sensor`, `extended_fluid_collector` and `extended_fluid_placer`; these are rendered literally as **Erweiterter fortgeschrittener …**. Extended names without 高级 in Chinese are simply **Erweiterter/Erweiterte/Erweitertes …** (e.g. `extended_bio_crusher`, `extended_generator`, `extended_infusion_machine`, `extended_time_freezer`, `extended_upgrade`).
- **升级 → Upgrade** (neuter). Card names are hyphenated compounds: `Kapazitäts-Upgrade`, `Übertaktungs-Upgrade`, `Untertaktungs-Upgrade`, `Flüssigkeits-Upgrade`, `Flüssigkeitsspeicher-Upgrade`, `Generator-Upgrade`, `Reichweiten-Upgrade`, `Filter-Upgrade`, `Kreativ-Upgrade`, `Glücks-Upgrade`, `Präzisions-Upgrade`, `AE-Beschleunigungs-Upgrade`, `AE-Fertigungs-Lese-Upgrade`, `AE-Ausgabe-Upgrade`, `AE-Extraktions-Upgrade`, `Entitäten-Beschleunigungs-Upgrade`, `Essenz-Umwandlungs-Upgrade`, `Samen-Umwandlungs-Upgrade`, `Plünderungs-Upgrade`, `Schärfe-Upgrade`, `Energie-Brau-Upgrade`, `Energie-Überlastungs-Upgrade`, `Gewitter-Upgrade`, `Parallel-Misch-Upgrade`. 顶级 cards take neuter **Ultimatives …-Upgrade**; 高级 cards **Fortgeschrittenes …-Upgrade**; `extended_upgrade` → **Erweitertes Upgrade**. `upgrade_storage` → **Upgrade-Speicher** (advanced: **Fortgeschrittener Upgrade-Speicher**).
- `mixing_upgrade` / `ultimate_mixing_parallel_upgrade` (混合并行) are reordered to natural German **Parallel-Misch-Upgrade** / **Ultimatives Parallel-Misch-Upgrade**. `fortune_upgrade` uses linking -s: **Glücks-Upgrade**.

### Fluids, goo, buckets and soil

- **流体 → Flüssigkeit** everywhere (Flüssigkeits- in compounds: `Flüssigkeitsstabilisator`, `Flüssigkeitsmischer`, `Flüssigkeitssammler`, `Flüssigkeitsplatzierer`, `Flüssigkeitssender`, `Flüssigkeitsempfänger`, `Flüssigkeitskanister`, `Flüssigkeitstank`, `Zeitflüssigkeit`, `Lebensflüssigkeit`).
- **燃液 → Brennstoff** and **燃料 → Brennstoff** (so `extended_fluid_generator` 扩展燃液发电器 → **Erweiterter Brennstoffgenerator**, `generatorfluidt1` → **Einfacher Brennstoffgenerator**; `fuel_canister` → **Brennstoffkanister**, `large_fuel_canister` → **Großer Brennstoffkanister**). 煤炭发电器 → **Kohlegenerator**. 煤炭 → **Kohle**; 烬质 → **Glut**.
- **凝胶 → Gel** everywhere. JDT's four official-English goo blocks are rendered **Primogel-Gel**, **Lohenknospe-Gel**, **Leerenschimmer-Gel**, **Schattenpuls-Gel**; the same stems are reused in JDTE's goo fluids. JDTE's own goo items: **Felsmark-Gel**, **Glutkelch-Gel**, **Sternanhänger-Gel**, **Dämmerflut-Gel**, **Lebensgel**, **Parasiten-Gel**, **Gelände-Gel**, **Leuchtgel**, **Wandelgel**, **Mustergel**, **Muster-Wiederherstellungsgel**.
- **凝胶流体 → [goo name]-Flüssigkeit** (e.g. `rockmarrow_goo_fluid_source` → **Felsmark-Gel-Flüssigkeit**, `glow_goo_fluid_source` → **Leuchtgel-Flüssigkeit**). **土壤 → …-Gel-Erde** (`rockmarrow_soil` → **Felsmark-Gel-Erde**). 刷 → **Pinsel** (`glow_goo_brush` → **Leuchtgel-Pinsel**, `goo_brush` 寄生凝胶刷 → **Parasiten-Gel-Pinsel**).
- **Buckets:** all fluid buckets use the natural German pattern **Eimer mit …** (nominative fluid name; `unraffiniertem` in the dative after `mit`), e.g. `life_fluid_bucket` → **Eimer mit Lebensflüssigkeit**, `flintvein_fuel_bucket` → **Eimer mit Flintader-Brennstoff**, `unrefined_scarlet_fuel_bucket` → **Eimer mit unraffiniertem Scharlachflammen-Brennstoff**, `primogel_goo_fluid_bucket` → **Eimer mit Primogel-Gel-Flüssigkeit**. `life_fluid_source` 生命流体 is **Lebensflüssigkeit**.

### Coined stems (proper-name-like material names)

- **JDTE gels:** rockmarrow → **Felsmark**; embercalyx → **Glutkelch**; starpendant → **Sternanhänger**; dusktide → **Dämmerflut**; life → **Lebens-**; parasitic → **Parasiten-**; terrain → **Gelände-**; glow → **Leucht-** (Leuchtgel); morph → **Wandel-** (Wandelgel); pattern → **Muster-** (Mustergel), pattern restore → **Muster-Wiederherstellungs-** (Muster-Wiederherstellungsgel); `sampled_stairs` 纹铸楼梯 → **Mustertreppe**.
- **JDT official-English stems:** Primogel → **Primogel** (kept); Blazebloom → **Lohenknospe**; VoidShimmer → **Leerenschimmer**; Shadowpulse → **Schattenpuls**; Blazegold → **Lohengold**; Ferricore → **Eisenkern**; Celestigem → **Himmelskristall**; Eclipse Alloy → **Eclipse-Legierung**; Blaze Ember → **Lohenglut**; Voidflame Coal → **Leerenflammen-Kohle**; Paxel kept as the modded loanword **Paxel**; Template → **Vorlage:**; JDT's `Upgrade: …` colon pattern is kept (**Upgrade: Leer**, **Upgrade: Sofortabbau**, **Upgrade: Rasenmäher**, **Upgrade: Erzabbau**, **Upgrade: Schmelzen**).
- **JDTE metals/ores:** rockvein iron → **Felsadereisen**; ashbloom gold → **Aschblütengold**; starprism → **Sternprisma**; tide-etched alloy → **Gezeitenätzlegierung**. 粗 for raw metals → **Roh-** prefix (`Roh-Felsadereisen`, `Roh-Aschblütengold`, `Roh-Sternprisma`, `Roh-Gezeitenätzlegierung`); 矿簇 → **-Cluster** only where Chinese has 矿簇 (`Roh-Felsadereisen-Cluster`, `Roh-Aschblütengold-Cluster`, `Roh-Sternprisma-Cluster`, `Roh-Gezeitenätzlegierungs-Cluster`). 锭 → **Barren** (`Felsadereisenbarren`, `Aschblütengoldbarren`, `Sternprisma-Barren`, `Gezeitenätzlegierungsbarren`); 块 → **Block/block** (`Felsadereisenblock`, `Aschblütengoldblock`, `Sternprisma-Block`, `Gezeitenätzlegierungsblock`).
- **JDTE coals, embers and fuels:** flintvein → **Flintader**; scarlet (绯焰) → **Scharlachflammen-**; starcrown → **Sternenkronen-**; dusk eclipse (晦蚀) → **Dämmerfinsternis-**. Coals/embers: **Flintader-Kohle**, **Scharlachflammen-Glut**, **Sternenkronen-Kohle**, **Dämmerfinsternis-Glut**; raw forms prefix **Roh-**; blocks append **-Kohleblock** / **-Glutblock**. Fuels are **[stem]-Brennstoff** (unrefined: **Unraffinierter [stem]-Brennstoff**). The raw coal/ember keys (`raw_flintvein_coal_cluster`, `raw_scarlet_ember_cluster`, `raw_starcrown_coal_cluster`, `raw_dusk_eclipse_ember_cluster`) have no 簇/Cluster in the Chinese source, so no “Cluster” was added even though the English reference says “Cluster”.

### Core vocabulary and devices

- **物品 → Item** (common loanword in the German Minecraft community): **Item-Sender**, **Item-Empfänger**, **Item-Sammler**. The Chinese names `basic/advanced/extended_item_sender` use 物品放置器, but the official English names (Sender) and their function disambiguate them from real placers (方块放置器/流体放置器 → **Blockplatzierer** / **Flüssigkeitsplatzierer**); the senders are therefore rendered **Item-Sender**, not “Platzierer”. 发送器 → **Sender** (`Flüssigkeitssender`); 接收器 → **Empfänger** (`Item-Empfänger`, `Flüssigkeitsempfänger`); 拾取器/收集器 → **Sammler**; 传输器 → **Transmitter**; 提取器 → **Extraktor** (Bio-Extraktor, Lebensextraktor, Mineralienextraktor); 破坏器 → **Brecher**; 粉碎机 → **Zerkleinerer** (Bio-Zerkleinerer); 发生器/发电机 → **Generator** (Gelgenerator, Kohlegenerator, Brennstoffgenerator); 激活器 → **Aktivator** (Kleber-Aktivator); 稳定器 → **Stabilisator**; 混合器 → **Mischer**; 灌注机 → **Infusionsmaschine**; 炼药机 → **Trankbrauer**; 繁育器 → **Lebenszuchtgerät**; 合成舱 → **Lebenssynthesekammer**; 培育机 → **Kristallinkubator**; 打包机 → **Fabrik-Verpacker**; 抑制器 → **Unterdrücker**; 屏蔽器 → **Reichweiten-Blocker**; 能量单元 → **Energiezelle**; 护符 → **Talisman**; 手记 → **Ingenieurhandbuch**.
- **升级/替换/触发词:** 替换器 → **Austauscher** (`blockswappert2` 高级替换器 → **Fortgeschrittener Austauscher**; `extended_block_swapper` → **Erweiterter fortgeschrittener Blockaustauscher**); 投掷器/投物器 (Dropper) → official vanilla **Spender**; 点击器 → **Klicker**; 传感器 → **Sensor**; 闪电/引雷针 → official **Blitzableiter** (`Geladener Blitzableiter`); 时间定格器 → **Zeitstopp-Gerät**; 传送枪 → **Portalwaffe**; 多功能时间工具 → **Zeit-Multitool**; 便携 → **tragbar/Taschen-** (`Tragbares Gelterminal`, `Taschengenerator`, `Großer Taschengenerator`); 凝胶网络控制器 → **Gel-Netzwerk-Controller**; 分身模块 → **Klonmodul**; 克隆培育舱 → **Klonzuchtkammer**; 意识核心 → **Bewusstseinskern**; 维生站/维生模块 → **Klon-Lebenserhaltungsstation** / **Klon-Lebenserhaltungsmodul**; 记忆芯片 → **Gedächtnischip**; 采集模块 → **Klon-Erntemodul**; 回收模块 → **Klon-Bergungsmodul**; 矿物清单 → **Mineralienübersicht**; 母岩 → **Muttergestein** (`Mineralien-Muttergestein`, `Bio-Muttergestein`); 方块取样器 → **Blockprobennehmer**; 折相方块 → **Phasenblock**; 潮幕水闸 → **Gezeitenschleuse**; 暖光火把 → **Warmlichtfackel**; 合成样板 → **Fertigungsschablone**; 时间流体催化剂 → **Zeitflüssigkeits-Katalysator**; 修复护符 → **Reparatur-Talisman**; 工厂包裹 → **Fabrikpaket**.
- **Fumo dolls:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` are treated as personal names taken from the official English reference (**Xingye**, **Yunyouwan**, **Maiqilin**); 玩偶 is rendered with the community loanword **Fumo** → **Xingye-Fumo**, **Yunyouwan-Fumo**, **Maiqilin-Fumo**. Note that the Chinese key `cainiaoyo_fumo` and its value 云游玩玩偶 point to Yunyouwan, matching the English name.
- **Solar panels:** 太阳能板 → **Solarpanel**; `concentrated` → **Konzentriertes**, `singularity` → **Singularitäts-**, `stellar fusion` → **Sternenfusions-**, `dimensional collapse` → **Dimensionskollaps-**, `creative` → **Kreativ-**, JDT Dyna **Eclipse-Legierungs-Solarpanel**. 聚能 is understood as concentrated energy.

### Orthography and style

- German nouns are capitalized. Adjectives are capitalized only when they are the first word of the item name; following adjectives are lowercase, following the official vanilla pattern “Verzauberter goldener Apfel”. Hence **Erweiterter fortgeschrittener Klicker**, **Fortgeschrittener Zeitbeschleuniger**, **Einfacher Zeitbeschleuniger**. In the `Eimer mit …` pattern the adjective after `mit` is lowercase (`unraffiniertem`).
- Hyphens are used to segment acronyms (AE-, ME- only where official), coined stems, and long compounds so they stay readable (**Eclipse-Legierungs-Schraubenschlüssel**, **Klon-Lebenserhaltungsstation**, **Zeitflüssigkeits-Katalysator**, **Roh-Gezeitenätzlegierungs-Cluster**). Official values keep their original spacing exactly (`ME Schablonen-Provider` has a space; `ME-Exportbus` and `ME-Importbus` do not).
- Acronyms are untouched: only **AE** appears in `names.json`; AE2/ME occur only in official material strings. No English tier digits (T1/T2) were introduced; 扩展高级 is expressed with words, not a numeral.
- For German prose using this base: neutral or informal **du**-form consistently (lowercase `du`, `dein`); keep **FE, mB, FE/t, TPS, AE, AE2, ME, JDT, JDTE, JEI, EMI, GUI** unchanged; compound nouns as in this glossary, with hyphenation for long forms. Terms such as “Gel”, “Flüssigkeit” and “Brennstoff” are used consistently as nouns in running text too.

## 3. Official name not verified — human review

### 3.1 `materials.json`: 43 of 118 entries have no official German name

Verified official: 66 vanilla + 6 AE2 + 3 Mystical Agriculture = 75. The remaining 43 entries below are own renderings. Listed in full:

- `justdirethings:blazegold_ingot` → **Lohengoldbarren**
- `justdirethings:blockbreakert2` → **Fortgeschrittener Blockbrecher**
- `justdirethings:blockplacert2` → **Fortgeschrittener Blockplatzierer**
- `justdirethings:blockswappert2` → **Fortgeschrittener Austauscher**
- `justdirethings:celestigem` → **Himmelskristall**
- `justdirethings:celestigem_block` → **Himmelskristallblock**
- `justdirethings:clickert2` → **Fortgeschrittener Klicker**
- `justdirethings:coal_t2` → **Lohenglut**
- `justdirethings:coal_t3` → **Leerenflammen-Kohle**
- `justdirethings:droppert2` → **Fortgeschrittener Spender**
- `justdirethings:eclipsealloy_ingot` → **Eclipse-Legierungsbarren**
- `justdirethings:eclipsealloy_paxel` → **Eclipse-Legierungs-Paxel**
- `justdirethings:energytransmitter` → **Energie-Transmitter**
- `justdirethings:experienceholder` → **Erfahrungsspeicher**
- `justdirethings:ferricore_ingot` → **Eisenkernbarren**
- `justdirethings:fluid_canister` → **Flüssigkeitskanister**
- `justdirethings:fluidcollectort2` → **Fortgeschrittener Flüssigkeitssammler**
- `justdirethings:fluidplacert2` → **Fortgeschrittener Flüssigkeitsplatzierer**
- `justdirethings:fuel_canister` → **Brennstoffkanister**
- `justdirethings:generatorfluidt1` → **Einfacher Brennstoffgenerator**
- `justdirethings:generatort1` → **Einfacher Kohlegenerator**
- `justdirethings:gooblock_tier1` → **Primogel-Gel**
- `justdirethings:gooblock_tier2` → **Lohenknospe-Gel**
- `justdirethings:gooblock_tier3` → **Leerenschimmer-Gel**
- `justdirethings:gooblock_tier4` → **Schattenpuls-Gel**
- `justdirethings:itemcollector` → **Item-Sammler**
- `justdirethings:machinesettingscopier` → **Maschinen-Einstellungs-Kopierer**
- `justdirethings:pocket_generator` → **Taschengenerator**
- `justdirethings:polymorphic_catalyst` → **Polymorpher Katalysator**
- `justdirethings:portalgun_v2` → **Fortgeschrittene Portalwaffe**
- `justdirethings:potion_canister` → **Trankkanister**
- `justdirethings:sensort2` → **Fortgeschrittener Sensor**
- `justdirethings:template_celestigem` → **Vorlage: Himmelskristall**
- `justdirethings:template_eclipsealloy` → **Vorlage: Eclipse-Legierung**
- `justdirethings:time_crystal` → **Zeitkristall**
- `justdirethings:time_crystal_block` → **Zeitkristallblock**
- `justdirethings:time_wand` → **Zeitstab**
- `justdirethings:upgrade_blank` → **Upgrade: Leer**
- `justdirethings:upgrade_instabreak` → **Upgrade: Sofortabbau**
- `justdirethings:upgrade_lawnmower` → **Upgrade: Rasenmäher**
- `justdirethings:upgrade_oreminer` → **Upgrade: Erzabbau**
- `justdirethings:upgrade_smelter` → **Upgrade: Schmelzen**
- `justdynathings:eclipse_alloy_solar_panel` → **Eclipse-Legierungs-Solarpanel**

Highest-risk items in this group: the invented JDT metal/ember/goo names (`Ferricore` → Eisenkern, `Celestigem` → Himmelskristall, `Blazegold` → Lohengold, `Eclipse Alloy` → Eclipse-Legierung, `Blaze Ember` → Lohenglut, `Voidflame Coal` → Leerenflammen-Kohle, the four gooblock names); the kept loanword **Paxel**; and the five JDT `Upgrade: …` strings (`Upgrade: Leer`, `Upgrade: Sofortabbau`, `Upgrade: Erzabbau`, `Upgrade: Schmelzen`, `Upgrade: Rasenmäher`).

### 3.2 `names.json`: all 238 of 238 entries have no official German name

No official JDTE German localization was supplied (or is claimed to exist); every value is a proposal. The complete review register follows, in source order.


**Upgrade cards and upgrade storage** (32)

- `capacity_upgrade` → **Kapazitäts-Upgrade**
- `ultimate_capacity_upgrade` → **Ultimatives Kapazitäts-Upgrade**
- `overclock_upgrade` → **Übertaktungs-Upgrade**
- `ultimate_overclock_upgrade` → **Ultimatives Übertaktungs-Upgrade**
- `underclock_upgrade` → **Untertaktungs-Upgrade**
- `fluid_upgrade` → **Flüssigkeits-Upgrade**
- `fluid_storage_upgrade` → **Flüssigkeitsspeicher-Upgrade**
- `generator_upgrade` → **Generator-Upgrade**
- `range_upgrade` → **Reichweiten-Upgrade**
- `filter_upgrade` → **Filter-Upgrade**
- `creative_upgrade` → **Kreativ-Upgrade**
- `fortune_upgrade` → **Glücks-Upgrade**
- `precision_upgrade` → **Präzisions-Upgrade**
- `ae_acceleration_upgrade` → **AE-Beschleunigungs-Upgrade**
- `ae_crafting_read_upgrade` → **AE-Fertigungs-Lese-Upgrade**
- `ae_output_upgrade` → **AE-Ausgabe-Upgrade**
- `advanced_ae_output_upgrade` → **Fortgeschrittenes AE-Ausgabe-Upgrade**
- `ae_extraction_upgrade` → **AE-Extraktions-Upgrade**
- `entity_acceleration_upgrade` → **Entitäten-Beschleunigungs-Upgrade**
- `essence_conversion_upgrade` → **Essenz-Umwandlungs-Upgrade**
- `seed_conversion_upgrade` → **Samen-Umwandlungs-Upgrade**
- `looting_upgrade` → **Plünderungs-Upgrade**
- `sharpness_upgrade` → **Schärfe-Upgrade**
- `energy_brewing_upgrade` → **Energie-Brau-Upgrade**
- `energy_overload_upgrade` → **Energie-Überlastungs-Upgrade**
- `upgrade_storage` → **Upgrade-Speicher**
- `advanced_upgrade_storage` → **Fortgeschrittener Upgrade-Speicher**
- `thunderstorm_upgrade` → **Gewitter-Upgrade**
- `mixing_upgrade` → **Parallel-Misch-Upgrade**
- `ultimate_mixing_parallel_upgrade` → **Ultimatives Parallel-Misch-Upgrade**
- `advanced_essence_conversion_upgrade` → **Fortgeschrittenes Essenz-Umwandlungs-Upgrade**
- `ultimate_essence_conversion_upgrade` → **Ultimatives Essenz-Umwandlungs-Upgrade**

**Time devices, solar panels** (12)

- `basic_time_accelerator` → **Einfacher Zeitbeschleuniger**
- `advanced_time_accelerator` → **Fortgeschrittener Zeitbeschleuniger**
- `extended_time_accelerator` → **Erweiterter fortgeschrittener Zeitbeschleuniger**
- `advanced_entity_accelerator` → **Fortgeschrittener Entitätenbeschleuniger**
- `extended_entity_accelerator` → **Erweiterter Entitätenbeschleuniger**
- `time_freezer` → **Zeitstopp-Gerät**
- `extended_time_freezer` → **Erweitertes Zeitstopp-Gerät**
- `concentrated_solar_panel` → **Konzentriertes Solarpanel**
- `singularity_solar_panel` → **Singularitäts-Solarpanel**
- `stellar_fusion_solar_panel` → **Sternenfusions-Solarpanel**
- `dimensional_collapse_solar_panel` → **Dimensionskollaps-Solarpanel**
- `creative_solar_panel` → **Kreativ-Solarpanel**

**Machines and devices** (29)

- `advanced_bio_crusher` → **Fortgeschrittener Bio-Zerkleinerer**
- `extended_bio_crusher` → **Erweiterter Bio-Zerkleinerer**
- `advanced_bio_extractor` → **Fortgeschrittener Bio-Extraktor**
- `extended_bio_extractor` → **Erweiterter Bio-Extraktor**
- `advanced_gel_generator` → **Fortgeschrittener Gelgenerator**
- `extended_gel_generator` → **Erweiterter Gelgenerator**
- `basic_glue_activator` → **Einfacher Kleber-Aktivator**
- `advanced_glue_activator` → **Fortgeschrittener Kleber-Aktivator**
- `extended_glue_activator` → **Erweiterter Kleber-Aktivator**
- `basic_fluid_stabilizer` → **Einfacher Flüssigkeitsstabilisator**
- `advanced_fluid_stabilizer` → **Fortgeschrittener Flüssigkeitsstabilisator**
- `extended_fluid_stabilizer` → **Erweiterter Flüssigkeitsstabilisator**
- `advanced_fluid_mixer` → **Fortgeschrittener Flüssigkeitsmischer**
- `extended_fluid_mixer` → **Erweiterter Flüssigkeitsmischer**
- `advanced_infusion_machine` → **Fortgeschrittene Infusionsmaschine**
- `extended_infusion_machine` → **Erweiterte Infusionsmaschine**
- `advanced_potion_brewer` → **Fortgeschrittener Trankbrauer**
- `loot_fabricator` → **Beutefabrikator**
- `advanced_life_extractor` → **Fortgeschrittener Lebensextraktor**
- `extended_life_extractor` → **Erweiterter Lebensextraktor**
- `life_breeder` → **Lebenszuchtgerät**
- `life_synthesis_vat` → **Lebenssynthesekammer**
- `greenhouse` → **Gewächshaus**
- `large_greenhouse` → **Großes Gewächshaus**
- `mineral_extractor` → **Mineralienextraktor**
- `large_mineral_extractor` → **Großer Mineralienextraktor**
- `bio_factory` → **Biofabrik**
- `crystal_incubator` → **Kristallinkubator**
- `charged_lightning_rod` → **Geladener Blitzableiter**

**Extended machines and Extended Upgrade** (12)

- `extended_clicker` → **Erweiterter fortgeschrittener Klicker**
- `extended_generator` → **Erweiterter Kohlegenerator**
- `extended_experience_holder` → **Erweiterter Erfahrungsspeicher**
- `extended_fluid_generator` → **Erweiterter Brennstoffgenerator**
- `extended_block_breaker` → **Erweiterter fortgeschrittener Blockbrecher**
- `extended_block_placer` → **Erweiterter fortgeschrittener Blockplatzierer**
- `extended_block_swapper` → **Erweiterter fortgeschrittener Blockaustauscher**
- `extended_dropper` → **Erweiterter fortgeschrittener Spender**
- `extended_sensor` → **Erweiterter fortgeschrittener Sensor**
- `extended_fluid_collector` → **Erweiterter fortgeschrittener Flüssigkeitssammler**
- `extended_fluid_placer` → **Erweiterter fortgeschrittener Flüssigkeitsplatzierer**
- `extended_upgrade` → **Erweitertes Upgrade**

**Logistics, devices and tools** (20)

- `basic_item_sender` → **Einfacher Item-Sender**
- `advanced_item_sender` → **Fortgeschrittener Item-Sender**
- `extended_item_sender` → **Erweiterter Item-Sender**
- `basic_item_receiver` → **Einfacher Item-Empfänger**
- `advanced_item_receiver` → **Fortgeschrittener Item-Empfänger**
- `extended_item_receiver` → **Erweiterter Item-Empfänger**
- `basic_fluid_sender` → **Einfacher Flüssigkeitssender**
- `advanced_fluid_sender` → **Fortgeschrittener Flüssigkeitssender**
- `extended_fluid_sender` → **Erweiterter Flüssigkeitssender**
- `basic_fluid_receiver` → **Einfacher Flüssigkeitsempfänger**
- `advanced_fluid_receiver` → **Fortgeschrittener Flüssigkeitsempfänger**
- `extended_fluid_receiver` → **Erweiterter Flüssigkeitsempfänger**
- `advanced_item_collector` → **Fortgeschrittener Item-Sammler**
- `advanced_energy_transmitter` → **Fortgeschrittener Energie-Transmitter**
- `factory_packer` → **Fabrik-Verpacker**
- `entity_suppressor` → **Entitäten-Unterdrücker**
- `range_blocker` → **Reichweiten-Blocker**
- `creative_energy_cell` → **Kreativ-Energiezelle**
- `eclipsealloy_wrench` → **Eclipse-Legierungs-Schraubenschlüssel**
- `advanced_machine_settings_copier` → **Fortgeschrittener Maschinen-Einstellungs-Kopierer**

**Tools, items, boss drops and decorative items** (23)

- `ultimate_time_wand` → **Ultimativer Zeitstab**
- `time_multitool` → **Zeit-Multitool**
- `ultimate_portal_gun` → **Ultimative Portalwaffe**
- `big_fluid_tank` → **Großer Flüssigkeitstank**
- `large_fuel_canister` → **Großer Brennstoffkanister**
- `large_pocket_generator` → **Großer Taschengenerator**
- `large_potion_canister` → **Großer Trankkanister**
- `mineral_survey` → **Mineralienübersicht**
- `crafting_pattern` → **Fertigungsschablone**
- `time_fluid_catalyst` → **Zeitflüssigkeits-Katalysator**
- `life_apple` → **Lebensapfel**
- `life_fluid_bucket` → **Eimer mit Lebensflüssigkeit**
- `wither_essence` → **Wither-Essenz**
- `ender_dragon_essence` → **Enderdrachen-Essenz**
- `elder_guardian_essence` → **Großwächter-Essenz**
- `wither_spawn_egg` → **Wither-Spawn-Ei**
- `ender_dragon_spawn_egg` → **Enderdrachen-Spawn-Ei**
- `repair_talisman` → **Reparatur-Talisman**
- `factory_package` → **Fabrikpaket**
- `xingye_fumo` → **Xingye-Fumo**
- `cainiaoyo_fumo` → **Yunyouwan-Fumo**
- `maiqilin_fumo` → **Maiqilin-Fumo**
- `engineering_journal` → **Gel-Ingenieurhandbuch**

**JDTE goo items** (4)

- `rockmarrow_goo` → **Felsmark-Gel**
- `embercalyx_goo` → **Glutkelch-Gel**
- `starpendant_goo` → **Sternanhänger-Gel**
- `dusktide_goo` → **Dämmerflut-Gel**

**Mother rocks, metals, raw clusters and soils** (21)

- `mineral_mother_rock` → **Mineralien-Muttergestein**
- `raw_rockvein_iron_cluster` → **Roh-Felsadereisen-Cluster**
- `raw_rockvein_iron` → **Roh-Felsadereisen**
- `rockvein_iron_ingot` → **Felsadereisenbarren**
- `rockvein_iron_block` → **Felsadereisenblock**
- `raw_ashbloom_gold_cluster` → **Roh-Aschblütengold-Cluster**
- `raw_ashbloom_gold` → **Roh-Aschblütengold**
- `ashbloom_gold_ingot` → **Aschblütengoldbarren**
- `ashbloom_gold_block` → **Aschblütengoldblock**
- `raw_starprism_cluster` → **Roh-Sternprisma-Cluster**
- `raw_starprism` → **Roh-Sternprisma**
- `starprism_ingot` → **Sternprisma-Barren**
- `starprism_block` → **Sternprisma-Block**
- `raw_tide_etched_alloy_cluster` → **Roh-Gezeitenätzlegierungs-Cluster**
- `raw_tide_etched_alloy` → **Roh-Gezeitenätzlegierung**
- `tide_etched_alloy_ingot` → **Gezeitenätzlegierungsbarren**
- `tide_etched_alloy_block` → **Gezeitenätzlegierungsblock**
- `rockmarrow_soil` → **Felsmark-Gel-Erde**
- `embercalyx_soil` → **Glutkelch-Gel-Erde**
- `starpendant_soil` → **Sternanhänger-Gel-Erde**
- `dusktide_soil` → **Dämmerflut-Gel-Erde**

**Coals, embers and fuel buckets** (20)

- `flintvein_coal` → **Flintader-Kohle**
- `raw_flintvein_coal_cluster` → **Roh-Flintader-Kohle**
- `flintvein_coal_block` → **Flintader-Kohleblock**
- `scarlet_ember` → **Scharlachflammen-Glut**
- `raw_scarlet_ember_cluster` → **Roh-Scharlachflammen-Glut**
- `scarlet_ember_block` → **Scharlachflammen-Glutblock**
- `starcrown_coal` → **Sternenkronen-Kohle**
- `raw_starcrown_coal_cluster` → **Roh-Sternenkronen-Kohle**
- `starcrown_coal_block` → **Sternenkronen-Kohleblock**
- `dusk_eclipse_ember` → **Dämmerfinsternis-Glut**
- `raw_dusk_eclipse_ember_cluster` → **Roh-Dämmerfinsternis-Glut**
- `dusk_eclipse_ember_block` → **Dämmerfinsternis-Glutblock**
- `dusk_eclipse_fuel_bucket` → **Eimer mit Dämmerfinsternis-Brennstoff**
- `flintvein_fuel_bucket` → **Eimer mit Flintader-Brennstoff**
- `scarlet_fuel_bucket` → **Eimer mit Scharlachflammen-Brennstoff**
- `starcrown_fuel_bucket` → **Eimer mit Sternenkronen-Brennstoff**
- `unrefined_dusk_eclipse_fuel_bucket` → **Eimer mit unraffiniertem Dämmerfinsternis-Brennstoff**
- `unrefined_flintvein_fuel_bucket` → **Eimer mit unraffiniertem Flintader-Brennstoff**
- `unrefined_scarlet_fuel_bucket` → **Eimer mit unraffiniertem Scharlachflammen-Brennstoff**
- `unrefined_starcrown_fuel_bucket` → **Eimer mit unraffiniertem Sternenkronen-Brennstoff**

**Mother rock, goo and special blocks** (13)

- `bio_mother_rock` → **Bio-Muttergestein**
- `life_goo` → **Lebensgel**
- `block_sampler` → **Blockprobennehmer**
- `pattern_goo` → **Mustergel**
- `pattern_restore_goo` → **Muster-Wiederherstellungsgel**
- `sampled_stairs` → **Mustertreppe**
- `morph_goo` → **Wandelgel**
- `phase_block` → **Phasenblock**
- `tide_gate` → **Gezeitenschleuse**
- `terrain_goo` → **Gelände-Gel**
- `glow_goo` → **Leuchtgel**
- `glow_goo_brush` → **Leuchtgel-Pinsel**
- `warm_light_torch` → **Warmlichtfackel**

**Goo fluid buckets, brushes and network items** (19)

- `blazebloom_goo_fluid_bucket` → **Eimer mit Lohenknospe-Gel-Flüssigkeit**
- `dusktide_goo_fluid_bucket` → **Eimer mit Dämmerflut-Gel-Flüssigkeit**
- `embercalyx_goo_fluid_bucket` → **Eimer mit Glutkelch-Gel-Flüssigkeit**
- `glow_goo_fluid_bucket` → **Eimer mit Leuchtgel-Flüssigkeit**
- `life_goo_fluid_bucket` → **Eimer mit Lebensgel-Flüssigkeit**
- `morph_goo_fluid_bucket` → **Eimer mit Wandelgel-Flüssigkeit**
- `parasitic_goo_fluid_bucket` → **Eimer mit Parasiten-Gel-Flüssigkeit**
- `pattern_goo_fluid_bucket` → **Eimer mit Mustergel-Flüssigkeit**
- `pattern_restore_goo_fluid_bucket` → **Eimer mit Muster-Wiederherstellungsgel-Flüssigkeit**
- `primogel_goo_fluid_bucket` → **Eimer mit Primogel-Gel-Flüssigkeit**
- `rockmarrow_goo_fluid_bucket` → **Eimer mit Felsmark-Gel-Flüssigkeit**
- `shadowpulse_goo_fluid_bucket` → **Eimer mit Schattenpuls-Gel-Flüssigkeit**
- `starpendant_goo_fluid_bucket` → **Eimer mit Sternanhänger-Gel-Flüssigkeit**
- `terrain_goo_fluid_bucket` → **Eimer mit Gelände-Gel-Flüssigkeit**
- `voidshimmer_goo_fluid_bucket` → **Eimer mit Leerenschimmer-Gel-Flüssigkeit**
- `parasitic_goo` → **Parasiten-Gel**
- `goo_brush` → **Parasiten-Gel-Pinsel**
- `goo_controller` → **Gel-Netzwerk-Controller**
- `goo_terminal` → **Tragbares Gelterminal**

**Clone modules and cores** (9)

- `player_clone_module` → **Klonmodul**
- `clone_chamber` → **Klonzuchtkammer**
- `consciousness_core` → **Bewusstseinskern**
- `advanced_consciousness_core` → **Fortgeschrittener Bewusstseinskern**
- `clone_life_support` → **Klon-Lebenserhaltungsstation**
- `memory_chip` → **Gedächtnischip**
- `life_support_module` → **Klon-Lebenserhaltungsmodul**
- `harvest_module` → **Klon-Erntemodul**
- `recovery_module` → **Klon-Bergungsmodul**

**Fluids, goo fluids and fuels** (24)

- `life_fluid_source` → **Lebensflüssigkeit**
- `rockmarrow_goo_fluid_source` → **Felsmark-Gel-Flüssigkeit**
- `embercalyx_goo_fluid_source` → **Glutkelch-Gel-Flüssigkeit**
- `starpendant_goo_fluid_source` → **Sternanhänger-Gel-Flüssigkeit**
- `dusktide_goo_fluid_source` → **Dämmerflut-Gel-Flüssigkeit**
- `primogel_goo_fluid_source` → **Primogel-Gel-Flüssigkeit**
- `blazebloom_goo_fluid_source` → **Lohenknospe-Gel-Flüssigkeit**
- `voidshimmer_goo_fluid_source` → **Leerenschimmer-Gel-Flüssigkeit**
- `shadowpulse_goo_fluid_source` → **Schattenpuls-Gel-Flüssigkeit**
- `life_goo_fluid_source` → **Lebensgel-Flüssigkeit**
- `parasitic_goo_fluid_source` → **Parasiten-Gel-Flüssigkeit**
- `terrain_goo_fluid_source` → **Gelände-Gel-Flüssigkeit**
- `pattern_goo_fluid_source` → **Mustergel-Flüssigkeit**
- `pattern_restore_goo_fluid_source` → **Muster-Wiederherstellungsgel-Flüssigkeit**
- `glow_goo_fluid_source` → **Leuchtgel-Flüssigkeit**
- `morph_goo_fluid_source` → **Wandelgel-Flüssigkeit**
- `unrefined_flintvein_fuel_source` → **Unraffinierter Flintader-Brennstoff**
- `flintvein_fuel_source` → **Flintader-Brennstoff**
- `unrefined_scarlet_fuel_source` → **Unraffinierter Scharlachflammen-Brennstoff**
- `scarlet_fuel_source` → **Scharlachflammen-Brennstoff**
- `unrefined_starcrown_fuel_source` → **Unraffinierter Sternenkronen-Brennstoff**
- `starcrown_fuel_source` → **Sternenkronen-Brennstoff**
- `unrefined_dusk_eclipse_fuel_source` → **Unraffinierter Dämmerfinsternis-Brennstoff**
- `dusk_eclipse_fuel_source` → **Dämmerfinsternis-Brennstoff**

### 3.3 Top uncertainties for a native-speaker / terminology review

1. **Fumo personal names:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` → Xingye-Fumo, Yunyouwan-Fumo, Maiqilin-Fumo. The Chinese key `cainiaoyo_fumo` does not match its value 云游玩玩偶; the English name Yunyouwan was followed. Whether to keep “Fumo” or use “Puppe/Plüschpuppe” is a project style decision.
2. **Coined material stems and their whole families:** Felsmark, Glutkelch, Sternanhänger, Dämmerflut (goo, soil, fluid); Aschblütengold, Sternprisma, Felsadereisen, Gezeitenätzlegierung (raw/cluster/ingot/block); Flintader, Scharlachflammen, Sternenkronen, Dämmerfinsternis (coal/ember/fuel). These are invented German fantasy names; spelling, linking elements and hyphenation (e.g. `Roh-Gezeitenätzlegierungs-Cluster`, `Sternprisma-Barren`, `Sternenkronen-Kohle`) deserve review.
3. **JDT names without official German:** Lohengold, Eisenkern, Himmelskristall, Eclipse-Legierung, Lohenglut, Leerenflammen-Kohle, Lohenknospe, Leerenschimmer, Schattenpuls, and `Vorlage: …`/`Upgrade: …` strings. They are plausible but not official.
4. **New machine/device coinages:** Zeitstopp-Gerät, Beutefabrikator, Trankbrauer, Lebenszuchtgerät, Lebenssynthesekammer, Kleber-Aktivator, Reichweiten-Blocker, Fabrik-Verpacker, Fabrikpaket, Zeit-Multitool, Portalwaffe, Mineralienübersicht, Phasenblock, Gezeitenschleuse, Warmlichtfackel, Blockprobennehmer, Mustergel, Muster-Wiederherstellungsgel, Mustertreppe, Wandelgel, Gelände-Gel, Parasiten-Gel, Leuchtgel, Lebensgel, Gel-Netzwerk-Controller, Tragbares Gelterminal, Klonzuchtkammer, Gedächtnischip, Klon-Bergungsmodul, Klon-Lebenserhaltungsstation/-modul, Klon-Erntemodul.
5. **Upgrade-card coinages:** Energie-Brau-Upgrade (brewing), AE-Fertigungs-Lese-Upgrade (crafting read), Entitäten-Beschleunigungs-Upgrade, Parallel-Misch-Upgrade, Energie-Überlastungs-Upgrade, Glücks-Upgrade. `Fertigung` follows official AE2 German; a JDTE-only glossary might prefer Herstellung.
6. **Deliberate convention choices:** 流体 → Flüssigkeit rather than the loanword Fluid; 凝胶 → Gel rather than Schleim/Glibber; 燃液 and 燃料 both → Brennstoff (context distinguishes fluid fuel from canisters); buckets use “Eimer mit …” rather than fused compounds; 物品 → Item as a loanword; stacked “Erweiterter fortgeschrittener …” for 扩展高级. Any of these can be changed globally if the project prefers another convention, but should then be changed consistently across all names.
7. **Vanilla version:** the 66 vanilla strings are those of Java Edition 1.21.4 `de_de` (e.g. Klebriger Kolben, Leuchtsteinstaub, Leuchtintenbeutel, Rotes Glas, Getöntes Glas, Redstone-Staub). If the documentation targets a different Minecraft version, re-check them against that version’s language file. The three Mystical Agriculture strings come from upstream branch 26.1 and may differ in other versions.
