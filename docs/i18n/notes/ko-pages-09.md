# ko pages-09 — review items

Self-check: `node tools/i18n/checks.mjs ko pages-09` → PASS (0 errors, 0 warnings).

## Coined structure names (own renderings, no official Korean reference)

- **破穹培养院 → 부서진 배양원** (English canonical: Shattered Conservatory).
- **熔胶铸炉 → 용융 점액 주조소** (Nether Gel Foundry).
- **折相星仪 → 페이즈 오러리** (End Phase Orrery); 折相 follows the glossary `phase_block` → 페이즈 블록.

## Other choices needing confirmation

- **资源蜜蜂 / Productive Bees → Productive Bees** (English mod name kept, matching the source, which also writes "Productive Bees" verbatim); 蜜蜂笼 → 벌 우리.
- **龙之研究 → Draconic Evolution**, **应用通量 → Applied Flux** (English mod names; the Chinese mod names are their Chinese localizations).
- Honeycomb family: 蜂蜜脾 → 벌집 조각, 蜜脾块 → 벌집 블록, 生命蜜脾 → 생명 벌집 조각 (vanilla-style 꿀벌집 wording not verified against `ko_kr` in this pass).
- **蛙明灯 → 개구리불**, **可疑炖菜 → 의심스러운 스튜**, **远古残骸 → 고대 파편**, **下界疣 → 네더 사마귀**, **拴绳 → 끈** (from the glossary).
- **纹铸伪装 → 패턴 점액 위장**, **潮幕水闸 → 조수 수문** (glossary `tide_gate`).
- **大型流体储罐 → 대형 유체 탱크** (glossary), but its intro calls it "JDT 유체 용기의 1000 B 버전", i.e. 유체 용기 for `fluid_canister`.

## Formatting

- The ruins page keeps the Chinese anchor `/ruins.html#宝箱`; `ruins` and `machines` have intro+sections only, with no title/summary, matching the source shape.
- Bold spans re-rendered with `marked`: no literal `**` left (the 94% clause was reworded so the closing markers are not glued to a particle).
