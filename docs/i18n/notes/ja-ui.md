# Japanese (ja) UI notes — .i18n/out/ja/ui.json

Scope: interface string table `ui` (188 keys). Source of truth: `.i18n/units/zh/ui.json`; English reference used only as auxiliary. Self-check: `node tools/i18n/checks.mjs ja ui` → `PASS ui` (0 errors, 0 warnings).

## Terminology decisions

- **传送流体 → ポータル流体**. Not listed in `.i18n/glossary/ja.md`; chosen from the JDT term ポータルガン and matching the concurrent ja `config-*` / `pages-*` outputs.
- **时间流体 → 時流の液体**. Official JDT stem recorded in `.i18n/notes/ja-terms.md` (cf. 時流の杖, 時流の液体触媒); matches the concurrent ja outputs.
- **Stat labels** were aligned with the concurrent ja pages: 高级 → 発展型, 扩展 → 拡張型, 初级 → 基本型; 生存等级 → サバイバル用; 产物槽 → 産物スロット; 矿物清单 → 鉱物調査記録; 清单槽 → 調査記録スロット.
- **普通单次 → 通常の落雷一回あたり** (context: 帯電避雷針, cf. the page table 落雷一回あたり). The kanji 一 is a word numeral, not an Arabic digit.
- **神秘农业 → Mystical Agriculture** (mod name kept in Latin script; no Japanese name is given in the glossary).

## Fragment wording for fixed template order

- `↑ 查看${title}使用说明` is rendered as `↑ 参照：${title}の使い方` via 查看 → `参照：` and 使用说明 → `の使い方`. Both fragments only occur in this link.
- Counter fragments after numbers: 个物品 → `個のアイテム`, 种流体 → `種類の流体`, 个相关条目 → `件の関連項目`, 项 → `件`, 档 → `段階`, 步 → `ステップ` (e.g. `238 個のアイテム · 20 種類の流体`, `4 段階`, `6 ステップ`).

## For human review

- **装饰玩偶**: translated literally from zh as `装飾用のぬいぐるみ`. The EN reference expands this fallback summary into a whole instruction about enabling `showFumoDolls`; that instruction is absent from the zh baseline, so it was not added. Confirm whether ja should stay literal or mirror the EN expansion.
- **中文文档 / 输入中文名称**: localized as `ドキュメント` and `名前、登録ID、設定キーを入力` (EN also drops “Chinese”); confirm that describing the ja site simply as ドキュメント is preferred over 日本語ドキュメント or a literal 中国語ドキュメント.
