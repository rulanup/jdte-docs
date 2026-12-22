# pt-BR config-01 — itens para revisão humana

Saída: `.i18n/out/pt-BR/config-01.json` (11 seções, 96 opções). Autochecagem: `node tools/i18n/checks.mjs pt-BR config-01` → PASS (0 erros, 0 avisos).

## Itens para revisão humana
- **AE 返回升级 / 回流 (`common/aeOutput`)** — O fonte chama a melhoria de 「AE 返回升级」, mas o glossário traz `ae_output_upgrade` como **Melhoria de saída AE**. Foi mantida a redação do fonte: título **Configurações da Melhoria de retorno AE**, `returnInterval` **Intervalo de retorno (ticks)**. Confirmar se a referência de configuração deve usar o nome do glossário.
- **维生流体 / 维生能耗 (`server/clones`)** — Rótulos descritivos do fonte. Como o fluido de manutenção dos clones é o Life Fluid, foi usado o nome do glossário: **Consumo de fluido da vida para suporte (mB/segundo)** e **Consumo de energia para suporte (FE/segundo)**. Confirmar que essa é a leitura desejada em vez de um literal "fluido de manutenção".
- **时运流体 / 经验流体 (`common/mineralExtractor`)** — Nenhum dos dois fluidos está no glossário. Renderizados como **fluido de fortuna** (cf. Melhoria de fortuna) e **fluido de experiência**; `fluidCapacity` = **Capacidade de fluido de experiência/tempo**. Confirmar os nomes in-game.
- **资源蜜蜂 (`common/bioFactory.processFluidPerCycle`)** — Tratado como nome próprio do mod: **Productive Bees**, mantido em alfabeto latino, como já feito em pages-06.
- **Comentários em inglês do código-fonte** — `ultimateTimeWandBaseCostMultiplier.desc` ("base multiplier cost multiplier") foi interpretado como **Multiplicador aplicado ao multiplicador base de custo**; o par de energia usa "custo base de FE". Em `common/lifeBreeder`, "biological age / breeding-cooldown tick / biological time" virou **idade biológica / recarga de reprodução / tempo biológico**. Vale uma revisão nativa desses termos técnicos.

## Convenções aplicadas
- Time Fluid → **fluido de tempo**; Life Fluid → **Fluido da vida**; `time_wand` → **Varinha do Tempo** e `ultimate_time_wand` → **Varinha do tempo suprema** (glossário).
- "tick" permanece como empréstimo (**tick/ticks**), igual a pages-01 a 09; frações por tick/segundo ficam como `mB/segundo`, `FE/segundo`.
- Numerais em palavra do fonte (一次、每个、每张) foram traduzidos como palavras, sem criar algarismos; só aparecem os dígitos do fonte (0.2, 3, 1.0, 30, 250, 200, 300, 0, 20, 6000, 1x/2x/5x).
