# pt-BR pages-04 — itens para revisão humana

## Nomes derivados / interpretações
- 分子装配室 (AE2 Molecular Assembler) → **Montador Molecular**. Não há entrada no glossário pt-BR nem em `.i18n/official/pt-BR.json`; confirmar o nome exibido pelo AE2 em pt-BR.
- 折相门 / 水闸 / 荧光涂层 → **porta de dobra de fase** / **comporta** / **revestimento fluorescente** (sem termo oficial no glossário).
- 凝胶工程遗城 → **ruínas de engenharia da gosma**, em minúsculas no corpo do texto, seguindo o uso já consolidado em pages-01/02/03.
- 母岩 → **rocha-mãe**; o glossário registra 矿物母岩 como "Rocha-mãe mineral", forma usada quando o termo aparece como título.
- block entity → **entidade de bloco** (não há termo oficial; evita manter o inglês no corpo).
- 蚀空合金模板 → **Molde: Liga Eclipse**, seguindo `justdirethings:template_eclipsealloy` do glossário.
- 合金矿簇 → **aglomerados de liga** (derivado de /goo/alloys.html).

## Decisões que merecem confirmação
- Separadores de milhar mantidos como no original (`2,147,483,647`, `10,000`), coerente com pages-01/02/03; a convenção pt-BR usaria ponto.
- 升级卡 → **cartão** (masculino), como nas unidades anteriores.
- `jdte`, `jdte-ae`, `IGridTickable`, `X`, `X - 1`, `1 + Σ(Xᵢ - 1)` e o comando `/jdte timefreezer list` mantidos literais.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-04` → PASS (0 errors, 0 warnings).
