# ko pages-04 — review items

Self-check: `node tools/i18n/checks.mjs ko pages-04` → PASS (0 errors, 0 warnings).

## Non-glossary choices needing confirmation

- **物品放置器 → 아이템 송신기** (basic/advanced/extended). Kept the 송신기/수신기 pairing already recorded in `ko-terms.md` §2, although the Chinese display name literally says 放置器.
- **蚀空合金模板 → 이클립스 합금 형판.** Follows the `template_eclipsealloy` → `형판: 이클립스 합금` pattern in the glossary; 模板 here is the smithing template, not a crafting pattern.
- **精准采集 → 섬세한 손길** (vanilla Silk Touch); **时运 → 행운**, **抢夺 → 약탈** (vanilla enchantment names).
- **分子装配室 → 분자 조립기**, **样板供应器 → 패턴 공급기** (the latter from the official AE2 list). 分子 조립기 is not in the supplied official extract, so it is unverified.
- **凝胶工程遗城 → 점액 공학 유적**, matching the rendering already used in `pages-02`. 折相门 / 水闸 / 荧光涂层 in the goo overview: 페이즈 문 / 수문 / 발광 코팅.
- **合金矿簇 → 합금 군집** (no 粗 prefix, so no 원석, per the raw-cluster convention in `ko-terms.md`).
- **「同类继承」 → "같은 종류 상속"** (UI label, Inherit); 汇流节点 → 합류 노드; 通用输出 → 공용 출력.

## Formatting

- Section anchor keys are byte-for-byte Chinese as required; link targets keep the Chinese fragment `/ruins.html#宝箱`.
- Bold spans were re-rendered with `marked` and produce `<strong>` with no literal `**` remaining.
