# ko pages-02 — terminology review notes

Unit: `.i18n/out/ko/pages-02.json` (13 pages). Self-check: `node tools/i18n/checks.mjs ko pages-02` → PASS, 0 errors, 0 warnings.

## Choices outside the glossary (for human review)

- **锻造台** is rendered with the official Java Edition string **대장장이 작업대**. Note: the already-committed `.i18n/out/ko/pages-05.json` uses **대장간대** in the same sentence pattern (entity acceleration upgrade). One of the two should be unified pack-wide; this unit follows the official vanilla name.
- **矿化凝胶** → **광물 점액** as the category name for the Rockmarrow-Goo family (link target `/goo/rockmarrow-goo.html`). Existing units diverge: `pages-08` writes 광화 점액, `pages-07` writes 해당 점액. The individual tier names stay glossary-exact (록매로 점액 / 엠버칼릭스 점액 / 스타펜던트 점액 / 더스크타이드 점액).
- **对应煤炭块** (催化煤炭 block) → **해당 석탄 블록**, with the catalyzed-coal item itself as **촉매 석탄**, following `pages-01` / `pages-05`.
- **原始煤炭** → **원초 석탄**, following `pages-01` (록매로 점액 + 원초 석탄 블록). The underlying JDT item name has no official Korean reference.
- **神秘农业** → **Mystical Agriculture** (Latin), matching `ui.json`, `config-03` and `pages-07`.
- **遗城 / 凝胶工程遗城** → **유적 / 점액 공학 유적**, following `ui.json` and `pages-05` / `pages-07`.
- **输出仓** → **출력 저장고** (generic output store, not the machine output slots, which stay **출력 슬롯** / **산출물 슬롯**).
- **应用 Flux (Applied Flux)** kept as the Latin mod name in the AE extraction refill rule.
- **假玩家 / 生物** → **가짜 플레이어 / 생물**; **刷怪蛋** → **생성 알**; **墨囊** → **먹물 주머니**; **鸡蛋** → **달걀**.

## Source-side notes

- `docs#第一条生产线` has an intentionally empty body in the source; the Korean body is empty as well, per the structure rule.
- Four-digit-plus values keep thousands separators (`800,000 mB`, `10,000,000 FE`, `2,147,483,647`), which the checker normalizes back to the source digits.
- Word numerals in the source (一张, 一份, 一种 …) stay words in Korean (한 장, 한 몫, 하나) so no extra digits are introduced.
