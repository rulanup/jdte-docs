# de meta — human-review notes

Unit `meta`; outputs `.i18n/out/de/releases.json` (31 keys) and `.i18n/out/de/summaries.json` (22 keys). Self-check `node tools/i18n/checks.mjs de releases summaries` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- Release notes follow the Chinese source completely, including details absent or abridged in the English reference (e.g. the three bug fixes in 1.0.0.0, the features in 0.6.6.0, 14 redrawn item textures in 0.6.4.5, three hidden dolls in 0.6.4.1, and the specific mixer/greenhouse fixes).
- `memory_chip`: the summary includes **die vier Aufnahmen** (“the four recordings”) as required by the task instruction and supported by existing German pages-07 (four recording slots), although the Chinese summary itself does not state the count explicitly. Confirm whether to keep this detail.
- Names in release/summary prose follow existing names/pages: **Gel-Ingenieurhandbuch**, **Gel-Ingenieurruinen**, **Gedächtnischip**, **Arbeitsmodule**, **Kreativ-Energiezelle**, **Großer Taschengenerator**, **Großer Brennstoffkanister**, **Aschblütengoldbarren**, **Klon-Lebenserhaltungsstation**, **Gel-Netzwerk-Controller**, **Tragbares Gelterminal**. These are proposed renderings (JDTE has no official German localization).
- Digit policy: `12 Vorlagenslots` and `14 Item-Texturen` preserve the source digits; word numerals use German words (**drei Dimensionen**, **vier Gelstufen/Stufen**, **drei große Strukturen**, **beide Gewächshäuser**, **vier Aufnahmen**). Summary values keep 16/32, 64/128, 8/1024, 20/64, 36 and 4 as digits.
