# es pages-03 — review notes

Output: `.i18n/out/es/pages-03.json` (13 pages). Self-check: `node tools/i18n/checks.mjs es pages-03` → PASS, 0 errors, 0 warnings.

## JDT-origin fluid names (not in the supplied glossary)

- **多态流体** → `Fluido polimórfico` (derived from `Catalizador polimórfico`).
- **烈焰燃液** → `carburante de ascua de blaze`; **虚炎燃液** → `carburante de llama del vacío`; **蚀空燃液** → `carburante de ascua de Eclipse`. These are coinages by analogy with the glossary material stems `Ascua de blaze`, `Carbón de llama del vacío` and `Ascua de Eclipse`; confirm against JDT's official es_ES fluid names if available.
- **原液** → `fluido base`; **未精炼燃液** → `carburante sin refinar`; **发电燃液** → `carburante para generación de energía`. Refined fuels and buckets use the glossary targets exactly.

## Modded mechanics and compatibility terms

- **经验流体** → `fluido de experiencia`; **假玩家** → `jugador falso` (also described as `jugador simulado` in the summary); **强制处死** → `muerte forzada`; **刷怪笼** → `generador de criaturas`.
- **神化** → `Apotheosis`; **回响** → `Eco`; **幼年** → `estado juvenil`. `Eco` is an unverified rendering of the Apotheosis attribute; confirm the mod's preferred Spanish wording.
- **龙之研究** → `Draconic Evolution`; **混沌守卫** → `Guardián del Caos`; **龙心** → `Corazón de dragón`; **混沌水晶** → `Cristal del Caos`; **同步掉落捕获器** → `capturador síncrono de botín`.
- **荚囊** → `cápsulas`; **紫水晶母岩** → `bloque de amatista en brote` (assumed vanilla es_ES block name); **背甲** → `placas dorsales`.
- **盔甲架** → `soportes para armaduras`; **下界之星** → `Estrella del Nether`.
- **扳手范围修饰键** → `tecla modificadora del alcance de la llave`; **FTB Ultimine 连锁按键** → `tecla de activación de FTB Ultimine`. Confirm these UI/key-binding labels against the mod.
- **能量过载升级** scope is rendered `Transmisor de energía`, matching the source's generic wording and the glossary's `justdirethings:energytransmitter`; confirm whether this card applies only to the JDTE advanced transmitter in the Spanish UI.
- `Plantilla: celestigema` (including the colon) is the glossary target for `template_celestigem`; `Celestigema` is used for the material.
- **抢夺升级 / 锋利升级** → glossary `Mejora de botín` / `Mejora de filo`; `Botín`, `Filo`, `Fortuna` and `Toque de seda` follow the vanilla enchantment names.
