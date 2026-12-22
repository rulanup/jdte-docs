# pt-BR pages-03 — itens para revisão humana

## Nomes derivados / interpretações
- 神化 → **Apotheosis** (mod) e 回响 → **eco**: o termo "回响" não tem equivalente no glossário; foi traduzido literalmente como eco (atributo de gerador de criaturas).
- 龙之研究 → **Draconic Evolution**; 混沌守卫 → **Guardião do Caos**; 龙心 → **coração do dragão**.
- 下界之星 → **Estrela do Nether**; 荚囊 (bolsa da rocha-mãe biológica) → **bolsa**.
- 多态流体 → **Fluido polimórfico** (derivado de Catalisador polimórfico); 烈焰燃液 / 虚炎燃液 / 蚀空燃液 → combustível de blaze / de Voidflama / de Eclipse, por analogia com os combustíveis que já estão no glossário.
- 未精炼燃液 → **combustível líquido bruto**; 发电燃液 → **combustível líquido para geração**; 燃液发电器 → **Gerador à combustível** (o glossário grafa "Gerador à Combustível Simples").

## Decisões que merecem confirmação
- 蚀空合金扳手 → **Chave de Liga Eclipse** (glossário `eclipsealloy_wrench`).
- 扳手范围修饰键 → **tecla modificadora de alcance da chave** (nome de tecla exibido no jogo pode diferir).
- A fórmula `经验流体 = 最终经验点数 × experienceFluidPerPoint` foi localizada para `fluido de experiência = pontos de experiência finais × experienceFluidPerPoint`, mantendo `experienceFluidPerPoint` literal.
- `####` subtítulos de 抢夺升级/锋利升级 mantidos como títulos Markdown (mesma quantidade do original).

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-03` → PASS (0 errors, 0 warnings).
