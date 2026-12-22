# Korean (ko) terminology notes — JDT Extras documentation

Scope: `.i18n/out/ko/names.json` (238 JDTE item, block and fluid names) and `.i18n/out/ko/materials.json` (118 external crafting materials). Simplified Chinese was the semantic source; English was used only to disambiguate. No Han characters or added digits appear in any value.

## 1. Official sources used

### Minecraft: Java Edition (`ko_kr`) — 66 of 66 vanilla materials verified

- All 66 `minecraft:*` entries in `materials.json` are the official Java Edition Korean item/block strings from the vanilla language data mirrored by `misode/mcmeta`, at `assets/minecraft/lang/ko_kr.json` under both `1.21.1-assets` and `1.21.4-assets` (raw.githubusercontent.com/misode/mcmeta/<ref>/assets/minecraft/lang/ko_kr.json). The two refs agreed on every one of the 66 strings used here.

- Where both an item and a block key exist, the item form was used for the crafting material. Only `wheat` differs: `item.minecraft.wheat` is **밀** (the block key gives 밀 작물, which is not the item material). `brewing_stand`, `cauldron` and similar entries have the same value under both keys.

- Non-literal official forms worth noting: `redstone` → **레드스톤 가루**, `experience_bottle` → **경험치 병**, `quartz` → **네더 석영**, `blaze_rod` → **블레이즈 막대기**, `blue_ice` → **푸른얼음**, `clay_ball` → **점토 덩이**, `dispenser` → **발사기**, `dropper` → **공급기**, `ender_eye` → **엔더의 눈**, `ender_pearl` → **엔더 진주**, `glow_ink_sac` → **발광 먹물 주머니**, `glowstone_dust` → **발광석 가루**, `grindstone` → **숫돌**, `hay_block` → **건초 더미**, `lead` → **끈**, `lightning_rod` → **피뢰침**, `lodestone` → **자석석**, `observer` → **관측기**, `polished_andesite` → **윤나는 안산암**, `prismarine_crystals` → **프리즈머린 수정**, `red_stained_glass` → **빨간색 색유리**, `rooted_dirt` → **뿌리내린 흙**, `slime_ball` → **슬라임볼**, `sticky_piston` → **끈끈이 피스톤**, `tinted_glass` → **차광 유리**, `redstone_torch` → **레드스톤 횃불**.

- Vanilla terms reused as orientation inside JDTE renderings (not official JDTE names): Fortune **행운**, Looting **약탈**, Sharpness **날카로움** (official enchantment strings); Wither **위더**, Ender Dragon **엔더 드래곤**, Elder Guardian **엘더 가디언**; spawn egg **… 생성 알** (official wither/ender dragon spawn-egg strings); lightning rod **피뢰침**, torch **횃불**, bucket **양동이** (official 물 양동이 pattern), brewing stand **양조기**, apple **사과**; **수정** for crystal follows official 엔드 수정 / 프리즈머린 수정.

### Applied Energistics 2 (`ko_kr`) — 6 of 6 AE2 materials verified

- The six `ae2:*` values are taken verbatim from the supplied `.i18n/official/ko.json`: `calculation_processor` **계산 프로세서**, `export_bus` **ME 반출 버스**, `import_bus` **ME 반입 버스**, `pattern_provider` **패턴 공급기**, `speed_card` **가속 카드**, `wireless_receiver` **무선 수신기**. Several differ from literal Chinese (运算处理器, ME 输出总线/输入总线, 加速卡) and follow the official Korean strings.

- For JDTE's own AE-related wording, the upstream official `AppliedEnergistics/Applied-Energistics-2` `main` file `src/main/resources/assets/ae2/lang/ko_kr.json` was also consulted for generic usage only: `gui.ae2.Crafting` **제작**, `gui.ae2.CraftingPattern` **제작 패턴**. Hence `crafting_pattern` → **제작 패턴** and `ae_crafting_read_upgrade` → **AE 제작 읽기 업그레이드**. These JDTE items themselves remain unverified.

### Mystical Agriculture (`ko_kr`) — 3 of 3 verified against the official repository

- Beyond the supplied extract, the three `mysticalagriculture:*` names were verified in the official `BlakeBr0/MysticalAgriculture` repository, branches `26.1` and `1.21`, `src/main/resources/assets/mysticalagriculture/lang/ko_kr.json` (identical strings on both branches): `inferium_essence` → **인퍼륨 에센스** (`item.mysticalagriculture.inferium_essence`), `prosperity_seed_base` → **번영 씨앗 베이스** (`item.mysticalagriculture.prosperity_seed_base`), `prosperity_shard` → **번영 파편** (`item.mysticalagriculture.prosperity_shard`).

- These official Korean strings follow the official English proper names, not the literal Chinese labels (下级精华, 活化种子基底, 活化水晶碎片).

