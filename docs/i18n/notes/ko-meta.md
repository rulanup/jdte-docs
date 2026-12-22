# ko — releases / summaries review notes

Scope: `.i18n/out/ko/releases.json` (31 version keys) and `.i18n/out/ko/summaries.json` (22 entry keys). Simplified Chinese was the semantic source; English was used only to disambiguate. No Han characters and no added digits.

## Terminology aligned with existing ko units

- 凝胶工程手记 → 점액 공학 수첩; 凝胶 → 점액; 寄生凝胶 → 기생 점액; 四档凝胶 / 四档 → 네 등급의 점액 / 네 등급 (matches `pages-02`, `pages-09`).
- 遗城 / 遗迹 → 유적 (matches `pages-09` ruins page: 세 차원의 유적, 각 유적).
- 分身 → 클론; 记忆芯片 → 메모리 칩; 劳工模块 → 노동 모듈 (matches `pages-07` clone page section title 노동 모듈).
- 引雷针 → 피뢰침; 带电引雷针 → 충전된 피뢰침; 生物提取机 → 바이오 추출기; 样板 → 패턴; 铁砧 → 모루; 工作台 → 제작대.
- 便携凝胶终端 → 휴대용 점액 터미널, 凝胶网络控制器 → 점액 네트워크 컨트롤러: the glossary names, used in full in the terminal/controller summaries where the source says 凝胶控制器／涂层网络.

## Items needing human confirmation

1. `memory_chip` summary keeps the count **네 개의 녹화** (four recordings). The Chinese summary string only says 录制动作; the figure comes from the clone page (네 개의 녹화 슬롯) and the English reference. Remove it if the summary must stay strictly inside the Chinese string.
2. `0.6.5.9` — 与 Sunwell 同时修改闪电音效 rendered as a mod-vs-mod conflict: *Sunwell과 동시에 번개 사운드를 수정할 때 발생하던 시작 시 크래시*. Read as “both mods patch the lightning sound”, not as a player action.
3. `0.6.6.0` — 单屏输出仓 rendered 단일 화면 출력함 (all output slots shown on one screen), following `pages-06` 출력함.
4. `0.6.5.5` — 高阶燃料 rendered **상위 등급 연료**, not 고급 연료, to avoid clashing with the 고급 (Advanced) machine tier.
5. `0.6.4.1` — 三种默认隐藏的装饰玩偶 rendered 기본적으로 숨겨진 장식 인형 세 종 (the concrete items are 후모 인형, but the source is generic).
6. 锻造 rendered as the noun 단조 (단조할 때 / 지팡이 단조), matching the `pages-04` summary 단조 전의 바인딩. Existing units are inconsistent here: `pages-02`/`pages-03`/`pages-05` write 대장장이 작업대, `ui.json` writes 대장간 테이블.

## Self-check

`node tools/i18n/checks.mjs ko releases summaries` → PASS releases, PASS summaries (0 errors, 0 warnings).
