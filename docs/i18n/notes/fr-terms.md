# French (fr) terminology notes — JDT Extras documentation

Scope: `.i18n/out/fr/names.json` (238 JDTE item/block/fluid names) and `.i18n/out/fr/materials.json` (118 external crafting materials). Simplified Chinese was the semantic source of truth; the supplied English names and `content/locales/en/terms.json` were used only to disambiguate and align core terms. Registered IDs are unchanged. All values are single-line French noun phrases in NFC, with ASCII apostrophes, ordinary spaces before colons, and no added digits or Han characters.

## 1. Official sources used

### Minecraft: Java Edition (`fr_fr`) — all 66 `minecraft:*` materials verified

- The site targets Minecraft 1.21.1 (`README.md`). I consulted the official vanilla `fr_fr` language data as mirrored by `misode/mcmeta`, branch `1.21.4-assets`: `https://raw.githubusercontent.com/misode/mcmeta/1.21.4-assets/assets/minecraft/lang/fr_fr.json`. Each of the 66 values was then compared with branch `1.21.1-assets`: all 66 are identical. A further check against `1.21.8-assets` differed only in `slime_ball` (`Boule de slime` there); the 1.21.1 value is `Boule de Slime`.
- Extraction rule: `item.minecraft.<id>` when present, otherwise `block.minecraft.<id>`. For `wheat`, the item string `Blé` was used rather than the crop-block string `Plants de blé`.
- These are in-game strings, not dictionary translations. Notable non-literal or easily missed forms: `redstone` → `Poudre de redstone`; `redstone_block` → `Bloc de redstone`; `redstone_torch` → `Torche de redstone`; `comparator` → `Comparateur de redstone`; `clock` → `Montre`; `crafting_table` → `Établi`; `blast_furnace` → `Haut fourneau`; `brewing_stand` → `Alambic`; `cauldron` → `Chaudron`; `ender_pearl` → `Perle de l'Ender`; `ender_eye` → `Oeil de l'Ender`; `blaze_rod` → `Bâton de Blaze`; `lightning_rod` → `Paratonnerre`; `lodestone` → `Magnétite`; `grindstone` → `Meule`; `lead` → `Laisse`; `clay_ball` → `Motte d'argile`; `experience_bottle` → `Fiole d'expérience`; `glass_bottle` → `Fiole`; `glass_pane` → `Vitre`; `glow_ink_sac` → `Poche d'encre luisante`; `glowstone_dust` → `Poudre lumineuse`; `hay_block` → `Botte de paille`; `iron_bars` → `Barreaux de fer`; `rooted_dirt` → `Terre racineuse`; `tinted_glass` → `Verre teinté`; `red_stained_glass` → `Verre rouge`; `vine` → `Lianes`; `quartz` → `Quartz du Nether`; `blue_ice` → `Glace bleue`; `polished_andesite` → `Andésite polie`; `amethyst_cluster` → `Amas d'améthyste`; `amethyst_shard` → `Éclat d'améthyste`; `prismarine_crystals` → `Cristaux de prismarine`.
- **Conflict with illustrative STYLE examples — decision required at review.** The brief's parenthetical examples differ from the actual official Java 1.21.1 `fr_fr` strings. Because the task says official in-game strings MUST be used, I followed the verified vanilla data: `Établi` (not `Table de fabrication`), `Montre` (not `Horloge`), `Fourneau` for furnace (not `Four`), `Haut fourneau` (not `Haut-fourneau`), `Perle de l'Ender` (not `Perle de l'End`), `Bâton de Blaze` (not `Bâton de blaze`). The standalone dust item is `Poudre de redstone`; `redstone` stays lower-case in the official compound names above. Official strings use the ASCII apostrophe `'`, not `’`.
- Vanilla mob and enchantment vocabulary used inside JDTE renderings was also read from the same official file: `entity.minecraft.wither` → `Wither`; `entity.minecraft.ender_dragon` → `Ender Dragon`; `entity.minecraft.elder_guardian` → `Grand gardien`; `enchantment.minecraft.fortune` → `Fortune`; `enchantment.minecraft.looting` → `Butin`; `enchantment.minecraft.sharpness` → `Tranchant`; `item.minecraft.wither_spawn_egg` → `Oeuf d'apparition de Wither`; `item.minecraft.ender_dragon_spawn_egg` → `Oeuf d'apparition d'Ender Dragon`.

