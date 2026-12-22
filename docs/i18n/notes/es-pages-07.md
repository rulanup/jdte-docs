# es-pages-07 — notas de revisión

- Unidad: `pages-07` (12 páginas). Salida: `.i18n/out/es/pages-07.json`.
- Autochequeo: `node tools/i18n/checks.mjs es pages-07` → PASS, 0 errores y 0 advertencias.
- Se aplicaron los nombres exactos del glosario `es.md`; no se añadieron notas de revisión sobre términos ya inventariados allí (por ejemplo, `Criador de vida` o los nombres propios de geles y aleaciones).

## Puntos para confirmación humana

- **Matriz de invernaderos**: traducción propia de 温室矩阵 / Greenhouse Matrix, nombre que no está en el glosario. Confirmar el nombre público preferido para el mod independiente JDTE-Matrix.
- **Etiquetas de interfaz del módulo de clonación**: `Tomar control`, `Volver al cuerpo original`, `Grabar`, `Recuperar`, `Ejecutar módulos de trabajo` y `Bucle de chip de memoria` son renderings funcionales; conviene alinearlos con los textos reales de la interfaz del mod si existe una localización oficial.
- **Gran frasco de pociones** y **Gran invernadero**: se usaron las formas exactas del glosario, aunque el original chino use 大型 en ambos casos; no requieren cambio salvo que el proyecto revise el glosario.
