# es-pages-08 — notas de revisión

- Unidad: `pages-08` (13 páginas). Salida: `.i18n/out/es/pages-08.json`.
- Autochequeo: `node tools/i18n/checks.mjs es pages-08` → PASS, 0 errores y 0 advertencias.
- Se aplicaron los nombres exactos del glosario `es.md`; las fórmulas, IDs, marcadores y placeholders se conservaron.

## Puntos para confirmación humana

- **Acelerador de crecimiento de cristales de AE2**: rendering descriptivo de 晶体催生器 / AE2 Crystal Growth Accelerator. No se suministró el nombre oficial de AE2 en español; confirmarlo con el paquete de idioma que use el servidor.
- **Matriz de invernaderos**: traducción propia de 温室矩阵 / Greenhouse Matrix (también usada en pages-07).
- **Términos de bloques y cultivos sin nombre oficial en el glosario**: `luces de rana` para 蛙明灯 / Froglights; `fluido de cultivo` para 培养流体 / culture fluid; `Colmena avanzada`, `fluido de floración` y `bloques de panal de miel` en el contexto de Productive Bees. Son renderings propios y comprensibles, pero conviene cotejarlos con la localización del mod correspondiente.
- **Etiqueta de interfaz «Hecho»**: rendering de 完成 / Done en la antorcha de luz cálida; confirmar si la interfaz en español muestra otra cadena.