### Just Dire Things, Just Dyna Things and JDTE

- No official Korean JDT, Just Dyna Things or JDTE language file was supplied or found. All 42 `justdirethings:*` and the single `justdynathings:*` material, and all 238 JDTE names, are own renderings, not official in-game strings. They are listed in section 3.

## 2. Own-rendering conventions

### Core glossary

| Source morpheme / concept | Korean rendering | Notes |
|---|---|---|
| 升级 / Upgrade | 업그레이드 | Also JDT `Upgrade: …` → `업그레이드: …` |
| 初级 / Basic, Simple | 기본 | JDT `generatort1` / `generatorfluidt1` follow the Chinese tier word: 기본 석탄 발전기 / 기본 액체 연료 발전기 |
| 高级 / Advanced | 고급 | Used for machines, upgrade cards and JDT T2 items |
| 扩展 / Extended | 확장형 | Tier prefix on machines and on `extended_upgrade` |
| 扩展高级 / Extended (T2) | 확장형 고급 | Both Chinese morphemes are kept, e.g. `extended_clicker` → 확장형 고급 클리커. Entries whose Chinese lacks 高级 get only 확장형 |
| 顶级 / Ultimate | 궁극의 | 궁극의 용량 업그레이드, 궁극의 시간 지팡이, 궁극의 포탈 건 |
| 发电机, 发电器 / power generator | 발전기 | 발전기 업그레이드, 석탄 발전기, 액체 연료 발전기, 휴대용 발전기 |
| 凝胶发生器 / Gel Generator | 점액 생성기 | 생성기, not 발전기: it processes materials into gel-related outputs rather than generating FE |
| 凝胶 / goo, gel | 점액 | One word across the whole family: blocks, soils, brushes, goo fluids, gel generator. JDT official Goo blocks are transliterated + 점액 |
| 凝胶流体 / Goo Fluid | 점액 유체 | Fluid sources and buckets, e.g. 록매로 점액 유체 / 록매로 점액 유체 양동이 |
| 流体 / fluid | 유체 | 유체 업그레이드, 유체 저장 업그레이드, 유체 안정기, 유체 혼합기, 대형 유체 탱크 |
| 燃液 / liquid fuel | 액체 연료 | Flintvein/Scarlet/Starcrown/Dusk Eclipse fuels; never used for generic 流体 |
| 燃料 / fuel | 연료 | 연료 용기, 대형 연료 용기 |
| 未精炼的 / Unrefined | 미정제 | 미정제 … 액체 연료, 미정제 … 액체 연료 양동이 |
| 精华 / Essence | 에센스 | Aligns with official MA 인퍼륨 에센스; 에센스 변환 업그레이드, 위더 에센스 … |
| 创造 / Creative | 크리에이티브 | 크리에이티브 업그레이드, … 태양광 패널, 크리에이티브 에너지 셀 |
| 时运 / Fortune, 抢夺 / Looting, 锋利 / Sharpness | 행운, 약탈, 날카로움 | Official vanilla enchantment names |
| 存储 / storage; 存储器 / holder | 저장; 저장소 | 유체 저장 업그레이드; 경험치 저장소; 업그레이드 저장소 (存储器 is always 저장소) |
| 锭 / ingot, 块 / block, 粉 / dust | 주괴, 블록, 가루 | Vanilla/JDT patterns: 주괴, 블록, 가루 |
| 粗 (raw metal) / raw | … 원석 | Vanilla pattern 철 원석, 구리 원석, 금 원석. Raw clusters with 矿簇 use … 원석 군집 |
| 矿簇 / cluster | 군집 | Vanilla pattern 자수정 군집. The raw coal/ember items (`raw_*_cluster`) carry no 矿簇 in the Chinese display name, so they end in 원석 only |
| 母岩 / Mother Rock | 모체암 | 광물 모체암, 바이오 모체암 |
| 刷怪蛋 / Spawn Egg | 생성 알 | Official 위더 생성 알, 엔더 드래곤 생성 알 |

### Proper-name transliterations (all own renderings)

