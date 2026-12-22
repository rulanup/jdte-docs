# ko — config-02 review notes

Output: `.i18n/out/ko/config-02.json` — 11 sections, 86 options, 62 descriptions and 2 tooltips, with every key and option field matching the Simplified Chinese source.
Self-check: `node tools/i18n/checks.mjs ko config-02` → `PASS config-02` (0 errors, 0 warnings). The refreshed glossary was re-read: this unit mentions no experience-holder item, so the 저장소/저장기 correction does not change any output string; no `저장기` remains.

## Items for human review

- **Fluid and effect names outside the glossary** — 传送流体 → 포탈 유체, 经验流体 → 경험치 유체, 时间流体 → 시간 유체, and 粒子 → 파티클. 포탈 유체 and 경험치 유체 agree with the existing Korean `pages-05` output; 시간 유체 agrees with `config-01`/`config-03`. 파티클 is the community loanword (vanilla Korean uses 입자); confirm the preferred register.
- **External proper nouns** — Draconic Evolution and Applied Flux are left in Latin as mod proper names; 混沌守卫 → 카오스 가디언; 假玩家 → 가짜 플레이어. None is in the refreshed glossary or `official/ko.json`; a native check against Korean Draconic Evolution/Applied Flux usage is welcome.
- **Server-authoritative wording** — 服务器权威 is rendered as 서버 권위 방식의 (for example, 서버 권위 방식의 옵션입니다). This preserves the technical concept; a looser administrative phrasing is possible if preferred.
- **English in-source comments translated interpretively** — `baseWorkRate` → 경과한 틱마다 속도 배율에 따라 누적되는 배양 작업량; `maxEntities` → 각 루트 엔티티에 탑승한 엔티티들의 트리 구조까지 포함; `sourceChangeRetries` → 상한 내에서 재포착을 시도하는 횟수; `maxAxis`/`maxVolume` → 절대 안전 상한; `playerChargeMaxCallsPerItem` → 호출당 수신량이 제한된 장비. Word numerals were kept as words: 이의 거듭제곱, 네 배, 하나, 하나씩, 한 번, 두 번, 한 장, 하나당.
- **Generic fluid tanks are not the fluid-canister item** — 传送流体罐 and 流体罐容量 describe built-in tanks and are rendered 포탈 유체 탱크 / 유체 탱크, not the glossary item `justdirethings:fluid_canister` → 유체 용기. A raw substring scan therefore flags those two fields as false positives.

## Consistency notes

- Glossary names used verbatim: 궁극의 포탈 건, 바이오 분쇄기 / 고급·확장형 바이오 분쇄기, 용량 업그레이드, 오버클럭 업그레이드, 범위 업그레이드, 발전기 업그레이드, 날카로움 업그레이드, 약탈 업그레이드, 생명 합성조, 생명 유체, 고급 에너지 전송기, all four solar-panel tiers, 기본/고급/확장형 고급 시간 가속기, 시간 정지기/확장형 시간 정지기, and all three 후모 인형 names.
- Shared `server/timeAccelerator` labels follow the sibling `config-03` wording: 스케줄링, 렉, 읽기 전용, 1-60초, 전용 또는 원격 서버. 반경 follows `config-01`/`config-03` instead of 반지름.
- Source digits are preserved field by field; English word numerals (two, four) and Chinese word numerals (一, 两, 四) are rendered as Hangul words, not digits.

## 2026-12-22 update

- `common/factoryPacker.baseRadius.desc`: "powers of two" is now rendered 「범위 업그레이드를 설치할 때마다 두 배씩 곱해집니다」 so the source word numeral stays a word and no digit is introduced.
- Parentheses were normalized to the attached Korean form (「용량(FE)」, 「수리 주기(틱)」), matching `config-01` and the rendered pages; spacing only, no wording changes.
- Re-ran `node tools/i18n/checks.mjs ko config-02`: PASS (0 errors, 0 warnings).
