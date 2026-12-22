# Japanese (ja) translation notes — pages-07

Scope: `.i18n/out/ja/pages-07.json` (12 pages). The required checker reports PASS with 0 errors and 0 warnings.

## Items for human review

- **JDT fluid names not present in the glossary.** 时间流体 is rendered as **時流の液体**, following the official JDT wording recorded in `.i18n/notes/ja-terms.md`. 多态流体 is rendered as **多態性流体** by analogy with the official `多態性触媒`; JDT 传送流体 is rendered as **ポータル流体** (English reference: Portal Fluid). The latter two were not verified against an official `ja_jp` string.
- **Clone Module UI labels are provisional.** 接管 → **憑依**, 回本体 → **本体へ戻る**, 录制 → **記録**, 回收 → **回収**, 循环记忆芯片 → **メモリーチップをループ**, 运行劳工模块 → **労働モジュールを実行**. These should be matched to the actual in-game `ja_jp` labels if they exist.
- **Productive Bees names.** 资源蜜蜂 is rendered as the mod name **Productive Bees**; 生命流体蜜蜂 → **生命流体ミツバチ**, 生命蜜脾 → **生命ハニカム**, 蜂蜡 → **蜜蝋**, 离心机 → **遠心分離機**. These terms are not in the glossary and need checking against the mod localization.
- **JDT base blocks.** 核源铁块 / 烈焰金块 / 蚀空合金块 are rendered **フェリコアブロック / ブレイズゴールドブロック / エクリプス合金ブロック**, derived from the official ingot names; they are not listed in `.i18n/official/ja.json`.
- **Base machine names absent from the glossary.** 生命提取器 → **生命抽出機**, 灌注机 → **注入機**, 流体发送器 → **流体送信機**, 生物粉碎机 → **生物粉砕機**. These follow the documented tier names but the unqualified base names are not listed.
- **温室矩阵** is rendered **温室マトリクス** (standalone JDTE-Matrix add-on; not in the glossary).
