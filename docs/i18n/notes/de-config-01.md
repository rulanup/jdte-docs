# de config-01 — human-review notes

Unit `config-01`; output `.i18n/out/de/config-01.json`. Self-check `node tools/i18n/checks.mjs de config-01` → PASS (0 errors, 0 warnings), also in the final combined check.

## Review items (non-blocking)
- `common/advancedPotionBrewer`: 烈焰粉 is rendered **Lohenrutenstaub**, aligned with existing German pages and terminology notes; confirm against the intended game language data (the shorter form Lohenstaub is not used).
- `common/aeOutput`: the Chinese title/description say literally “AE 返回升级”; it is rendered with the glossary/existing-page name **AE-Ausgabe-Upgrade** (with “Rückgabeintervall” for the interval). Confirm the desired in-game label.
- Non-glossary prose choices: **Beutegegenstand/Beuteherstellung** for loot fabrication, **Glücks-Ertragszuschlag** for the fortune yield bonus, **Vermehrungs-Abklingzeit** for breeding cooldown, **Haltezustand** in the multitool tooltip.
- Numbers use German decimal commas and spaced percent signs (0,2 = 20 %, 1,0, 1/2/5); all source values, FE/mB/TPS, keys and placeholders are preserved.