| Official English / source name | Korean | Where used |
|---|---|---|
| Blazegold | 블레이즈골드 | JDT `blazegold_ingot` → 블레이즈골드 주괴 |
| Ferricore | 페리코어 | JDT `ferricore_ingot` → 페리코어 주괴 |
| Celestigem | 셀레스티젬 | JDT `celestigem`, `celestigem_block`, `template_celestigem` |
| Eclipse Alloy | 이클립스 합금 | JDT `eclipsealloy_*`; JDTE `eclipsealloy_wrench`, `advanced_machine_settings_copier` family, Just Dyna Things solar panel |
| Blaze Ember | 블레이즈 엠버 | JDT `coal_t2` |
| Voidflame Coal | 보이드플레임 석탄 | JDT `coal_t3` |
| Primogel Goo | 프리모겔 점액 | JDT `gooblock_tier1`; JDTE primogel goo fluid names |
| Blazebloom Goo | 블레이즈블룸 점액 | JDT `gooblock_tier2`; JDTE blazebloom goo fluid names |
| VoidShimmer Goo | 보이드시머 점액 | JDT `gooblock_tier3`; JDTE voidshimmer goo fluid names |
| Shadowpulse Goo | 섀도펄스 점액 | JDT `gooblock_tier4`; JDTE shadowpulse goo fluid names |
| Paxel | 팩셀 | 이클립스 합금 팩셀 (common Korean community spelling for paxel) |
| Rockmarrow | 록매로 | JDTE goo, soil, fluid family |
| Embercalyx | 엠버칼릭스 | JDTE goo, soil, fluid family |
| Starpendant | 스타펜던트 | JDTE goo, soil, fluid family |
| Dusktide | 더스크타이드 | JDTE goo, soil, fluid family |
| Rockvein Iron | 록베인 철 | 원석 군집 / 원석 / 주괴 / 블록 |
| Ashbloom Gold | 애시블룸 골드 | 원석 군집 / 원석 / 주괴 / 블록 |
| Starprism | 스타프리즘 | 원석 군집 / 원석 / 주괴 / 블록 |
| Tide-Etched Alloy | 타이드 에칭 합금 | 원석 군집 / 원석 / 주괴 / 블록 |
| Flintvein | 플린트베인 | Coal, raw cluster, block, fuel and fuel bucket/source |
| Scarlet Ember | 스칼렛 엠버 | Ember, raw cluster, block, fuel and fuel bucket/source |
| Starcrown | 스타크라운 | Coal, raw cluster, block, fuel and fuel bucket/source |
| Dusk Eclipse Ember | 더스크 이클립스 엠버 | Ember, raw cluster, block, fuel and fuel bucket/source |

### Other decisions

- **Transparent JDT names are translated, opaque coinages are transliterated.** `time_crystal` → 시간 수정 (official 수정 for crystal), `time_crystal_block` → 시간 수정 블록, `crystal_incubator` → 수정 배양기; `time_wand` → 시간 지팡이; `polymorphic_catalyst` → 다형성 촉매; `pocket_generator` → 휴대용 발전기; `fluid_canister` / `fuel_canister` / `potion_canister` → 유체 용기 / 연료 용기 / 물약 용기; `experienceholder` → 경험치 저장소; `energytransmitter` → 에너지 전송기; `machinesettingscopier` → 기계 설정 복사기.

- **JDT `Upgrade: …` and `Template: …` labels** use ASCII colon plus space: `형판: 셀레스티젬`, `형판: 이클립스 합금`, `업그레이드: 빈 카드`, `업그레이드: 즉시 파괴`, `업그레이드: 잔디 깎기`, `업그레이드: 광석 채굴`, `업그레이드: 제련`.

- **Latin acronyms** are kept half-width and spaced from Hangul: `AE 가속 업그레이드`, `고급 AE 출력 업그레이드`, `ME 반출 버스`. No values contain digits.

- **Spacing.** Modifier + noun and tier + head noun are spaced (고급 유체 혼합기, 확장형 고급 블록 파괴기, 궁극의 시간 지팡이); transliterated stems stay attached within the stem (블레이즈골드, 애시블룸 골드 is spaced because the official English is two words).

- **`item_sender` deviation from the Chinese display name.** In `zh/names.json`, `basic/advanced/extended_item_sender` are labelled 物品放置器 (literally “placer”), but `zh/config-03.json` calls the same machines 物品发送器, the English names are Item Sender, and the English docs say they push items into inventories. Korean therefore uses **송신기** (paired with **수신기**): 기본/고급/확장형 아이템 송신기. Fluid senders already use 发送器 and are also 송신기.

- **Dropper.** JDT `Advanced Dropper` and JDTE `Extended Dropper T2` are rendered with the modded loanword **드로퍼** (고급 드로퍼 / 확장형 고급 드로퍼), not vanilla 공급기, because they are JDT/JDTE machines rather than the vanilla block. Flagged for review.

- **Fumo dolls.** Fumo → **후모** (the spelling used by the Korean Touhou-plush community), with 玩偶 rendered as 인형: 싱예 후모 인형, 윈여우완 후모 인형, 마이치린 후모 인형. The personal-name readings are provisional.

- **Semantic Korean for descriptive JDTE names.** Examples: 집광형 태양광 패널, 특이점 태양광 패널, 항성 융합 태양광 패널, 차원 붕괴 태양광 패널, 시간 정지기, 충전된 피뢰침, 전리품 제조기, 생명 합성조, 수정 배양기, 접착제 활성기, 바이오 분쇄기/추출기/공장/모체암, 기생 점액, 발광 점액, 지형 점액, 변형 점액, 패턴 점액, 패턴 복원 점액, 패턴 계단.