### Applied Energistics 2 — all 6 `ae2:*` materials verified

- Taken verbatim from the supplied official extract `.i18n/official/fr.json`: `Processeur de calcul`, `Bus d'export ME`, `Bus d'import ME`, `Fournisseur de pattern ME`, `Carte d'accélération`, `Récepteur sans-fil`.
- Official AE2 keeps `pattern` in `Fournisseur de pattern ME`; it is not altered to a French synonym.

### Mystical Agriculture — all 3 `mysticalagriculture:*` materials verified upstream

- Official repository `BlakeBr0/MysticalAgriculture`, branch `26.1`, file `src/main/resources/assets/mysticalagriculture/lang/fr_fr.json`, read from `https://raw.githubusercontent.com/BlakeBr0/MysticalAgriculture/26.1/src/main/resources/assets/mysticalagriculture/lang/fr_fr.json`.
- Item keys used verbatim: `item.mysticalagriculture.inferium_essence` → `Essence d'Inferium`; `item.mysticalagriculture.prosperity_seed_base` → `Graine de prospérité de fabrication`; `item.mysticalagriculture.prosperity_shard` → `Fragment de Prospérité`. These official forms are non-literal; the `Amélioration` wording in that file also supports the chosen translation of 升级.

### Just Dire Things, Just Dyna Things and JDTE — no official French used

- No official French names for `justdirethings:*` or `justdynathings:*` were supplied; the official lookup contains only AE2. Probes of `Direwolf20-MC/JustDireThings` (`main` and `1.21.1`) and `DevDyna/JustDynaThings` (`main`) at `src/main/resources/assets/<mod>/lang/fr_fr.json` returned HTTP 404. This is not a claim of exhaustive upstream absence, only that no official French file was available for this base.
- Consequently all **42 `justdirethings:*` materials** and the **1 `justdynathings:*` material** are own renderings from the Chinese semantic source, using the supplied English JDT names as a structural guide. All **238 JDTE names** are likewise own renderings; no official JDTE French localization was supplied. `content/locales/en/terms.json` was respected as orientation (Goo → `gel`, Life Fluid → `Fluide de vie`, Clone → `clone`, etc.); where the Chinese source is more specific than the English orientation (e.g. `engineering_journal` 凝胶工程手记 vs. “Goo Field Notes”), Chinese governed.

## 2. Own-rendering conventions

### Tiers and modifiers

| Source morpheme | French | Convention / examples |
|---|---|---|
| 初级 | `basique` | Invariable adjective; also used for JDT official English “Simple” generators to keep one French tier family: `Générateur au charbon basique`, `Activateur de colle basique`. |
| 高级 | `avancé` / `avancée` | Agrees with the head noun: `Broyeur biologique avancé`, `Machine d'infusion avancée`, `Amélioration avancée`. Also renders official JDT “Advanced” T2 items. |
| 顶级 | `ultime` | Invariable, placed after the noun or after `Amélioration`: `Amélioration ultime de capacité`, `Baguette temporelle ultime`, `Pistolet à portails ultime`. |
| 扩展 | `étendu` / `étendue` | `Générateur de gel étendu`, `Amélioration étendue`. Where the Chinese explicitly stacks 扩展 + 高级, both are kept with `avancé` before outermost `étendu`: `Cliqueur avancé étendu`, `Briseur de blocs avancé étendu`, `Accélérateur temporel avancé étendu`. English “T2” labels were not copied as digits. |
| 大型 / 大型 (big) | `grand` / `grande` | Agrees with the noun: `Grand réservoir de fluide`, `Grande serre`, `Grand extracteur de minerais`. |
| 创造 | `créatif` / `créative` | `Amélioration créative`, `Panneau solaire créatif`, `Cellule d'énergie créative`. |

