# pt-BR config-02 — itens para revisão humana

Saída: `.i18n/out/pt-BR/config-02.json` (11 seções, 96 opções). Autochecagem: `node tools/i18n/checks.mjs pt-BR config-02` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **`common/content.disabledBlocks`** — O fonte chinês traz só "IDs de blocos ou prefixos de diretório; sem namespace, o padrão é jdte". A referência em inglês acrescenta uma frase de exemplo ("time_accelerator desabilita apenas aquela família quando listada") que **não** existe no fonte, por isso não foi traduzida. Se a frase deve entrar na versão pt-BR, ela precisa ser adicionada antes nas unidades zh/en.
- **龙之研究 / 混沌守卫 (`common/bioCrusher`)** — Traduzidos como **Draconic Evolution** (mod) e **Guardião do Caos**; "FakePlayer" virou **jogador falso**. Confirmar os nomes usados pela comunidade brasileira para esse chefe.
- **Block Entities mode (`common/entitySuppressor`)** — Renderizado como **modo Entidades de bloco**.
- **Applied Flux / MekaSuit / ME Interface** — Mantidos em latim como nomes de mods/equipamentos: **Applied Flux**, **MekaSuit**, **Interface ME**.
- **`common/ultimatePortalGun.fluidCapacity`** — "传送流体" (Portal Fluid) não está no glossário; usado **fluido de portal**.

## Convenções aplicadas
- Títulos de seção com o nome do equipamento do glossário: Triturador biológico, Empacotador de fábrica, Tanque de síntese de vida, Preparador de poções avançado, etc.
- "per operation / per tick / per second" preservados como **por operação / por tick / por segundo**; intervalos de faixa mantidos com hífen (1 a 60 segundos).
- Numerais em palavra do fonte (一次、每个、每 tick) traduzidos como palavras; só os dígitos do fonte permanecem (1000, 0.5, 50%, 9, 2, +18, 65, 65536, 20, 1, 60).
