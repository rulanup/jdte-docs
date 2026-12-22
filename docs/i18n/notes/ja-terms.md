# Japanese (ja) terminology notes — JDT Extras documentation

Scope: `.i18n/out/ja/names.json` (238 JDTE item names) and `.i18n/out/ja/materials.json` (118 external material names). Simplified Chinese was the semantic source; English names were used only to disambiguate.

## 1. Names taken verbatim from official translations

### Minecraft: Java Edition (`ja_jp`)

- **All 66 `minecraft:*` materials** in `materials.json` use the official Java Edition `ja_jp` item/block strings, taken from the vanilla language data mirrored by `misode/mcmeta` (`1.21.4-assets`, `assets/minecraft/lang/ja_jp.json`). These are in-game names, not literal renderings.
- Notable non-literal or easily mistranslated forms: `redstone` → **レッドストーンダスト** (the in-game item name; the shorter レッドストーン is not the official item string), `experience_bottle` → **エンチャントの瓶**, `quartz` → **ネザークォーツ**, `lodestone` → **ロードストーン**, `lead` → **リード**, `clay_ball` → **粘土玉**, `hay_block` → **干草の俵**, `glow_ink_sac` → **輝くイカスミ**, `grindstone` → **砥石**, `rooted_dirt` → **根付いた土**, `tinted_glass` → **遮光ガラス**, `red_stained_glass` → **赤色の色付きガラス**, `polished_andesite` → **磨かれた安山岩**, `golden_apple` → **金のリンゴ**, `golden_carrot` → **金のニンジン**, `water_bucket` → **水入りバケツ**, `diamond_pickaxe` → **ダイヤモンドのツルハシ**, `iron_hoe` → **鉄のクワ**.
- Vanilla terminology reused in JDTE renderings: Wither **ウィザー**, Ender Dragon **エンダードラゴン**, Elder Guardian **エルダーガーディアン**, spawn eggs **…のスポーンエッグ**, torch **松明**, lightning rod **避雷針**, apple **リンゴ**, bucket **…入りバケツ**; enchantment names Fortune **幸運**, Looting **ドロップ増加**, Sharpness **ダメージ増加** (used in `fortune_upgrade`, `looting_upgrade`, `sharpness_upgrade`).

### Just Dire Things (official `ja_jp`)

- Source: the official JDT language file supplied for this task (`D:/mc-mod/JustDireThings-1.21.1/.../src/main/resources/assets/justdirethings/lang/ja_jp.json`; 483 keys) and the lead's `.i18n/official/ja.json` lookup. The upstream `Direwolf20-MC/JustDireThings` `main` file was also read and agreed on every value used.
- **All 42 `justdirethings:*` materials** use the official value verbatim (the 42 non-null JDT rows in `.i18n/official/ja.json`). This includes the official, sometimes non-literal, names: `blazegold_ingot` **ブレイズゴールドインゴット**, `ferricore_ingot` **フェリコアインゴット**, `celestigem` **セレスティジェム**, `eclipsealloy_ingot` **エクリプス合金インゴット**, `eclipsealloy_paxel` **エクリプス合金のパクセル**, `coal_t2` **ブレイズエンバー**, `coal_t3` **ボイドフレイムコール**, `gooblock_tier1..4` **プリモジェル浸食体 / ブレイズブルーム浸食体 / ボイドシマー浸食体 / シャドウパルス浸食体**, `time_wand` **時流の杖**, `time_crystal` **タイムクリスタル**, `portalgun_v2` **発展型ポータルガン**, `energytransmitter` **エネルギー送信機**, `experienceholder` **経験値貯蓄機**, `fluid_canister` **液体用容器**, `pocket_generator` **携帯用発電機**, `machinesettingscopier` **機械設定コピー機**, `generatort1` **基本型固体燃料発電機**, `generatorfluidt1` **基本型液体燃料発電機**, and the official colon forms `鍛冶型:…` and `アップグレード:…`.
- Official JDT base terms reused inside JDTE renderings (the JDTE item itself has no official key): **クリック機 / ブロック破壊機 / ブロック設置機 / 交換機 / ドロッパー / センサー / 液体収集機 / 液体配置機 / 固体燃料発電機 / 液体燃料発電機 / 経験値貯蓄機 / 時流の杖 / ポータルガン / 携帯用発電機 / 燃料用容器 / ポーション用容器 / エネルギー送信機 / アイテム収集機 / 機械設定コピー機 / エクリプス合金のレンチ / 時流の液体**. Official JDT uses **液体** (not 流体) in its machine names and **発展型** for Advanced/T2; both are preserved where they come from the official name.

### Applied Energistics 2 (official `ja_jp`)