### Core morphemes

- **升级 → `amélioration`.** Standard pattern `Amélioration de X`; tiers become `Amélioration avancée de X` / `Amélioration ultime de X`. The canonical enchantments are proper names without `de`: `Amélioration Fortune`, `Amélioration Butin`, `Amélioration Tranchant`. `精准` is the upgrade's own name `précision` (`Amélioration de précision`), not the vanilla enchantment name `Toucher de soie`. `upgrade_storage` is a storage block, so `Stockage d'améliorations` (advanced: `Stockage d'améliorations avancé`). JDT's colon-form items follow French spaced colon: `Amélioration : vierge`, `Amélioration : tonte`, etc.
- **凝胶 → `gel`; 凝胶流体 → `fluide de gel`; 流体 → `fluide`; 燃液 → `carburant liquide`; 未精炼 → `non raffiné`; 桶 → `seau de`.** An item goo is `Gel …`, its brush `Pinceau à gel …`, its fluid `Fluide de gel …`, and its bucket `Seau de fluide de gel …`. Generic life fluid is `Fluide de vie` (distinct from `Gel de vie`); its bucket is `Seau de fluide de vie`. Solid fuel blocks are `Braise …` or `Charbon …`; liquid fuels are `Carburant liquide [non raffiné] de …` and their buckets `Seau de carburant liquide [non raffiné] de …`.
- **土壤 → `Terre de gel de …`; 母岩 → `Roche mère …`; 矿簇 → `Amas de … brut`; 粗 → `brut`; 锭 → `Lingot de …`; 块 → `Bloc de …`; 合金 → `alliage`.** `Amas` follows official `Amas d'améthyste` for crystal clusters. `brut` agrees where it modifies a feminine noun (`braise … brute`).
- **AE is kept as a postposed acronym** as in AE2's French style: `Amélioration d'accélération AE`, `Amélioration de sortie AE`, `Amélioration d'extraction AE`, `Amélioration de lecture de fabrication AE`. 输出 is `sortie`; 提取 is `extraction` (distinct from official AE2 bus names `Bus d'export ME` / `Bus d'import ME`, which were not modified).
- **Other recurring choices:** 精华 `essence`; 苹果 `pomme`; 核心 `noyau`; 芯片 `puce`; 模块 `module`; 模板 `modèle`; 刷怪蛋 `oeuf d'apparition`; 手杖 `baguette`; 传送枪 `pistolet à portails`; 扳手 `clé`; 流体罐 `bidon de fluide`; 燃料罐 `bidon de carburant`; 药水罐 `bidon de potion`; 发电器/发电机 `générateur`; 提取器/提取机 `extracteur`; 粉碎机 `broyeur`; 收集器/拾取器 `collecteur`; 发送器 `émetteur`; 接收器 `récepteur`; 太阳能板 `panneau solaire`; 电容器/单元 `cellule`; 凝胶终端 `terminal de gel`; 刷 `pinceau`.

### Coined families (all own renderings)

