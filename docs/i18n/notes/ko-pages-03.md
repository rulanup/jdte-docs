# ko pages-03 — terminology review notes

Unit: `.i18n/out/ko/pages-03.json` (13 pages). Self-check: `node tools/i18n/checks.mjs ko pages-03` → PASS, 0 errors, 0 warnings.

## Choices outside the glossary (for human review)

- **锻造台** → **대장장이 작업대** (official vanilla string). See the pages-02 note: `pages-05` uses 대장간대 for the same sentence; unify one way.
- **荚囊** → **꼬투리** (the bio mother rock pod). No glossary row exists; 꼬투리 was chosen over a transliteration for readability. **紫水晶母岩** (budding amethyst) is written **자수정 모암**, which I believe matches the vanilla Korean string but has no supplied source to verify.
- **神化刷怪笼 / 龙之研究 / LootJS / FTB Ultimine / Create** are kept as Latin mod names: **Apothic**, **Draconic Evolution**, **LootJS**, **FTB Ultimine**, **Create**. `神化` → **Apothic** follows the English reference (Apothic Spawners); if the pack prefers 아포테오시스, change both occurrences of Apothic.
- **回响** (echoing spawner stat) → **메아리**, following the vanilla Korean enchantment name.
- **混沌守卫 / 混沌水晶 / 龙心** → **카오스 가디언 / 카오스 수정 / 드래곤 하트**.
- **被动生物** → **비적대 생물**, paired with **적대 생물**; the three Bio Crusher modes stay short labels **적대 / 우호 / 전체**.
- **盔甲架** → **갑옷 거치대** (vanilla), **下界之星** → **네더의 별**, **告示牌** → **표지판**.
- **多态流体 / 烈焰燃液 / 虚炎燃液 / 蚀空燃液** (JDT liquid fuels with no glossary row) → **다형성 유체 / 블레이즈 엠버 액체 연료 / 보이드플레임 액체 연료 / 이클립스 엠버 액체 연료**, built from the glossary stems for the matching solids (블레이즈 엠버, 보이드플레임 석탄, 이클립스 합금).
- **战利品去向** table column → **전리품 처리 위치**; the dynamic paged output slots of the Extended Bio Crusher → **동적 페이지 출력 슬롯**.
- **刷怪笼** → **스포너**, **假玩家** → **가짜 플레이어**, **经验球** → **경험 구체**.
- **物品放置器** in the `logistics` intro is rendered **아이템 송신기**, per the documented 송신기/수신기 convention in `ko-terms.md` §2.

## Source-side notes

- `machines/bio-crusher#功能` and `items/eclipsealloy-wrench#使用方法` are heading-only parents in the source; their Korean bodies stay empty.
- `machines/bio-crusher#专用升级槽` contains two `####` sub-headings inside the body; they are translated in place, no new headings added.
- The formula span in `machines/bio-crusher#经验流体` is the one permitted localizable span: `경험 유체 = 최종 경험치 포인트 × experienceFluidPerPoint`, with the variable name and operators unchanged.
