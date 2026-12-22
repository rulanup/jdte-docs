# es-pages-09 — notas de revisión

- Unidad: `pages-09` (13 páginas). Salida: `.i18n/out/es/pages-09.json`.
- Autochequeo: `node tools/i18n/checks.mjs es pages-09` → PASS, 0 errores y 0 advertencias.
- Se aplicaron los nombres exactos del glosario `es.md`; los IDs, comandos, rutas, fórmulas, marcadores y placeholders se conservaron.

## Puntos para confirmación humana

- **Nombres propios de las ruinas**: `Conservatorio de la Cúpula Rota` para 破穹培养院 / Shattered Conservatory; `Fundición de Gel` para 熔胶铸炉 / Nether Gel Foundry; `Planetario de Fase` para 折相星仪 / End Phase Orrery. Son renderings propios; confirmar si el proyecto prefiere otros nombres de lugar.
- **Acelerador de crecimiento de cristales de AE2**: rendering descriptivo de 晶体催生器 / AE2 Crystal Growth Accelerator; no se suministró el nombre oficial de AE2 en español.
- **Términos de compatibilidad con mods**: `inyector de fusión` para 聚合注入器 / Draconic Evolution Fusion Injector; `discos de energía` para 能源磁盘; `Colmena avanzada`, `fluido de floración`, `fluido de cultivo` y `bloques de panal de miel` para Productive Bees; `luces de rana` para 蛙明灯 / Froglights. Confirmar con las traducciones de los mods si están disponibles.
- **Botón «Coincidir NBT»**: rendering funcional de 匹配 NBT / Match NBT en el transmisor de energía avanzado; alinear con la cadena real de la interfaz si procede.