- Source: official AE2 file supplied for this task (`D:/mc-mod/Applied-Energistics-2-main/src/main/resources/assets/ae2/lang/ja_jp.json`); also matched the upstream `AppliedEnergistics/Applied-Energistics-2` `main` file.
- **All 6 `ae2:*` materials** use the official value verbatim: `calculation_processor` **演算プロセッサ** (not 計算), `export_bus` **MEエクスポートバス**, `import_bus` **MEインポートバス**, `pattern_provider` **MEパターンプロバイダー** (official `block.ae2.pattern_provider`), `speed_card` **加速カード** (official string; the English reference in our source files says Speed Card), `wireless_receiver` **無線受信機**.

### Mystical Agriculture (official repository `ja_jp`)

- Source: official repository `BlakeBr0/MysticalAgriculture`, branch `26.1`, `src/main/resources/assets/mysticalagriculture/lang/ja_jp.json`. The three material names use its official item strings: `inferium_essence` **インフェリウムのエッセンス**, `prosperity_seed_base` **プロスペリティの基底種**, `prosperity_shard` **プロスペリティの欠片**. The word **エッセンス** is also used for JDTE's 精华.

### Just Dyna Things

- The upstream repository `DevDyna/JustDynaThings` (branches `26.1`, `21.1`, `dev`) contains only `en_us`, `pt_br` and `zh_cn` language files; no official `ja_jp` was found. `justdynathings:eclipse_alloy_solar_panel` → **エクリプス合金ソーラーパネル** is therefore an own rendering, built from official JDT **エクリプス合金** + **ソーラーパネル**.

## 2. Own renderings and conventions (JDTE originals)

No official JDTE Japanese localization was supplied, and none of the consulted official files covers JDTE's own names; every value in `names.json` is a proposed JDTE rendering, not an official in-game string.

