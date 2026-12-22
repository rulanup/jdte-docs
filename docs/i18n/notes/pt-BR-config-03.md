# pt-BR config-03 — itens para revisão humana

Saída: `.i18n/out/pt-BR/config-03.json` (11 seções, 96 opções). Autochecagem: `node tools/i18n/checks.mjs pt-BR config-03` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **母岩 / 催生 (`common/crystalIncubator`)** — "母岩" segue o glossário como **rocha-mãe** (cache de rochas-mãe, rochas-mãe processadas por tick). "催生" foi traduzido como **indução** (indução de cristal): **Multiplicador máximo ajustável de indução**, **Multiplicador de indução com overclock**, **operações de indução por tick**. Confirmar se o mod usa outro verbo em pt-BR para o crescimento induzido.
- **budding blocks** — "ordinary budding blocks" virou **blocos de brotamento comuns**, alinhado a pages-08 ("brotos de cristal").
- **modo silêncio / contenção / desmagnetização** — Nomes de modo do Bloqueador de alcance em minúscula descritiva; "Silence mode" aparece como **modo Silêncio** na descrição.
- **`common/greenhouse.baseMultiplier`** — O nome do fonte é 「1 倍速生长工作量」; traduzido como **Trabalho de crescimento em 1x**.
- **Mystical Agriculture / Just Dyna Things** — Mantidos em latim como nomes de mods.

## Convenções aplicadas
- "per active tick / per tick / per real server tick" → **por tick ativo / por tick / por tick real do servidor**.
- Numerais: só os dígitos do fonte (8x, 10 ticks, 1, 100, 10, 0.1, 5, 65, 65536, 0). Numerais em palavra (三/一次/每个) permanecem palavras.
- Termos do glossário usados literalmente: Congelador de tempo, Extrator de vida, Emissor/Receptor de itens e fluidos, Coletor de itens avançado, Bloqueador de alcance, Talismã de reparo, Incubadora de cristais, Estufa, Grande estufa, Máquina de infusão, Melhoria de overclock, Melhoria criativa, Transmissor de energia avançado.