- **Invented JDTE wording not present in the Chinese literal.** 纹铸 is a coined Chinese morpheme; it is rendered through the English “Pattern” family as **패턴** (패턴 점액, 패턴 복원 점액, 패턴 계단). 折相方块 → 페이즈 블록, 潮幕水闸 → 조수 수문, 暖光火把 → 따뜻한 빛 횃불, 方块取样器 → 블록 샘플러, 矿物清单 → 광물 조사 목록, 凝胶工程手记 → 점액 공학 수첩, 便携凝胶终端 → 휴대용 점액 터미널, 凝胶网络控制器 → 점액 네트워크 컨트롤러.

- **Clone family.** 分身模块 → 클론 모듈 (canonical English Clone Module); 克隆 → 클론; 维生 → 생명 유지; 培育舱 → 배양 챔버; 意识核心 → 의식 코어; 记忆芯片 → 메모리 칩; 采集/回收模块 → 수확/회수 모듈.

- **Canister vs tank.** 罐 in canister names → 용기; 储罐 in `big_fluid_tank` → 탱크 (대형 유체 탱크).

- **Raw clusters.** For the four metal families the raw cluster is `… 원석 군집` and the raw mineral is `… 원석`, following vanilla 철 원석 / 자수정 군집. The coal/ember `raw_*_cluster` items have no 矿簇 in the Chinese display name and are simply `… 원석` (e.g. 플린트베인 석탄 원석, 스칼렛 엠버 원석).


## 3. Official name not verified — human-review list

### 3.1 `materials.json` — 43 unverified entries

Verified: 75 entries (66 vanilla Minecraft, 6 AE2, 3 Mystical Agriculture). Unverified: the 42 Just Dire Things entries and the single Just Dyna Things entry below; no official Korean localization exists in the supplied sources. Proposed values are shown for review.

- `justdirethings:blazegold_ingot` → 블레이즈골드 주괴
- `justdirethings:blockbreakert2` → 고급 블록 파괴기
- `justdirethings:blockplacert2` → 고급 블록 설치기
- `justdirethings:blockswappert2` → 고급 교체기
- `justdirethings:celestigem` → 셀레스티젬
- `justdirethings:celestigem_block` → 셀레스티젬 블록
- `justdirethings:clickert2` → 고급 클리커
- `justdirethings:coal_t2` → 블레이즈 엠버
- `justdirethings:coal_t3` → 보이드플레임 석탄
- `justdirethings:droppert2` → 고급 드로퍼
- `justdirethings:eclipsealloy_ingot` → 이클립스 합금 주괴
- `justdirethings:eclipsealloy_paxel` → 이클립스 합금 팩셀
- `justdirethings:energytransmitter` → 에너지 전송기
- `justdirethings:experienceholder` → 경험치 저장소
- `justdirethings:ferricore_ingot` → 페리코어 주괴
- `justdirethings:fluid_canister` → 유체 용기
- `justdirethings:fluidcollectort2` → 고급 유체 수집기
- `justdirethings:fluidplacert2` → 고급 유체 설치기
- `justdirethings:fuel_canister` → 연료 용기
- `justdirethings:generatorfluidt1` → 기본 액체 연료 발전기
- `justdirethings:generatort1` → 기본 석탄 발전기
- `justdirethings:gooblock_tier1` → 프리모겔 점액
- `justdirethings:gooblock_tier2` → 블레이즈블룸 점액
- `justdirethings:gooblock_tier3` → 보이드시머 점액
- `justdirethings:gooblock_tier4` → 섀도펄스 점액
- `justdirethings:itemcollector` → 아이템 수집기
- `justdirethings:machinesettingscopier` → 기계 설정 복사기
- `justdirethings:pocket_generator` → 휴대용 발전기
- `justdirethings:polymorphic_catalyst` → 다형성 촉매
- `justdirethings:portalgun_v2` → 고급 포탈 건
- `justdirethings:potion_canister` → 물약 용기
- `justdirethings:sensort2` → 고급 센서
- `justdirethings:template_celestigem` → 형판: 셀레스티젬
- `justdirethings:template_eclipsealloy` → 형판: 이클립스 합금
- `justdirethings:time_crystal` → 시간 수정
- `justdirethings:time_crystal_block` → 시간 수정 블록
- `justdirethings:time_wand` → 시간 지팡이
- `justdirethings:upgrade_blank` → 업그레이드: 빈 카드
- `justdirethings:upgrade_instabreak` → 업그레이드: 즉시 파괴
- `justdirethings:upgrade_lawnmower` → 업그레이드: 잔디 깎기
- `justdirethings:upgrade_oreminer` → 업그레이드: 광석 채굴
- `justdirethings:upgrade_smelter` → 업그레이드: 제련
- `justdynathings:eclipse_alloy_solar_panel` → 이클립스 합금 태양광 패널