- **Tiers.** For machines: 初级 → **基本型**, 高级 → **発展型**, 扩展 → **拡張型**, mirroring official JDT's 基本型/発展型. Extended machines use 拡張型 as the tier label instead of stacking prefixes (e.g. `extended_clicker` → 拡張型クリック機, `extended_block_breaker` → 拡張型ブロック破壊機, `extended_fluid_collector` → 拡張型液体収集機, `extended_generator` → 拡張型固体燃料発電機, `extended_experience_holder` → 拡張型経験値貯蓄機). For upgrade cards and components: 高级 → **上級** (e.g. `advanced_ae_output_upgrade` → 上級AE出力アップグレード, `advanced_consciousness_core` → 上級意識コア); 顶级 → **アルティメット** (`ultimate_capacity_upgrade`, `ultimate_time_wand` → アルティメット時流の杖, `ultimate_portal_gun` → アルティメットポータルガン).
- **升级 / 扩展升级.** 升级 → **アップグレード** throughout; `extended_upgrade` → **拡張アップグレード**. `upgrade_storage` → アップグレードストレージ, advanced → 上級アップグレードストレージ.
- **凝胶 / 流体.** 凝胶 → **ゲル** everywhere in JDTE originals (`life_goo` → 生命ゲル, `glow_goo_brush` → 発光ゲルブラシ, …). JDTE's 流体 → **流体** (`流体アップグレード`, `流体送信機`, `大型流体タンク`, `生命流体`, `…ゲル流体`). Buckets follow the official …入りバケツ pattern (`生命流体入りバケツ`, `ロックマロウゲル流体入りバケツ`). Official JDT `浸食体` is kept only for the four official JDT materials, not extended to JDTE's own goo items.
- **Official JDT stems inside JDTE fluids.** `blazebloom` → **ブレイズブルーム**, `voidshimmer` → **ボイドシマー**, `shadowpulse` → **シャドウパルス**, `primogel` → **プリモジェル**. JDTE fluid names add ゲル + 流体 (e.g. ブレイズブルームゲル流体); `primogel_goo_fluid_source` is **プリモジェル流体** to avoid the stutter プリモジェルゲル.
- **Invented proper nouns (katakana, following official JDT's transliteration habit).** `rockmarrow` → **ロックマロウ**, `embercalyx` → **エンバーカリックス**, `starpendant` → **スターペンダント**, `dusktide` → **ダスクタイド**, `ashbloom gold` → **アッシュブルームゴールド**, `starprism` → **スタープリズム**, `tide-etched alloy` → **タイドエッチド合金**, `flintvein` → **フリントヴェイン**, `scarlet ember` → **スカーレットエンバー**, `starcrown` → **スタークラウン**, `dusk eclipse ember` → **ダスクエクリプスエンバー**. These stems are reused consistently in goo, soil, raw ore/raw cluster, ingot/block and fuel families.
- **Raw ores and fuels.** Raw items use official JDT/Minecraft pattern **…の原石** (`ロックヴェイン鉄の原石`, `フリントヴェインコールの原石`, …); raw clusters use **…の原石の塊** (modelled on official アメジストの塊). Ingots/blocks use official JDT pattern **…インゴット / …ブロック** (`アッシュブルームゴールドインゴット`, `タイドエッチド合金ブロック`). Refined and unrefined fuels follow official JDT **…燃料 / 未精製…燃料** (`フリントヴェイン燃料`, `スカーレット燃料`, `スタークラウン燃料`, `ダスクエクリプス燃料` and 未精製 forms).
- **Generic vocabulary.** 创造 → **クリエイティブ** (upgrade, solar panel, energy cell); 时运/抢夺/锋利 use official enchantment words as noted above; 太阳能板 → **ソーラーパネル** (`集光 / 特異点 / 恒星核融合 / 次元崩壊 / クリエイティブ`); Agent nouns use established Japanese technical words (**プロセッサ**, **コントローラー**, **モジュール**, **ターミナル**); machines end in **機 / 器 / 装置** as natural (粉砕機, 抽出機, 生成機, 発電機, 加速器, 安定器, 混合機, 凍結器, 抑制器, 遮断器, 梱包機, 育成機, 醸造機). 形态 → 形態, 地貌 → 地形, 荧光 → 発光, 寄生 → 寄生. 纹铸 is coined as **紋鋳** (`紋鋳ゲル`, `紋鋳復元ゲル`, `紋鋳階段`). `phase_block` → **フェーズブロック**, `tide_gate` → **タイドゲート**, `warm_light_torch` → **暖光の松明**, `clone_chamber` → **クローン培養チャンバー**, `goo_terminal` → **携帯ゲルターミナル**, `mineral_survey` → **鉱物調査記録**, `time_multitool` → **多機能時流ツール**, `time_fluid_catalyst` → **時流の液体触媒**.
- **Fumo dolls.** Treated as personal names; katakana readings are provisional: `xingye_fumo` → **シンイエのぬいぐるみ**, `cainiaoyo_fumo` → **ユンユーワンのぬいぐるみ**, `maiqilin_fumo` → **マイチーリンのぬいぐるみ**.
- Orthography: no spaces in item names; full-width katakana with ー (long-vowel mark) where required; Japanese shinjitai only (e.g. 鉄, 鉱, 発, 拡, 張, 鋳, 髄 avoided in favour of katakana proper nouns); registered IDs unchanged; no tier digits added. `AE` is kept half-width and joined directly to Japanese (AE出力アップグレード).

## 3. Official name not verified — human review

- **`materials.json`: 1 entry** — `justdynathings:eclipse_alloy_solar_panel` (no official `ja_jp` found; proposed エクリプス合金ソーラーパネル). All other 117 material entries come from official files named above.
- **`names.json`: all 238 entries are unverified as official names** — none has a same-ID key in the official JDT `ja_jp` file, and no official JDTE `ja_jp` was available. They are consistent proposals only. Highest-risk items for a native-speaker/terminology review:
  - Fumo proper names: `xingye_fumo`, `cainiaoyo_fumo`, `maiqilin_fumo` (readings/spelling of personal names).
  - Coined material stems and their whole families: `rockmarrow_*`, `embercalyx_*`, `starpendant_*`, `dusktide_*`, `ashbloom_gold_*`, `starprism_*`, `tide_etched_alloy_*`, `flintvein_*`, `scarlet_*`, `starcrown_*`, `dusk_eclipse_*` — in particular ロックマロウ, エンバーカリックス, タイドエッチド合金, and the 原石の塊 cluster pattern.
  - New machine/device coinages: `basic/advanced/extended_glue_activator` (粘着活性機), `advanced/extended_gel_generator` (ゲル生成機), `advanced/extended_infusion_machine` (注入機), `advanced/extended_bio_crusher` (生物粉砕機), `advanced/extended_bio_extractor` (生物抽出機), `bio_factory` (バイオ工場), `crystal_incubator` (クリスタル育成機), `factory_packer` (工場梱包機), `range_blocker` (範囲遮断器), `time_freezer` / `extended_time_freezer` (時間凍結器), `mineral_survey` (鉱物調査記録), `time_multitool` (多機能時流ツール), `pattern_goo` / `pattern_restore_goo` / `sampled_stairs` (紋鋳…), `phase_block`, `tide_gate`.
  - The tier prefixes **上級** / **アルティメット** on upgrade cards and **拡張型** on Extended machines are project conventions, not official JDT wording; `extended_generator` / `extended_fluid_generator` intentionally use official 固体燃料発電機 / 液体燃料発電機 rather than a literal rendering of 煤炭发电器 / 燃液发电器.
  - `justdirethings`-style official spellings were not available for JDTE's 時流 compounds: `time_fluid_catalyst`, `time_multitool`, `ultimate_time_wand` combine official 時流の液体 / 時流の杖 with JDTE wording and merit a consistency check.
