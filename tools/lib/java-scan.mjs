/**
 * Java 源码纯文本扫描器：源码字符串进、结构化对象出。
 * 不读文件、不写文件、不依赖其它模块；字符串、字符与注释里的内容一律不当作代码。
 */

const DEFINE_RE = /\.(defineInRange|defineListAllowEmpty|defineEnum|define)\s*\(/g;
const COMMENT_RE = /\.comment\s*\(/g;
const TRANSLATION_RE = /\.translation\s*\(/g;
const CONST_RE = /\bstatic\s+final\s+(?:int|long|short|byte|double|float|boolean)\s+([A-Za-z_$][\w$]*)\s*=\s*([^;]+);/g;
const ASSIGN_RE = /([A-Za-z_$][\w$]*)\s*=(?!=)/y;
const NUMBER_RE = /^([+-]?)([\d_]*\.?[\d_]*)(?:[eE][+-]?\d+)?([lLfFdD])?$/;
const IDENT_RE = /^[A-Za-z_$][\w$]*$/;
const MAX_VALUES = { 'Integer.MAX_VALUE': 2147483647, 'Long.MAX_VALUE': '9223372036854775807' };
const ESCAPES = { n: '\n', t: '\t', r: '\r', b: '\b', f: '\f' };
const OPEN = '([{';
const CLOSE = ')]}';

/** src[i] 是字符串、字符或注释的起点时，返回该记号结束后的偏移；否则返回 -1。 */
function skipToken(src, i) {
  const ch = src[i];
  if (ch === '"' || ch === "'") {
    let j = i + 1;
    while (j < src.length && src[j] !== ch && src[j] !== '\n') j += src[j] === '\\' ? 2 : 1;
    return src[j] === ch ? j + 1 : j;
  }
  if (ch === '/' && src[i + 1] === '/') {
    const nl = src.indexOf('\n', i);
    return nl === -1 ? src.length : nl;
  }
  if (ch === '/' && src[i + 1] === '*') {
    const close = src.indexOf('*/', i + 2);
    return close === -1 ? src.length : close + 2;
  }
  return -1;
}

/** 与 src 等长的标记数组：1 = 代码，0 = 字符串、字符或注释内部。 */
function codeMask(src) {
  const mask = new Uint8Array(src.length).fill(1);
  for (let i = 0; i < src.length; i++) {
    const end = skipToken(src, i);
    if (end < 0) continue;
    mask.fill(0, i, end);
    i = end - 1;
  }
  return mask;
}

/** 从 openParenIndex 处的 "(" 起做深度计数，返回配对 ")" 的偏移；不是 "(" 或未闭合时返回 -1。 */
function matchingParen(src, openParenIndex) {
  if (src[openParenIndex] !== '(') return -1;
  let depth = 0;
  for (let i = openParenIndex; i < src.length; i++) {
    const end = skipToken(src, i);
    if (end >= 0) {
      i = end - 1;
    } else if (OPEN.includes(src[i])) {
      depth++;
    } else if (CLOSE.includes(src[i]) && --depth === 0) {
      return i;
    }
  }
  return -1;
}

/** 解码单个字符串字面量（含转义）。 */
function decodeString(token) {
  return token.slice(1, -1).replace(/\\(u[0-9a-fA-F]{4}|.)/gs, (_, esc) =>
    esc[0] === 'u' ? String.fromCharCode(parseInt(esc.slice(1), 16)) : ESCAPES[esc] ?? esc);
}

/** text 恰好是一个字符串字面量时返回其内容，否则返回 null。 */
function stringLiteral(text) {
  const end = skipToken(text, 0);
  return text[0] === '"' && end === text.length && text[end - 1] === '"' ? decodeString(text) : null;
}

/** 把 "a" + "b" 形式的相邻字符串字面量拼成一段；含其它表达式或为空时返回 null。 */
function literalText(raw) {
  const text = raw.trim();
  if (text === '') return null;
  let out = '';
  let i = 0;
  for (;;) {
    const end = skipToken(text, i);
    if (text[i] !== '"' || end < 0 || text[end - 1] !== '"') return null;
    out += decodeString(text.slice(i, end));
    i = end;
    while (i < text.length && /\s/.test(text[i])) i++;
    if (i === text.length) return out;
    if (text[i] !== '+') return null;
    i++;
    while (i < text.length && /\s/.test(text[i])) i++;
    if (i === text.length) return null;
  }
}

/** text 恰好是一次 List.of(...) 调用。 */
function isListOf(text) {
  const open = text.indexOf('(');
  return text.slice(0, open).trim() === 'List.of' && matchingParen(text, open) === text.length - 1;
}

/** .comment(...) 的文本：参数全是字符串字面量时按顺序用单个空格拼成一段，否则返回整段参数原文。 */
function commentText(raw) {
  const parts = splitArgs(raw).map(literalText);
  return parts.every(part => part !== null) ? parts.join(' ') : raw;
}

/** src[start, end) 内代码部分最后一个 "标识符 =" 的标识符；没有则返回 null。 */
function lastAssignment(src, mask, start, end) {
  let field = null;
  for (let i = start; i < end; i++) {
    if (!mask[i]) continue;
    ASSIGN_RE.lastIndex = i;
    const m = ASSIGN_RE.exec(src);
    if (m) {
      field = m[1];
      i = m.index + m[0].length - 1;
    }
  }
  return field;
}

/** 语句 [start, end] 内每个位于代码中的匹配调用（re 须以 "(" 结尾），返回各自的原始参数文本。 */
function callArgsIn(src, mask, re, start, end) {
  const calls = [];
  re.lastIndex = start;
  for (let m = re.exec(src); m && m.index < end; m = re.exec(src)) {
    if (!mask[m.index]) continue;
    const open = m.index + m[0].length - 1;
    const close = matchingParen(src, open);
    if (close < 0) throw new Error(`语句内偏移 ${open} 处的调用没有配对的 ")"`);
    calls.push(src.slice(open + 1, close).trim());
  }
  return calls;
}

/** index 所在语句的边界：start 为前一个 ";"、"{" 或 "}" 之后，end 为终止 ";" 的偏移（含），text 为原文。 */
function boundsIn(src, mask, index) {
  let start = 0;
  for (let i = Math.min(index, src.length) - 1; i >= 0; i--) {
    if (mask[i] && (src[i] === ';' || src[i] === '{' || src[i] === '}')) {
      start = i + 1;
      break;
    }
  }
  let end = src.length - 1;
  for (let i = index; i < src.length; i++) {
    if (mask[i] && src[i] === ';') {
      end = i;
      break;
    }
  }
  return { start, end, text: src.slice(start, end + 1) };
}

/** 读取 openParenIndex 处 "(" 起的调用参数：args 为按顶层逗号切分后的原始参数文本，end 为配对 ")" 的偏移。 */
export function readCallArgs(src, openParenIndex) {
  const end = matchingParen(src, openParenIndex);
  if (end < 0) throw new Error(`readCallArgs：偏移 ${openParenIndex} 处不是 "(" 或没有配对的 ")"`);
  return { args: splitArgs(src.slice(openParenIndex + 1, end)), end };
}

/** 按顶层逗号切分参数文本；字符串与嵌套括号内的逗号不算，空白文本返回空数组。 */
export function splitArgs(argText) {
  const text = argText.trim();
  if (text === '') return [];
  const args = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const end = skipToken(text, i);
    if (end >= 0) {
      i = end - 1;
    } else if (OPEN.includes(text[i])) {
      depth++;
    } else if (CLOSE.includes(text[i])) {
      depth--;
    } else if (text[i] === ',' && depth === 0) {
      args.push(text.slice(start, i).trim());
      start = i + 1;
    }
  }
  args.push(text.slice(start).trim());
  return args;
}

/** index 所在语句的范围：start 为前一个 ";"、"{" 或 "}" 之后的偏移，end 为终止 ";" 的偏移（含），text 为这段原文。 */
export function statementBounds(src, index) {
  return boundsIn(src, codeMask(src), index);
}

/** 收集 static final 基本类型字段的字面量初始值；非字面量初始值的字段不收录。 */
export function collectConstants(src) {
  const mask = codeMask(src);
  const consts = {};
  for (const m of src.matchAll(CONST_RE)) {
    if (!mask[m.index]) continue;
    const { value, kind } = parseLiteral(m[2], consts);
    if (kind === 'integer' || kind === 'decimal' || kind === 'boolean') consts[m[1]] = value;
  }
  return consts;
}

/**
 * 解析 Java 字面量表达式。kind：integer / decimal / boolean / list（List.of(...)）/ const（consts 中的名字）/
 * max-value（Integer.MAX_VALUE 为数字，Long.MAX_VALUE 为字符串）/ unparsed（无法解析，value 为 null）。
 */
export function parseLiteral(raw, consts) {
  const text = raw.trim();
  if (text === 'true' || text === 'false') return { value: text === 'true', kind: 'boolean', raw: text };
  if (Object.hasOwn(MAX_VALUES, text)) return { value: MAX_VALUES[text], kind: 'max-value', raw: text };
  const num = NUMBER_RE.exec(text);
  const digits = num ? num[2].replace(/_/g, '') : '';
  // 前导 0 后跟数字的是八进制字面量（如 017），不按十进制读
  if (num && /\d/.test(digits) && !/^0\d/.test(digits)) {
    const isDecimal = num[2].includes('.') || /[eE]/.test(text) || (num[3] !== undefined && !/[lL]/.test(num[3]));
    const value = Number(text.replace(/[lLfFdD]$/, '').replace(/_/g, ''));
    return { value, kind: isDecimal ? 'decimal' : 'integer', raw: text };
  }
  if (isListOf(text)) {
    const { args } = readCallArgs(text, text.indexOf('('));
    const value = args.map(literalText);
    if (!value.includes(null)) return { value, kind: 'list', raw: text };
  }
  if (IDENT_RE.test(text) && Object.hasOwn(consts, text)) return { value: consts[text], kind: 'const', raw: text };
  return { value: null, kind: 'unparsed', raw: text };
}

/**
 * 找出源码里所有 define* 调用点，按出现顺序返回。
 * key / translation 只收字面量；translationRaw 是语句内第一个 .translation(...) 的原始参数文本
 * （没有 .translation 时为 null）；comments 为每个 .comment(...) 一条（参数全是字符串字面量时按顺序用单个空格
 * 拼成一段，否则为整段参数原文）。
 */
export function findDefines(src) {
  const mask = codeMask(src);
  const sites = [];
  for (const m of src.matchAll(DEFINE_RE)) {
    if (!mask[m.index]) continue;
    const index = m.index + 1;
    const { args } = readCallArgs(src, m.index + m[0].length - 1);
    const { start, end, text } = boundsIn(src, mask, index);
    const key = stringLiteral(args[0] ?? '');
    const [translationRaw = null] = callArgsIn(src, mask, TRANSLATION_RE, start, end);
    sites.push({
      kind: m[1],
      key,
      keyIsLiteral: key !== null,
      args,
      field: lastAssignment(src, mask, start, index),
      statement: text.replace(/\s+/g, ' ').trim(),
      translation: translationRaw === null ? null : literalText(translationRaw),
      translationRaw,
      comments: callArgsIn(src, mask, COMMENT_RE, start, end).map(commentText),
      index,
    });
  }
  return sites;
}