### 3.2 `names.json` — all 238 entries unverified as official names

No official JDTE Korean localization was supplied or found. Every entry below is a project proposal for review, not an official in-game string.

#### Upgrades and upgrade storage (1–32)

- `capacity_upgrade` → 용량 업그레이드
- `ultimate_capacity_upgrade` → 궁극의 용량 업그레이드
- `overclock_upgrade` → 오버클럭 업그레이드
- `ultimate_overclock_upgrade` → 궁극의 오버클럭 업그레이드
- `underclock_upgrade` → 언더클럭 업그레이드
- `fluid_upgrade` → 유체 업그레이드
- `fluid_storage_upgrade` → 유체 저장 업그레이드
- `generator_upgrade` → 발전기 업그레이드
- `range_upgrade` → 범위 업그레이드
- `filter_upgrade` → 필터 업그레이드
- `creative_upgrade` → 크리에이티브 업그레이드
- `fortune_upgrade` → 행운 업그레이드
- `precision_upgrade` → 정밀 업그레이드
- `ae_acceleration_upgrade` → AE 가속 업그레이드
- `ae_crafting_read_upgrade` → AE 제작 읽기 업그레이드
- `ae_output_upgrade` → AE 출력 업그레이드
- `advanced_ae_output_upgrade` → 고급 AE 출력 업그레이드
- `ae_extraction_upgrade` → AE 추출 업그레이드
- `entity_acceleration_upgrade` → 엔티티 가속 업그레이드
- `essence_conversion_upgrade` → 에센스 변환 업그레이드
- `seed_conversion_upgrade` → 씨앗 변환 업그레이드
- `looting_upgrade` → 약탈 업그레이드
- `sharpness_upgrade` → 날카로움 업그레이드
- `energy_brewing_upgrade` → 에너지 양조 업그레이드
- `energy_overload_upgrade` → 에너지 과부하 업그레이드
- `upgrade_storage` → 업그레이드 저장소
- `advanced_upgrade_storage` → 고급 업그레이드 저장소
- `thunderstorm_upgrade` → 뇌우 업그레이드
- `mixing_upgrade` → 병렬 혼합 업그레이드
- `ultimate_mixing_parallel_upgrade` → 궁극의 병렬 혼합 업그레이드
- `advanced_essence_conversion_upgrade` → 고급 에센스 변환 업그레이드
- `ultimate_essence_conversion_upgrade` → 궁극의 에센스 변환 업그레이드

#### Time devices and solar panels (33–44)

- `basic_time_accelerator` → 기본 시간 가속기
- `advanced_time_accelerator` → 고급 시간 가속기
- `extended_time_accelerator` → 확장형 고급 시간 가속기
- `advanced_entity_accelerator` → 고급 엔티티 가속기
- `extended_entity_accelerator` → 확장형 엔티티 가속기
- `time_freezer` → 시간 정지기
- `extended_time_freezer` → 확장형 시간 정지기
- `concentrated_solar_panel` → 집광형 태양광 패널
- `singularity_solar_panel` → 특이점 태양광 패널
- `stellar_fusion_solar_panel` → 항성 융합 태양광 패널
- `dimensional_collapse_solar_panel` → 차원 붕괴 태양광 패널
- `creative_solar_panel` → 크리에이티브 태양광 패널

#### Machines and processors (45–73)

- `advanced_bio_crusher` → 고급 바이오 분쇄기
- `extended_bio_crusher` → 확장형 바이오 분쇄기
- `advanced_bio_extractor` → 고급 바이오 추출기
- `extended_bio_extractor` → 확장형 바이오 추출기
- `advanced_gel_generator` → 고급 점액 생성기
- `extended_gel_generator` → 확장형 점액 생성기
- `basic_glue_activator` → 기본 접착제 활성기
- `advanced_glue_activator` → 고급 접착제 활성기
- `extended_glue_activator` → 확장형 접착제 활성기
- `basic_fluid_stabilizer` → 기본 유체 안정기
- `advanced_fluid_stabilizer` → 고급 유체 안정기
- `extended_fluid_stabilizer` → 확장형 유체 안정기
- `advanced_fluid_mixer` → 고급 유체 혼합기
- `extended_fluid_mixer` → 확장형 유체 혼합기
- `advanced_infusion_machine` → 고급 주입기
- `extended_infusion_machine` → 확장형 주입기
- `advanced_potion_brewer` → 고급 물약 양조기
- `loot_fabricator` → 전리품 제조기
- `advanced_life_extractor` → 고급 생명 추출기
- `extended_life_extractor` → 확장형 생명 추출기
- `life_breeder` → 생명 번식기
- `life_synthesis_vat` → 생명 합성조
- `greenhouse` → 온실
- `large_greenhouse` → 대형 온실
- `mineral_extractor` → 광물 추출기
- `large_mineral_extractor` → 대형 광물 추출기
- `bio_factory` → 바이오 공장
- `crystal_incubator` → 수정 배양기
- `charged_lightning_rod` → 충전된 피뢰침

