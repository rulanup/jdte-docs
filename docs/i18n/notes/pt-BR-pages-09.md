# pt-BR pages-09 — itens para revisão humana

## Nomes derivados / interpretações
- Estruturas das ruínas: 破穹培养院 → **Conservatório Estilhaçado**, 熔胶铸炉 → **Fundição de Gosma**, 折相星仪 → **Planetário de Fase**. Não há nomes oficiais no glossário; confirmar com o livro/estrutura do mod.
- 聚合注入器 (Draconic Evolution) → **Injetor de Fusão**; a API `IFusionInjector` permanece literal.
- 高级蜂箱 (Productive Bees) → **apiário avançado**; 产量基因 → **gene de produtividade**; 蜂明灯 → **sapolgo**; 可疑炖菜 → **ensopado suspeito**.
- 荧光凝胶 → **Gosma brilhante**; 荧光凝胶刷 → **Pincel de gosma brilhante**; 纹铸车间的凝胶 → **gosma da oficina de padrão**.
- 折相门 → **porta de fase** (o glossário só registra 折相方块 → Bloco de fase e 潮幕水闸 → Comporta da maré).
- 试验水闸 / 试验槽 → **canal de teste**; 检修箱 → **caixa de manutenção**.

## Decisões que merecem confirmação
- 应用通量 (Applied Flux) mantido como **Applied Flux** (nome do mod).
- `X`, `X - 1`, `1 + Σ(Xᵢ - 1)`, `IGridTickable`, `jdte-ae`, `worldgen/structure_set/gel_ruins_*.json` e `/locate structure ...` preservados byte-a-byte.
- Valores de configuração citados em prosa (2,000,000,000 FE; 268,435,456 FE; 512; 268,435,456) mantidos com separador de milhar do fonte.
- 十分钟 / 四档 / 四道 usados como numerais por extenso (**dez**, **quatro**), conforme a regra de numerais escritos.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-09` → PASS (0 errors, 0 warnings).