| Source stem | French stem used across the family | Key derived forms |
|---|---|---|
| 岩髓 / Rockmarrow | `moelle-roche` | `Gel de moelle-roche`, `Terre de gel de moelle-roche`, `Fluide de gel de moelle-roche`, `Seau de fluide de gel de moelle-roche` |
| 烬萼 / Embercalyx | `calice de braise` | `Gel de calice de braise`, `Terre de gel de calice de braise`, `Fluide de gel de calice de braise`, bucket with `Seau de fluide de gel de calice de braise` |
| 垂星 / Starpendant | `étoile pendante` | `Gel d'étoile pendante`, `Terre de gel d'étoile pendante`, `Fluide de gel d'étoile pendante`, bucket with `Seau de fluide de gel d'étoile pendante` |
| 晦潮 / Dusktide | `marée sombre` | `Gel de marée sombre`, `Terre de gel de marée sombre`, `Fluide de gel de marée sombre`, bucket with `Seau de fluide de gel de marée sombre` |
| 岩纹铁 / Rockvein Iron | `fer de veine rocheuse` | `Amas de fer brut de veine rocheuse`, `Fer brut de veine rocheuse`, `Lingot de fer de veine rocheuse`, `Bloc de fer de veine rocheuse` |
| 烬花金 / Ashbloom Gold | `or de fleur de braise` | `Amas d'or brut de fleur de braise`, `Or brut de fleur de braise`, `Lingot d'or de fleur de braise`, `Bloc d'or de fleur de braise` |
| 星棱 / Starprism | `prisme stellaire` | `Amas de prisme stellaire brut`, `Prisme stellaire brut`, `Lingot de prisme stellaire`, `Bloc de prisme stellaire` |
| 回刻合金 / Tide-Etched Alloy | `alliage gravé par la marée` | `Amas d'alliage brut gravé par la marée`, `Alliage brut gravé par la marée`, `Lingot d'alliage gravé par la marée`, `Bloc d'alliage gravé par la marée` |
| 燧脉煤炭 / Flintvein Coal | `charbon de veine de silex` | `Charbon de veine de silex`, `Amas de charbon brut de veine de silex`, `Bloc de charbon de veine de silex`; fuel `Carburant liquide de veine de silex` |
| 绯焰烬质 / Scarlet Ember | `braise écarlate` | `Braise écarlate`, `Amas de braise écarlate brute`, `Bloc de braise écarlate`; fuel `Carburant liquide de braise écarlate` |
| 星冕煤炭 / Starcrown Coal | `charbon de couronne stellaire` | `Charbon de couronne stellaire`, `Amas de charbon brut de couronne stellaire`, `Bloc de charbon de couronne stellaire`; fuel `Carburant liquide de couronne stellaire` |
| 晦蚀烬质 / Dusk Eclipse Ember | `braise d'éclipse crépusculaire` | `Braise d'éclipse crépusculaire`, `Amas de braise brute d'éclipse crépusculaire`, `Bloc de braise d'éclipse crépusculaire`; fuel `Carburant liquide d'éclipse crépusculaire` |
| 原初浆 / Primogel | `primordial` | `Gel primordial`, `Fluide de gel primordial`, `Seau de fluide de gel primordial` (meaning translated rather than keeping the English brand) |
| 烈焰蕾 / Blazebloom | `floraison de Blaze` | `Gel de floraison de Blaze`, `Fluide de gel de floraison de Blaze`, `Seau de fluide de gel de floraison de Blaze` |
| 虚空辉 / VoidShimmer | `scintillement du vide` | `Gel de scintillement du vide`, fluid and bucket with the same stem |
| 暗影脉 / Shadowpulse | `pulsation d'ombre` | `Gel de pulsation d'ombre`, fluid and bucket with the same stem |

