# ko config-03 검토 메모

출력: `.i18n/out/ko/config-03.json` — 11개 섹션, 91개 옵션, 설명 52개, 툴팁 2개. 중문 원문의 키·필드 구조를 그대로 유지했다.
자체 점검: `node tools/i18n/checks.mjs ko config-03` → PASS (0 errors, 0 warnings).

## 이번 수정
- 「退磁」를 「감자」로 옮긴 오역을 「탈자화」로 수정했다. `demagnetizationEnergyPerTick`의 이름·설명과 `mekanismIntegration`의 이름·설명에 반영했다.
- 「AE2 Growth Accelerators」는 AE2 한국어 명칭인 「성장 가속기」로 옮기고, 원문에 없는 「수정」을 제거했다 (`regularGrowthAcceleratorsAt8x`).
- 「高生命值边际损耗」의 이름을 「높은 생명력 구간 한계 손실」로 다듬었다.
- 괄호 앞 공백을 붙여쓰기로 통일해 config-01 및 렌더링된 문서와 맞췄다.
- `Mystical Agriculture`, `Mekanism`, `MekaSuit`, `Just Dyna Things`, `randomTick` 등 고유명사·식별자는 라틴 표기를 유지했다.

## 사람 확인 필요
- `regularGrowthAcceleratorsAt8x.desc`의 "ordinary budding blocks"가 바닐라 발아 블록(자수정 모암)을 뜻하는지, JDTE 모체암을 뜻하는지 확인이 필요하다. 현재는 「일반 모체암 블록」으로 옮겼다.
- 생명 추출기 관련 표기: config-03은 「생명력」을 쓰고 pages-08은 「체력」을 쓴다. 문서 전체에서 어느 쪽으로 통일할지 확인이 필요하다.
- 「탈자화」가 한국 모드 커뮤니티에서 통용되는 표기인지 확인을 권장한다.
