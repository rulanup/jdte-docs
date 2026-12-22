# pt-BR ui — itens para revisão humana

Saída: `.i18n/out/pt-BR/ui.json` (188 chaves, mesmas do fonte). Autochecagem: `node tools/i18n/checks.mjs pt-BR ui` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **Fragmentos concatenados `查看` + título + `使用说明`** (pages.mjs:106) — Como o template não insere espaços, os valores carregam os seus: **"Ver instruções de "** e **" acima"**, produzindo "↑ Ver instruções de <título> acima". Confirmar se essa é a leitura desejada do link "voltar ao topo".
- **`项`** — Usado como sufixo numérico em contagens de categoria, resultados de filtro e opções de configuração. Escolhido **itens** (plural) para soar natural depois do número em todos esses contextos; `{n} 项` virou **{n} entradas** e `找到 {n} 项` virou **{n} resultados**.
- **`配置`** — Valor em minúscula (**configuração**) porque `tools/lib/locales.mjs:116` o substitui dentro de rótulos de categoria.
- **`装饰玩偶`** — Serve de resumo de reserva para itens sem summary (locales.mjs:90). Renderizado como **Pelúcia decorativa** (frase nominal, fiel ao fonte); a referência em inglês optou por uma frase instrucional.
- **`中文文档` / `输入中文名称…`** — O fonte menciona "documentação em chinês" e "nome em chinês"; como o site passa a ser em pt-BR, foram traduzidos como **Documentação** e **Digite nomes, IDs de registro ou chaves de configuração**.

## Convenções aplicadas
- Nomes de item vindos do glossário: Incubadora de cristais, Triturador biológico, Preparador de poções avançado, Transmissor de energia, Para-raios carregado, Misturador de fluido, Levantamento mineral, Fluid da vida (fluido da vida), Gosma de maré crepuscular, Grande estufa, Mesa de Trabalho, Mesa de Ferraria.
- Nenhum HTML cru, nenhum dígito novo; `{n}` preservado nas duas chaves que o têm.