- Other JDTE goos: 生命 `vie` → `Gel de vie`; 荧光 `luisant` → `Gel luisant`, `Pinceau à gel luisant`; 形态 `morphique` → `Gel morphique`; 寄生 `parasite` → `Gel parasite`, `Pinceau à gel parasite`; 纹铸 `motif` → `Gel de motif`, `Gel de restauration de motif`, `Escaliers à motif`; 地貌 `relief` → `Gel de relief`. Fluids and buckets are derived mechanically from these stems.
- JDT official materials without French, rendered by meaning: `blazegold_ingot` 烈焰金 → `or de Blaze`; `ferricore_ingot` 核源铁 → coined `ferronoyau` (ferro- + noyau, modelled on French alloy names such as ferrochrome); `celestigem` 苍穹晶 → `gemme céleste`; `eclipsealloy_ingot` 蚀空合金 → `alliage d'éclipse`; `time_crystal` → `cristal temporel`; `time_wand` → `baguette temporelle`; `portalgun_v2` → `pistolet à portails avancé`; `coal_t2` 烈焰烬质 → `Braise de Blaze`; `coal_t3` 虚炎煤炭 → `Charbon de flamme du vide`.
- Established Minecraft/mod vocabulary reused where natural: official French `Alambic` (brewing stand) → `Alambic avancé`; official `Paratonnerre` (lightning rod) → `Paratonnerre chargé`; official `Torche` → `Torche à lumière chaude`; `Dropper` is kept as the official French Minecraft name in `Dropper avancé` and `Dropper avancé étendu`. `Paxel` is kept as a modded loanword (`Paxel en alliage d'éclipse`). `pattern` is kept only in the supplied official AE2 string; JDTE `crafting_pattern` is translated `Schéma de fabrication`.
- Orthography: French sentence case (capital on the first word, lower-case common adjectives/nouns, capitals on proper names such as `Blaze`, `Wither`, `Ender Dragon`, `Grand gardien`, and uppercase acronyms). Hyphens are used only where French orthography or an established compound calls for them (`moelle-roche` is a deliberate compact coined stem; `d'`, `l'`, `qu'` elisions follow standard French). No quote marks wrap values.

## 3. Official names not verified — human-review list

### `names.json`: all 238 entries are unverified as official names

No official JDTE French file was available, so **every key in `.i18n/out/fr/names.json` (all 238)** is a proposed own rendering, not an official in-game string. Highest-risk items for a French native-speaker/terminology review:

- **Coined proper stems and whole families:** `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `ashbloom_gold_*`, `starprism_*`, `tide_etched_alloy_*`, `flintvein_*`, `scarlet_*`, `starcrown_*`, `dusk_eclipse_*`; especially `moelle-roche`, `calice de braise`, `étoile pendante`, `marée sombre`, `prisme stellaire`, `alliage gravé par la marée`, `braise d'éclipse crépusculaire`, and the nested bucket names.
- **Fumo personal names (transcription uncertain):** `xingye_fumo` → `Peluche Xingye`; `cainiaoyo_fumo` → `Peluche Yunyouwan`; `maiqilin_fumo` → `Peluche Maiqilin`.
- **Coined machines/devices and abstract names:** `life_breeder` (`Reproducteur de vie`), `factory_packer` (`Emballeur d'usine`), `extended_clicker` / `clickert2` (`Cliqueur …`), block/fluid placers (`Placeur de blocs`, `Placeur de fluides`), breakers (`Briseur de blocs`), `range_blocker` (`Bloqueur de portée`), `experienceholder` / `extended_experience_holder` (`Stockeur d'expérience …`), `mineral_survey` (`Relevé minéral`), `crafting_pattern` (`Schéma de fabrication`), `pattern_goo` / `pattern_restore_goo` / `sampled_stairs` (`motif`), `phase_block` (`Bloc de phase`), `tide_gate` (`Écluse de marée`), `time_multitool` (`Outil multifonction temporel`), `advanced_potion_brewer` (`Alambic avancé`), `congélateur temporel`, `Usine biologique`, `Reproducteur de vie`, `Emballeur d'usine`.
- **Tier/loanword wording:** the stacked `avancé … étendu` pattern for Chinese 扩展高级… (eight Extended T2 names plus `extended_time_accelerator`); `overclocking` / `underclocking` kept as computing loanwords (`Amélioration d'overclocking`, `Amélioration d'underclocking`); `brassage énergétique`, `surcharge énergétique`, `lecture de fabrication AE`.
- **Clone family:** `player_clone_module` (`Module de clone` vs. possible `Module de clonage`), and the long but consistent `Station de maintien en vie du clone`, `Module de maintien en vie du clone`.
- **Goo branding choices:** translating JDT’s Primogel/Blazebloom/VoidShimmer/Shadowpulse as meaning-based `Gel primordial`, `Gel de floraison de Blaze`, `Gel de scintillement du vide`, `Gel de pulsation d'ombre` rather than retaining English coined brands.

### `materials.json`: 43 unverified entries (all own renderings)