#### Extended JDT-family machines (74–85)

- `extended_clicker` → 확장형 고급 클리커
- `extended_generator` → 확장형 석탄 발전기
- `extended_experience_holder` → 확장형 경험치 저장소
- `extended_fluid_generator` → 확장형 액체 연료 발전기
- `extended_block_breaker` → 확장형 고급 블록 파괴기
- `extended_block_placer` → 확장형 고급 블록 설치기
- `extended_block_swapper` → 확장형 고급 블록 교체기
- `extended_dropper` → 확장형 고급 드로퍼
- `extended_sensor` → 확장형 고급 센서
- `extended_fluid_collector` → 확장형 고급 유체 수집기
- `extended_fluid_placer` → 확장형 고급 유체 설치기
- `extended_upgrade` → 확장형 업그레이드

#### Logistics and automation (86–105)

- `basic_item_sender` → 기본 아이템 송신기
- `advanced_item_sender` → 고급 아이템 송신기
- `extended_item_sender` → 확장형 아이템 송신기
- `basic_item_receiver` → 기본 아이템 수신기
- `advanced_item_receiver` → 고급 아이템 수신기
- `extended_item_receiver` → 확장형 아이템 수신기
- `basic_fluid_sender` → 기본 유체 송신기
- `advanced_fluid_sender` → 고급 유체 송신기
- `extended_fluid_sender` → 확장형 유체 송신기
- `basic_fluid_receiver` → 기본 유체 수신기
- `advanced_fluid_receiver` → 고급 유체 수신기
- `extended_fluid_receiver` → 확장형 유체 수신기
- `advanced_item_collector` → 고급 아이템 수집기
- `advanced_energy_transmitter` → 고급 에너지 전송기
- `factory_packer` → 공장 포장기
- `entity_suppressor` → 엔티티 억제기
- `range_blocker` → 범위 차단기
- `creative_energy_cell` → 크리에이티브 에너지 셀
- `eclipsealloy_wrench` → 이클립스 합금 렌치
- `advanced_machine_settings_copier` → 고급 기계 설정 복사기

#### Tools, equipment, essences and eggs (106–124)

- `ultimate_time_wand` → 궁극의 시간 지팡이
- `time_multitool` → 다기능 시간 도구
- `ultimate_portal_gun` → 궁극의 포탈 건
- `big_fluid_tank` → 대형 유체 탱크
- `large_fuel_canister` → 대형 연료 용기
- `large_pocket_generator` → 대형 휴대용 발전기
- `large_potion_canister` → 대형 물약 용기
- `mineral_survey` → 광물 조사 목록
- `crafting_pattern` → 제작 패턴
- `time_fluid_catalyst` → 시간 유체 촉매
- `life_apple` → 생명 사과
- `life_fluid_bucket` → 생명 유체 양동이
- `wither_essence` → 위더 에센스
- `ender_dragon_essence` → 엔더 드래곤 에센스
- `elder_guardian_essence` → 엘더 가디언 에센스
- `wither_spawn_egg` → 위더 생성 알
- `ender_dragon_spawn_egg` → 엔더 드래곤 생성 알
- `repair_talisman` → 수리 부적
- `factory_package` → 공장 패키지

#### Fumo dolls, journal and top-tier goo blocks (125–133)

- `xingye_fumo` → 싱예 후모 인형
- `cainiaoyo_fumo` → 윈여우완 후모 인형
- `maiqilin_fumo` → 마이치린 후모 인형
- `engineering_journal` → 점액 공학 수첩
- `rockmarrow_goo` → 록매로 점액
- `embercalyx_goo` → 엠버칼릭스 점액
- `starpendant_goo` → 스타펜던트 점액
- `dusktide_goo` → 더스크타이드 점액
- `mineral_mother_rock` → 광물 모체암

#### Mother rock, metals and soils (134–153)

