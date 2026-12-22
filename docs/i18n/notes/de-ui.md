# de ui — human-review notes

Unit `ui`; output `.i18n/out/de/ui.json`. Self-check `node tools/i18n/checks.mjs de ui` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Counted fragments were chosen to stay grammatical after any number: `档` → **Level** (1 Level, 4 Level), `项` / `{n} 项` → **Treffer** (invariant singular/plural), `步` → **Schritte**, `个物品` → **Items**, `种流体` → **Flüssigkeiten**, `个相关条目` → **zugehörige Einträge**. Confirm the tone is acceptable for the site UI.
- `查看` → **"Anleitung für "** and `使用说明` → **" ansehen"** intentionally have edge spaces to fit the generator's fixed order `查看 + title + 使用说明` → “↑ Anleitung für [Titel] ansehen”. These are the only two values with leading/trailing whitespace; no raw HTML was added.
- Standalone `凝胶工程` is rendered **Gel-Ingenieurwesen**, aligned with the existing **Gel-Ingenieurhandbuch** and **Gel-Ingenieurruinen**. Confirm this coined term.
- `装饰玩偶` is rendered **Dekorative Fumos** as a short label/fallback summary. If it is displayed as a full item summary instead of a label, a full sentence may be preferable.
- `中文文档` is localized as **Dokumentation** in the German page title/meta; the long meta description is a full German sentence. `1.000 mB` uses German thousands punctuation and passed the number check.