The other 75 material entries are verified official strings (66 Minecraft + 6 AE2 + 3 Mystical Agriculture). The following 43 entries have no verified official French and are the complete material human-review list:

| Key | Proposed French |
|---|---|
| `justdirethings:blazegold_ingot` | Lingot d'or de Blaze |
| `justdirethings:blockbreakert2` | Briseur de blocs avancé |
| `justdirethings:blockplacert2` | Placeur de blocs avancé |
| `justdirethings:blockswappert2` | Échangeur de blocs avancé |
| `justdirethings:celestigem` | Gemme céleste |
| `justdirethings:celestigem_block` | Bloc de gemme céleste |
| `justdirethings:clickert2` | Cliqueur avancé |
| `justdirethings:coal_t2` | Braise de Blaze |
| `justdirethings:coal_t3` | Charbon de flamme du vide |
| `justdirethings:droppert2` | Dropper avancé |
| `justdirethings:eclipsealloy_ingot` | Lingot d'alliage d'éclipse |
| `justdirethings:eclipsealloy_paxel` | Paxel en alliage d'éclipse |
| `justdirethings:energytransmitter` | Transmetteur d'énergie |
| `justdirethings:experienceholder` | Stockeur d'expérience |
| `justdirethings:ferricore_ingot` | Lingot de ferronoyau |
| `justdirethings:fluid_canister` | Bidon de fluide |
| `justdirethings:fluidcollectort2` | Collecteur de fluides avancé |
| `justdirethings:fluidplacert2` | Placeur de fluides avancé |
| `justdirethings:fuel_canister` | Bidon de carburant |
| `justdirethings:generatorfluidt1` | Générateur à carburant liquide basique |
| `justdirethings:generatort1` | Générateur au charbon basique |
| `justdirethings:gooblock_tier1` | Gel primordial |
| `justdirethings:gooblock_tier2` | Gel de floraison de Blaze |
| `justdirethings:gooblock_tier3` | Gel de scintillement du vide |
| `justdirethings:gooblock_tier4` | Gel de pulsation d'ombre |
| `justdirethings:itemcollector` | Collecteur d'objets |
| `justdirethings:machinesettingscopier` | Copieur de réglages de machine |
| `justdirethings:pocket_generator` | Générateur de poche |
| `justdirethings:polymorphic_catalyst` | Catalyseur polymorphe |
| `justdirethings:portalgun_v2` | Pistolet à portails avancé |
| `justdirethings:potion_canister` | Bidon de potion |
| `justdirethings:sensort2` | Capteur avancé |
| `justdirethings:template_celestigem` | Modèle : gemme céleste |
| `justdirethings:template_eclipsealloy` | Modèle : alliage d'éclipse |
| `justdirethings:time_crystal` | Cristal temporel |
| `justdirethings:time_crystal_block` | Bloc de cristal temporel |
| `justdirethings:time_wand` | Baguette temporelle |
| `justdirethings:upgrade_blank` | Amélioration : vierge |
| `justdirethings:upgrade_instabreak` | Amélioration : minage instantané |
| `justdirethings:upgrade_lawnmower` | Amélioration : tonte |
| `justdirethings:upgrade_oreminer` | Amélioration : extraction de minerais |
| `justdirethings:upgrade_smelter` | Amélioration : fonte |
| `justdynathings:eclipse_alloy_solar_panel` | Panneau solaire en alliage d'éclipse |

Top material uncertainties: `ferronoyau` (coined; alternatives might retain *Ferricore*), the meaning-translated JDT brands (`or de Blaze`, `gemme céleste`, `Braise de Blaze`, `Charbon de flamme du vide`, the four `gooblock_*` values), `Bidon de potion` (vs. plural `potions`), `Stockeur d'expérience`, `Paxel` (loanword), and the colon-form effect names (`vierge`, `minage instantané`, `tonte`, `fonte`). The three Mystical Agriculture values are official on the inspected `26.1` branch, which may need a version-alignment check against the 1.21.1 ecosystem; they are not own translations.