- `raw_rockvein_iron_cluster` → 록베인 철 원석 군집
- `raw_rockvein_iron` → 록베인 철 원석
- `rockvein_iron_ingot` → 록베인 철 주괴
- `rockvein_iron_block` → 록베인 철 블록
- `raw_ashbloom_gold_cluster` → 애시블룸 골드 원석 군집
- `raw_ashbloom_gold` → 애시블룸 골드 원석
- `ashbloom_gold_ingot` → 애시블룸 골드 주괴
- `ashbloom_gold_block` → 애시블룸 골드 블록
- `raw_starprism_cluster` → 스타프리즘 원석 군집
- `raw_starprism` → 스타프리즘 원석
- `starprism_ingot` → 스타프리즘 주괴
- `starprism_block` → 스타프리즘 블록
- `raw_tide_etched_alloy_cluster` → 타이드 에칭 합금 원석 군집
- `raw_tide_etched_alloy` → 타이드 에칭 합금 원석
- `tide_etched_alloy_ingot` → 타이드 에칭 합금 주괴
- `tide_etched_alloy_block` → 타이드 에칭 합금 블록
- `rockmarrow_soil` → 록매로 점액 토양
- `embercalyx_soil` → 엠버칼릭스 점액 토양
- `starpendant_soil` → 스타펜던트 점액 토양
- `dusktide_soil` → 더스크타이드 점액 토양

#### Catalyzed coal, embers and fuel buckets (154–173)

- `flintvein_coal` → 플린트베인 석탄
- `raw_flintvein_coal_cluster` → 플린트베인 석탄 원석
- `flintvein_coal_block` → 플린트베인 석탄 블록
- `scarlet_ember` → 스칼렛 엠버
- `raw_scarlet_ember_cluster` → 스칼렛 엠버 원석
- `scarlet_ember_block` → 스칼렛 엠버 블록
- `starcrown_coal` → 스타크라운 석탄
- `raw_starcrown_coal_cluster` → 스타크라운 석탄 원석
- `starcrown_coal_block` → 스타크라운 석탄 블록
- `dusk_eclipse_ember` → 더스크 이클립스 엠버
- `raw_dusk_eclipse_ember_cluster` → 더스크 이클립스 엠버 원석
- `dusk_eclipse_ember_block` → 더스크 이클립스 엠버 블록
- `dusk_eclipse_fuel_bucket` → 더스크 이클립스 액체 연료 양동이
- `flintvein_fuel_bucket` → 플린트베인 액체 연료 양동이
- `scarlet_fuel_bucket` → 스칼렛 액체 연료 양동이
- `starcrown_fuel_bucket` → 스타크라운 액체 연료 양동이
- `unrefined_dusk_eclipse_fuel_bucket` → 미정제 더스크 이클립스 액체 연료 양동이
- `unrefined_flintvein_fuel_bucket` → 미정제 플린트베인 액체 연료 양동이
- `unrefined_scarlet_fuel_bucket` → 미정제 스칼렛 액체 연료 양동이
- `unrefined_starcrown_fuel_bucket` → 미정제 스타크라운 액체 연료 양동이

#### Life/bio goo, pattern/morph/glow goo and related blocks (174–186)

- `bio_mother_rock` → 바이오 모체암
- `life_goo` → 생명 점액
- `block_sampler` → 블록 샘플러
- `pattern_goo` → 패턴 점액
- `pattern_restore_goo` → 패턴 복원 점액
- `sampled_stairs` → 패턴 계단
- `morph_goo` → 변형 점액
- `phase_block` → 페이즈 블록
- `tide_gate` → 조수 수문
- `terrain_goo` → 지형 점액
- `glow_goo` → 발광 점액
- `glow_goo_brush` → 발광 점액 브러시
- `warm_light_torch` → 따뜻한 빛 횃불

#### Goo fluid buckets, parasitic goo, controller and terminal (187–205)

- `blazebloom_goo_fluid_bucket` → 블레이즈블룸 점액 유체 양동이
- `dusktide_goo_fluid_bucket` → 더스크타이드 점액 유체 양동이
- `embercalyx_goo_fluid_bucket` → 엠버칼릭스 점액 유체 양동이
- `glow_goo_fluid_bucket` → 발광 점액 유체 양동이
- `life_goo_fluid_bucket` → 생명 점액 유체 양동이
- `morph_goo_fluid_bucket` → 변형 점액 유체 양동이
- `parasitic_goo_fluid_bucket` → 기생 점액 유체 양동이
- `pattern_goo_fluid_bucket` → 패턴 점액 유체 양동이
- `pattern_restore_goo_fluid_bucket` → 패턴 복원 점액 유체 양동이
- `primogel_goo_fluid_bucket` → 프리모겔 점액 유체 양동이
- `rockmarrow_goo_fluid_bucket` → 록매로 점액 유체 양동이
- `shadowpulse_goo_fluid_bucket` → 섀도펄스 점액 유체 양동이
- `starpendant_goo_fluid_bucket` → 스타펜던트 점액 유체 양동이
- `terrain_goo_fluid_bucket` → 지형 점액 유체 양동이
- `voidshimmer_goo_fluid_bucket` → 보이드시머 점액 유체 양동이
- `parasitic_goo` → 기생 점액
- `goo_brush` → 기생 점액 브러시
- `goo_controller` → 점액 네트워크 컨트롤러
- `goo_terminal` → 휴대용 점액 터미널

