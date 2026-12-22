# pt-BR meta (releases + summaries) — itens para revisão humana

Saídas: `.i18n/out/pt-BR/releases.json` (31 versões) e `.i18n/out/pt-BR/summaries.json` (22 entradas). Autochecagem: `node tools/i18n/checks.mjs pt-BR releases summaries` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **1.0.0.0: 劳工模块** — Traduzido como **módulos de trabalho**. Não há entrada de glossário para esse item; confirmar se a documentação usa outro nome (por exemplo, "módulo de labor").
- **0.6.6.0: 单屏输出仓** — Renderizado como **compartimento de saída em uma única tela**; confirmar se a interface do mod usa "compartimento", "painel" ou "aba".
- **0.6.5.2 / 0.6.3.x: 普通和大型矿物提取机** — **Extrator de minerais comum** (glossário: Extrator de minerais / Grande extrator de minerais).
- **0.6.3.2 / 1.0.0.0: 温室** — Segue o glossário: **Estufa** e **Grande estufa**.
- **Números** — Mantidos 16×, 32× como "16 vezes / 32 vezes" quando o fonte usa 倍; 64, 128, 8, 1024, 20, 64, 36, 4 permanecem algarismos. 1024 sem separador de milhar, igual ao fonte.
