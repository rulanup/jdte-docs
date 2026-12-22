// Prompt templates for translation work units. Kept in-repo so interrupted runs are reproducible.
export const PROFILES = {
  ja: { name: 'Japanese (日本語)', style: 'Natural modern Japanese used by the Minecraft Japan community. Prose: concise です・ます調 documentation style; headings and item names: noun phrases. Use Japanese punctuation 、。「」・ and correct katakana long-vowel marks. Never use Simplified-Chinese-only glyphs. Prefer established Japanese gaming terms: アップグレード, エンティティ, ブロック, アイテム, 液体/流体 (follow the glossary), エネルギー, スロット, ティック, レシピ. Use official JDT Japanese names from the glossary (時流の杖 not タイムワンド, クリック機 not クリッカー, 発展型 for official Advanced/T2 machines). Avoid excessive の chains; keep headings short enough for narrow UI (roughly <= 18 Japanese characters where possible).' },
  'zh-TW': { name: 'Traditional Chinese (Taiwan) (繁體中文)', style: 'Natural Taiwan Traditional Chinese as used by Taiwanese Minecraft players: 模組、伺服器、設定、預設、檔案、資訊、介面、支援、啟用、連結、搜尋、載入、執行、儲存、快取、網路、程式碼、品質、建立、取得、離開. Use Traditional glyphs and Taiwan vocabulary, never Mainland terms or simplified characters. Full-width punctuation ，。、；：「」. Item names are noun phrases; prose concise and polite but not stiff.' },
  ko: { name: 'Korean (한국어)', style: 'Natural modern Korean as used by the Korean Minecraft community. Prose in concise 합니다체 documentation style; headings and item names as noun phrases. Correct Hangul spacing (띄어쓰기). Use established Korean gaming terms: 업그레이드, 엔티티, 블록, 아이템, 유체, 에너지, 슬롯, 틱, 쿨다운, 레시피. Keep Latin acronyms FE, mB, TPS, AE, ME, JEI, JDT. No Han characters (Hangul or Latin only).' },
  'pt-BR': { name: 'Brazilian Portuguese (Português do Brasil)', style: 'Natural Brazilian Portuguese as used by the Brazilian Minecraft community. Concise documentation prose, impersonal or você consistently; headings and item names as noun phrases with normal Portuguese capitalization. Use official Brazilian Minecraft terms: Redstone, Diamante, Lingote de Ferro, Pepita de Ouro, Lápis-lazúli, Esmeralda, Pérola do Fim, Vara de Blaze, Mesa de Trabalho, Fornalha, Alto-forno, Bigorna, Funil, Observador, Picareta de Diamante. Keep FE, mB, FE/t, TPS. No Han characters.' },
  ru: { name: 'Russian (Русский)', style: 'Natural modern Russian as used by the Russian Minecraft community. Concise documentation prose: infinitive instructions or impersonal constructions, consistent style; headings and item names as nominative noun phrases. Use official Russian Minecraft terms (Редстоун, Алмаз, Железный слиток, Золотой слиток, Лазурит, Изумруд, Жемчуг Края, Огненный стержень, Верстак, Печь, Доменная печь, Наковальня, Воронка, Наблюдатель, Алмазная кирка). Correct grammar and case endings in prose while using the glossary form for item names. Keep FE, mB, FE/t, TPS, мс where natural. No Han characters.' },
  de: { name: 'German (Deutsch)', style: 'Natural modern German as used by the German Minecraft community. Concise documentation prose, neutral or informal du-form consistently; headings and item names as noun phrases with correct noun capitalization. Use official German Minecraft terms (Redstone, Redstone-Staub, Diamant, Eisenbarren, Goldbarren, Lapislazuli, Smaragd, Enderperle, Lohenrute, Werkbank, Ofen, Schmelzofen, Amboss, Trichter, Spender, Werfer, Kolben, Klebkolben, Beobachter, Kompass, Uhr). Prefer natural compounds or hyphenated forms over unreadable giant concatenations; keep headings reasonably short for narrow UI. Keep FE, mB, FE/t, TPS. No Han characters.' },
  es: { name: 'Spanish (Español, Spain es-ES reference)', style: 'Natural Spanish as used by the Spanish-speaking Minecraft community, following official Minecraft es_ES and AE2 es_ES terminology (Redstone, Polvo de redstone, Diamante, Lingote de hierro, Lingote de oro, Lapislázuli, Esmeralda, Perla de Ender, Varilla de blaze, Mesa de trabajo, Horno, Alto horno, Yunque, Embudo, Dispensador, Soltador, Pistón, Pistón pegajoso, Observador, Brújula, Reloj). Clear neutral peninsular Spanish widely understood in Latin America; concise documentation prose with tú/impersonal consistently; item names as noun phrases. Keep FE, mB, FE/t, TPS. No Han characters.' },
  fr: { name: 'French (Français, fr-FR reference)', style: 'Natural French as used by the French-speaking Minecraft community, following official Minecraft fr_FR and AE2 fr_FR terminology (Redstone, Poudre de redstone, Diamant, Lingot de fer, Lingot d’or, Lapis-lazuli, Émeraude, Perle de l’End, Bâton de blaze, Table de fabrication, Four, Haut-fourneau, Enclume, Entonnoir, Distributeur, Dropper, Piston, Piston collant, Observateur, Boussole, Horloge). Concise documentation prose with vous or infinitive consistently; item names as noun phrases with correct French capitalization. Keep FE, mB, FE/t, TPS. No Han characters.' }
};
export const CANONICAL = ['life_fluid_source','engineering_journal','greenhouse','player_clone_module','goo_controller','goo_terminal','time_fluid_catalyst','life_fluid_bucket','large_greenhouse','bio_factory','ultimate_time_wand','rockmarrow_goo','dusktide_goo','creative_energy_cell','loot_fabricator','advanced_bio_crusher','advanced_bio_extractor','life_synthesis_vat','crafting_pattern','capacity_upgrade','overclock_upgrade','fluid_upgrade','eclipsealloy_wrench','time_multitool','ultimate_portal_gun','factory_packer','advanced_energy_transmitter','advanced_infusion_machine','advanced_fluid_mixer','clone_chamber','memory_chip','mineral_extractor','mineral_mother_rock','rockvein_iron_ingot','ashbloom_gold_ingot','starprism_ingot','tide_etched_alloy_ingot'];
export function buildPrompt(locale, unit, kind) {
  const p = PROFILES[locale];
  if (!p) throw new Error('unknown locale ' + locale);
  const head = [
    'You are a senior game localization translator for Minecraft mod documentation. Work only inside the repository D:\\mc-mod\\JDTEDOCS using relative paths.',
    '',
    'TARGET LANGUAGE: ' + p.name + ' (locale code ' + locale + ').',
    'STYLE: ' + p.style,
    '',
    'READ (UTF-8 JSON):',
    '- .i18n/units/zh/' + unit + '.json — SOURCE, Simplified Chinese, the semantic baseline.',
    '- .i18n/units/en/' + unit + '.json — existing English reference, AUXILIARY only; it is idiomatic and sometimes abridged, so never copy it wholesale and never drop facts present in the Chinese source.',
    '- .i18n/glossary/' + locale + '.md — authoritative target-language names for all 238 items/blocks/fluids and 118 materials. Whenever the Chinese source mentions one of these names, use the target name from this table exactly and consistently.',
    '- .i18n/official/' + locale + '.json — official JDT/AE2 names for external materials (where non-null).',
    '- .i18n/notes/' + locale + '-terms.md — terminology decisions and uncertainties (if present).',
    ''
  ];
  let specific, check;
  if (kind === 'pages') {
    specific = [
      'TASK: Translate page unit ' + unit + ' into ' + p.name + '.',
      'OUTPUT: .i18n/out/' + locale + '/' + unit + '.json — one JSON object with EXACTLY the same page slugs as the source.',
      '',
      'STRUCTURE: each slug maps to a page object. Detail pages have title, intro (often empty), summary, sections. Intro/category pages have only sections or intro+sections. Every sections key is a fixed anchor ID (Chinese) and MUST be kept byte-for-byte; its value is [heading title, markdown body]. Translate title, non-empty intro, summary, headings and bodies. Keep empty intro exactly "". Do not add/remove pages or sections.',
      '',
      'MARKDOWN: keep every link URL byte-for-byte including /site/path.html#anchor; translate only visible link text. Keep tables (same rows/columns/separator), lists (same item count), bold/italic markers, ::: tip/warning/danger blocks and closing ::: (the optional title after the keyword may be translated). Keep {{example0}} ... placeholders exactly, same order and position. Do not add raw HTML, links, headings or lists.',
      'Inline code spans: keep identifiers, registered IDs, config keys, commands, file paths and real code byte-for-byte. EXCEPTION: four inline code spans are human-readable formulas containing Chinese words (in machines/bio-crusher and machines/potion-brewer): 经验流体 = 最终经验点数 × experienceFluidPerPoint ; JDT时间手杖流体消耗 × 2 ÷ 3 ; 费用 = 完整400tick费用 × 节省tick ÷ 400 ; 256 × JDT时间手杖流体消耗 ÷ 384. Translate the words inside these four spans naturally, keep the backticks, operators × ÷ =, variable name experienceFluidPerPoint and every number unchanged. All other inline code spans are technical and must stay exact.',
      'EMPHASIS RENDERING: **...** must actually render as bold. CommonMark flanking rules mean that in CJK text a closing ** preceded by punctuation (such as % or 。) and immediately followed by a letter/kana/Hangul can stay literal. Put a space or suitable punctuation outside the markers (for example 別に **1%** の確率) or restructure so each ** pair opens and closes correctly. Never leave literal ** visible in the rendered page.',
      ''
    ].join('\n');
    check = 'node tools/i18n/checks.mjs ' + locale + ' ' + unit;
  } else if (kind === 'config') {
    specific = [
      'TASK: Translate configuration reference unit ' + unit + ' into ' + p.name + '.',
      'OUTPUT: .i18n/out/' + locale + '/' + unit + '.json — same section IDs as the source.',
      '',
      'STRUCTURE: section ID -> { title, options: { optionKey: { name, desc?, tooltip? } } }. Keep every key and every field exactly as in the source; include desc/tooltip only where source has them. Translate section titles, option names, descriptions and tooltips.',
      'Some source desc values are English in-source code comments where the mod has no Chinese text; translate those faithfully. Tooltips are long notes: keep every warning, scope (server/world vs client), default and range. Option names are short UI labels.',
      'Keep config keys, camelCase identifiers, paths such as world/serverconfig/jdte/... and literal values true/false, numbers, FE/mB/TPS unchanged. Preserve placeholders such as {0} or %s exactly.',
      ''
    ].join('\n');
    check = 'node tools/i18n/checks.mjs ' + locale + ' ' + unit;
  } else if (kind === 'ui') {
    specific = [
      'TASK: Translate the interface string table ui into ' + p.name + '.',
      'OUTPUT: .i18n/out/' + locale + '/ui.json — flat object with EXACTLY the same keys as .i18n/units/zh/ui.json.',
      '',
      'HOW IT WORKS: keys are Simplified Chinese template strings hard-coded in the static-site generator; they are identifiers and MUST NOT change. Values are inserted into rendered HTML with HTML escaping. English values in .i18n/units/en/ui.json show how each fragment combines. Read tools/lib/pages.mjs, layout.mjs, components.mjs, site.mjs and js/site.js to see contexts.',
      'Some values are fragments placed directly after a number: 个物品 -> items, 种流体 -> fluids, 项 -> entries, 档 -> tiers, 步 -> steps, 个相关条目 -> related entries, {n} 项 -> {n} entries. Choose wording that stays grammatical after the number the template places before it. Keep {n} exactly where present. Do not add digits or other placeholders. No raw HTML. No leading/trailing spaces unless the English reference clearly needs them. Translate every value; do not leave Simplified Chinese.',
      ''
    ].join('\n');
    check = 'node tools/i18n/checks.mjs ' + locale + ' ui';
  } else if (kind === 'meta') {
    specific = [
      'TASK: Translate release notes and per-entry summary overrides into ' + p.name + '.',
      'READ: .i18n/units/zh/releases.json, .i18n/units/zh/summaries.json and their .i18n/units/en/ counterparts, plus the glossary and notes.',
      'OUTPUT 1: .i18n/out/' + locale + '/releases.json — flat version -> summary, EXACTLY the same 31 version keys. Translate completely, preserving every feature, fix, number and item name.',
      'OUTPUT 2: .i18n/out/' + locale + '/summaries.json — flat entry ID -> short summary, EXACTLY the same 22 keys. Keep each concise and faithful, with numbers/multipliers/limits intact (16×, 32×, 64 cards, 20 slots, 1,024×, eight slots, four recordings). Use glossary item names.',
      'Only write these two files; valid UTF-8 JSON, 2-space indent, trailing newline.',
      ''
    ].join('\n');
    check = 'node tools/i18n/checks.mjs ' + locale + ' releases summaries';
  } else throw new Error('unknown kind ' + kind);
  const rules = [
    '',
    'GENERAL RULES:',
    '- Simplified Chinese is the source of truth. Translate completely and faithfully: no summarizing, omitting, merging or inventing sentences, tips, warnings or steps.',
    '- Preserve every condition and qualifier: at most/only/at least/default/per operation/per tick/per second, limits, slot counts, probabilities, multipliers, durations, ranges, side effects and special mechanics. Never swap FE per operation with FE per tick, or seconds with game ticks.',
    '- Numbers: every Arabic numeral, decimal, percentage, multiplier and range must appear with the same value, even if the English reference rounds or omits it. Do not turn digit numbers into words. Where the Chinese source uses a word-numeral (一/两/三/四/五/六/八 etc.), render it as a word, not a new digit. Chinese 万/亿 unit expressions must be converted to a full numeric value with digits (for example 2000 万 FE becomes 20,000,000 FE); do not keep an awkward mix of the mantissa and a spelled-out multiplier.',
    '- Units/acronyms: keep FE, FE/t, FE/tick, mB, B, TPS, ms where source uses them; translate time words naturally while keeping values. Never translate registered IDs (jdte:..., minecraft:..., justdirethings:...), camelCase config keys, commands starting with /, file paths, URLs, anchor fragments or actual code.',
    '- Terminology: use glossary target names exactly for items, blocks and fluids, including inside prose. Use official Minecraft/JDT terms consistently.',
    '- Output valid UTF-8 JSON, 2-space indentation, trailing newline. No comments or trailing commas. Write ONLY your assigned output file(s); do not modify the checker, tests, source packs or other translators files. Do not run git/build/deploy or npm scripts except the self-check.',
    '',
    'SELF-CHECK (required): run ' + check + ' in the repository root. It must report PASS for your unit(s) with 0 errors. Warnings numbers-extra mean you introduced digits absent from the source: rewrite as words and rerun. Fix every error yourself and rerun until clean. Do not edit the checker or any test.',
    'FINAL REPLY: short — unit name, output file(s), self-check result, and review items needing human confirmation. If you have review items, also write them to .i18n/notes/' + locale + '-' + unit + '.md (optional; only when needed).'
  ].join('\n');
  return head.join('\n') + specific + rules;
}
export function promptFor(locale, unit, kind) { return buildPrompt(locale, unit, kind); }