#### Clone family (206–214)

- `player_clone_module` → 클론 모듈
- `clone_chamber` → 클론 배양 챔버
- `consciousness_core` → 의식 코어
- `advanced_consciousness_core` → 고급 의식 코어
- `clone_life_support` → 클론 생명 유지 스테이션
- `memory_chip` → 메모리 칩
- `life_support_module` → 클론 생명 유지 모듈
- `harvest_module` → 클론 수확 모듈
- `recovery_module` → 클론 회수 모듈
- `life_fluid_source` → 생명 유체

#### Life fluid, goo fluid sources and liquid fuel sources (215–238)

- `rockmarrow_goo_fluid_source` → 록매로 점액 유체
- `embercalyx_goo_fluid_source` → 엠버칼릭스 점액 유체
- `starpendant_goo_fluid_source` → 스타펜던트 점액 유체
- `dusktide_goo_fluid_source` → 더스크타이드 점액 유체
- `primogel_goo_fluid_source` → 프리모겔 점액 유체
- `blazebloom_goo_fluid_source` → 블레이즈블룸 점액 유체
- `voidshimmer_goo_fluid_source` → 보이드시머 점액 유체
- `shadowpulse_goo_fluid_source` → 섀도펄스 점액 유체
- `life_goo_fluid_source` → 생명 점액 유체
- `parasitic_goo_fluid_source` → 기생 점액 유체
- `terrain_goo_fluid_source` → 지형 점액 유체
- `pattern_goo_fluid_source` → 패턴 점액 유체
- `pattern_restore_goo_fluid_source` → 패턴 복원 점액 유체
- `glow_goo_fluid_source` → 발광 점액 유체
- `morph_goo_fluid_source` → 변형 점액 유체
- `unrefined_flintvein_fuel_source` → 미정제 플린트베인 액체 연료
- `flintvein_fuel_source` → 플린트베인 액체 연료
- `unrefined_scarlet_fuel_source` → 미정제 스칼렛 액체 연료
- `scarlet_fuel_source` → 스칼렛 액체 연료
- `unrefined_starcrown_fuel_source` → 미정제 스타크라운 액체 연료
- `starcrown_fuel_source` → 스타크라운 액체 연료
- `unrefined_dusk_eclipse_fuel_source` → 미정제 더스크 이클립스 액체 연료
- `dusk_eclipse_fuel_source` → 더스크 이클립스 액체 연료

## 4. Highest-priority review points

- **Fumo personal names:** `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` — readings 싱예 / 윈여우완 / 마이치린 and the use of 후모 인형 are provisional.

- **Coined material stems:** 록매로 (Rockmarrow), 엠버칼릭스 (Embercalyx), 스타펜던트 (Starpendant), 더스크타이드 (Dusktide), 애시블룸 골드 (Ashbloom Gold), 스타프리즘 (Starprism), 타이드 에칭 합금 (Tide-Etched Alloy), 플린트베인 (Flintvein), 스칼렛 엠버 (Scarlet Ember), 스타크라운 (Starcrown), 더스크 이클립스 엠버 (Dusk Eclipse Ember). All are transliteration choices without an official Korean reference.

- **JDT transliterations:** 블레이즈골드, 페리코어, 셀레스티젬, 이클립스 합금, 블레이즈 엠버, 보이드플레임 석탄, 프리모겔/블레이즈블룸/보이드시머/섀도펄스 점액, and especially **시간 수정 / 시간 지팡이** (semantic choices) and **팩셀**.

- **Invented machine and goo wording:** 패턴 점액 / 패턴 복원 점액 / 패턴 계단 (纹铸), 변형 점액, 페이즈 블록, 조수 수문, 따뜻한 빛 횃불, 블록 샘플러, 점액 공학 수첩 (English canonical Goo Field Notes), 광물 조사 목록, 생명 합성조, 고급 주입기, 고급/확장형 점액 생성기, 클론 배양 챔버, 클론 생명 유지 스테이션, 휴대용 점액 터미널, 점액 네트워크 컨트롤러.

- **Tier and label wording:** 궁극의 for Ultimate (alternative 얼티밋), 확장형 for Extended, 확장형 고급 for 扩展高级, and 업그레이드: 빈 카드 for `Upgrade: Blank`.

- **JDT labels:** 고급 드로퍼 (not vanilla 공급기), 고급 교체기 for `Advanced Swapper` (Chinese omits 方块), and 기본 석탄 발전기 / 기본 액체 연료 발전기 following the Chinese 初级 tier rather than the English word Simple.
