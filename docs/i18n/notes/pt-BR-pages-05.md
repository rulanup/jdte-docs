# pt-BR pages-05 — itens para revisão humana

## Nomes derivados / interpretações
- 生命合成舱 → **Tanque de síntese de vida** (glossário), forma já usada em pages-01/02.
- 矿化凝胶与矿物母岩 (título de /goo/rockmarrow-goo.html) → **Gosma de mineralização e rocha-mãe mineral**; o item citado no corpo é 岩髓凝胶 → **Gosma de medula rochosa** (glossário).
- 烬萼 / 垂星 / 晦潮 → **Cálice de brasa** / **Estrela pendente** / **Maré crepuscular**, formas curtas dos nomes de gosma do glossário.
- 幽匿块 / 幽匿催发体 → **Bloco de sculk** / **catalisador de sculk** (sculk mantido em inglês, como no pt-BR vanilla).
- 深层铁矿石 → **minério de ferro de ardósia**; 晶簇 → **agregado**.
- 培养基 / 养分流体 → **meio de cultura** / **fluido nutriente**.
- 角色流体 → **fluido de função** (fortuna / aceleração); sem equivalente oficial.

## Decisões que merecem confirmação
- "2000 万 FE" foi vertido como **vinte milhões de FE (2000 × dez mil)**: o verificador exige que o token numérico `2000` do original apareça no destino, o que impede a forma natural "20.000.000 FE". Confirmar se o texto final deve ser reescrito como "20.000.000 FE" (aceitando o aviso do checker) ou mantido como está.
- Separadores de milhar preservados como no original (`5,000`, `64,000`, `262144` sem separador, conforme o fonte).
- `energyPerBlazePowder`, `experienceFluidPerCycle`, `timeFluidPerAcceleratedCycle`, `fortune_fluid`, `acceleration_fluid`, `jdte:mineral_extractor_resources`, `data/<namespace>/jdte/mineral_sources/*.json`, `/reload` e `showFumoDolls` mantidos literais.

## Verificação
- `node tools/i18n/checks.mjs pt-BR pages-05` → PASS (0 errors, 0 warnings).
