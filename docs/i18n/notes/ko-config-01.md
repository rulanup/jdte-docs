# ko config-01 검토 메모

출력: `.i18n/out/ko/config-01.json` — 11개 섹션, 96개 옵션, 설명 57개, 툴팁 1개. 중문 원문의 섹션·옵션 키와 필드 구성을 그대로 유지했다.
자체 점검: `node tools/i18n/checks.mjs ko config-01` → PASS (0 errors, 0 warnings).

## 이번 수정
- `server/clones.lifePerSecond`: 중문 「维生流体消耗（mB/秒）」를 「생명 유체 소비(mB/초)」로 옮겼다. pages-07의 클론 배양·생명 유지 설명과 영문 참고("Life Fluid per second")가 모두 배치된 클론이 `생명 유체`를 소비한다고 밝히므로, 별도 유체명처럼 읽히는 「생명 유지 유체」 대신 용어집의 `생명 유체`를 사용했다. `energyPerSecond`의 「维生能耗」는 「생명 유지 에너지 소비」로 유지했다.

## 사람 확인 필요
- `common/aeOutput`: 중문은 「AE 返回升级」이지만 용어집의 `ae_output_upgrade` 표기(「AE 출력 업그레이드」)로 통일했다. 옵션명 「返回间隔」은 「반환 간격」으로 옮겼다.
- `ultimateTimeWandBaseCostMultiplier.desc`: 영문 원문 "Ultimate Time Wand base multiplier cost multiplier"가 의미 중복으로 불명확해 「궁극의 시간 지팡이의 기본 비용 배율」로 옮겼다. 원 소스 의도 확인이 필요하다.
- `common/bioFactory.processFluidPerCycle`: 외부 모드명 `Productive Bees`는 고유명사로 보고 라틴 표기를 유지했고, 「开花流体」는 「개화 유체」로 옮겼다.
- 기계·업그레이드·유체 명칭은 `.i18n/glossary/ko.md` 표기를 그대로 사용했다: 기본/고급/확장형 고급 시간 가속기, 궁극의 시간 지팡이, AE 출력/AE 가속 업그레이드, 오버클럭/크리에이티브 업그레이드, 필터/범위/약탈 업그레이드, 에너지 양조 업그레이드, 전리품 제조기, 광물 추출기, 고급 물약 양조기, 바이오 공장, 생명 번식기, 점액 생성기, 다기능 시간 도구.
