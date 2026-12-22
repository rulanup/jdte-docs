# Japanese review notes — pages-01

Scope: `.i18n/out/ja/pages-01.json` (12 pages). Glossary and official names were applied wherever supplied. The following renderings are not fixed by the supplied glossary or official lookup and merit a native-speaker or maintainer check.

## Terms not in the glossary / unverified names

- **AE2 / ExtendedAE interface names**: 无线访问点 → ワイヤレスアクセスポイント; the source's literal `linking` input slot was kept as-is. AE2 ME 接口 → MEインターフェース; ExtendedAE 扩展/超大接口 → 拡張インターフェース/オーバーサイズインターフェース. Official AE2/ExtendedAE ja_jp strings for these blocks were not available in the repository lookup.
- **JDT coal/ember blocks in goo/catalyzed-coal**: 原初煤炭块 → プリモコールブロック; 烈焰烬质块 → ブレイズエンバーブロック; 虚炎煤炭块 → ボイドフレイムコールブロック; 蚀空烬质块 → エクリプスエンバーブロック. The item stems ブレイズエンバー and ボイドフレイムコール are official; プリモ and エクリプス are inferred from official プリモジェル and エクリプス合金. The block forms and the tier-1/tier-4 names are not in the supplied lookup.
- **Descriptive coinages**: 催化煤炭 (page title) → 触媒石炭; 矿化凝胶 → 鉱化ゲル; 粗煤簇 → 粗石炭クラスター; 晶簇 → 結晶クラスター; 燃液精炼 (link text) → 液体燃料の精製; 锤击/连锁砍树 → ハンマー/連鎖伐採.
- **Vanilla potion-chain example**: 「水入り瓶 -> 奇妙なポーション -> 強化ポーション -> 延長ポーション」. 奇妙なポーション is the vanilla Awkward Potion rendering; the enhanced/extended names are generic category labels matching the source's generic wording. 力のポーション is used for 力量药水.

## Intentional source-language retention

- Inline code formulas in machines/potion-brewer remain byte-for-byte Simplified Chinese as required: `JDT时间手杖流体消耗 × 2 ÷ 3`, `费用 = 完整400tick费用 × 节省tick ÷ 400`, `256 × JDT时间手杖流体消耗 ÷ 384`. The surrounding prose is translated; 時流の杖 renders 时间手杖.
