# ja — pages-04 review notes

Unit: `pages-04` (13 pages, 38 sections). Self-check: `PASS pages-04` (0 errors, 0 warnings).

## Non-glossary renderings used in this unit

- **时间流体 → 時流の液体**: followed the official JDT base term recorded in `ja-terms.md` and peer units (pages-02/pages-07).
- **凝胶工程遗城 → ゲル工学の遺跡**, **遗城隐藏箱 → 遺跡の隠しチェスト**: aligned with peer units pages-02/pages-07.
- **合金矿簇 → 合金の原石の塊**, **核源铁块 → フェリコアブロック**, **多态流体 → 多態性流体**: aligned with peer units pages-07/pages-02.
- **折相门 → フェーズゲート**, **水闸 → タイドゲート**, **荧光涂层 → 発光コーティング** (`goo` intro): 折相门 and 荧光涂层 are not glossary entries. フェーズゲート is a provisional coinage built on glossary フェーズブロック; タイドゲート is the glossary name for 潮幕水闸. Native-speaker check welcome.
- **核源铁块 → フェリコアブロック**: inferred from official フェリコアインゴット and peer usage; no direct official block entry was supplied.

## Technical / UI wording to verify

- **AE2 section (`time/time-accelerator#AE2-Grid-加速`)**: 分子装配室 → 分子組立機, 合成 CPU → クラフトCPU, Grid → グリッド, 完整 Grid 模式 → フルグリッドモード. The lifecycle phase names (Server Start / Level Start / Level End / Server End), `IGridTickable`, `jdte-ae`, AE2 19.2.17+, 1024x/1023/4096 are kept as in the source. Please confirm 分子組立機 / クラフトCPU against the project's AE2 Japanese convention.
- **Goo network UI labels**: 加速 → 加速 (Boost), 同类继承 → 「同種継承」, 输入配料 → 入力配合, 汇流节点 → 合流ノード, 定位 → 位置特定, 输出策略 → 出力戦略, 顺序输出/优先级输出 → 順序出力/優先度出力. These are consistent in-unit but are provisional renderings of the Chinese UI labels and may need matching to the mod's actual ja_jp GUI strings.
- **高速锯木工厂 → 高速製材工場**, 原木仓/成品仓 → 原木チェスト/完成品チェスト, 当刻预算 → そのティックの予算: descriptive renderings; no glossary entry exists.
- **超频/降频** in prose are rendered with the full glossary card names オーバークロックアップグレード / アンダークロックアップグレード where the source uses them as installable upgrades.

## Source ambiguity retained

- `upgrades/ultimate-essence-conversion-upgrade#在温室中使用`: 「三个等级共享每台机器一张卡的限制」 is rendered literally as 「三つの等級は、機械一台につきカード一枚という制限を共有します」. The source does not explicitly name which three tiers share the limit (likely the three tiers of the essence-conversion upgrade).
