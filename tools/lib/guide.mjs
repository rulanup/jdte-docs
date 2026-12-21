// GuideME 使用自定义图标和配方标签。网页由快照渲染这些组件，只保留正文。
export function convertGuide(text, {include = [], exclude = []} = {}) {
  const lines = text.replace(/^\uFEFF/, '').replaceAll('\r\n', '\n')
    .replace(/^---\n[\s\S]*?\n---\n/, '').replace(/<ItemGrid>[\s\S]*?<\/ItemGrid>/g, '')
    .replace(/<(?:ItemImage|ItemIcon|BlockImage|RecipeFor|SubPages)\b[^>]*\/>/g,'')
    .replaceAll('(extended-upgrade.md)','(/extended/extended-upgrade.html)')
    .replaceAll('(crafting-patterns.md)','(/items/crafting-pattern.html)')
    .replaceAll('认认','默认').replaceAll('减频升级','降频升级').replaceAll('无限能源源','无限能源')
    .split('\n');
  const out = [], matched = new Set();
  let base = 0, skip = 0, code = false;
  for (const line of lines) {
    if (line.startsWith('~~~') || line.startsWith('\x60\x60\x60')) code = !code;
    const m = !code && /^(#+)\s+(.+?)\s*$/.exec(line);
    if (m) {
      const level = m[1].length, key = level + ':' + m[2];
      if (level <= base) base = 0;
      if (level <= skip) skip = 0;
      if (level === 1) continue;
      if (key === '2:合成' || exclude.includes(key)) skip = level;
      if (include.includes(key)) {
        matched.add(key);
        base = level;
        if (include.length === 1) continue;
      }
    }
    if (!skip && (!include.length || base)) out.push(line.trimEnd());
  }
  for (const key of include) if (!matched.has(key)) throw Error('找不到指南章节 ' + key);
  // 从后往前删除只有配方或插图的标题，保留有正文的子节。
  let next = 0;
  for (let i=out.length-1; i>=0; i--) {
    if (!out[i].trim()) continue;
    const level = out[i].match(/^#+(?=\s)/)?.[0].length || 0;
    if (level && next <= level) out[i] = '';
    else next = level || 99;
  }
  return out.join('\n').replace(/\n{3,}/g,'\n\n').trim();
}
