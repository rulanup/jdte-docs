# es meta — notes

- Outputs: `.i18n/out/es/releases.json` (31 version keys) and `.i18n/out/es/summaries.json` (22 entry keys).
- Self-check: `node tools/i18n/checks.mjs es releases summaries` → PASS releases, PASS summaries, 0 errors, 0 warnings.
- **Missing declared inputs:** `.i18n/units/zh/meta.json` and `.i18n/units/en/meta.json` do not exist in the repository, and `.i18n/units.json` defines no `meta` unit. The `meta` assignment is materialised as the separate `releases` and `summaries` units; both were translated from their Chinese sources with the English files used only as auxiliary references.
- The Chinese release notes are substantially fuller than the English auxiliary, so every feature, fix and number in the Chinese entries was preserved rather than following the abridged English wording (for example: three dimensions, twelve template slots, three redrawn structures, 14 item textures and three decorative dolls).
- Multipliers in the summary overrides are written with `×` and all numeric values from the Chinese source are retained (`16×`, `32×`, `64×`, `128×`, `8` slots, `1024×`, `20` slots, `64` cards, `36` slots and `4` ingots).
