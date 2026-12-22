import { Marked } from 'marked';

export const esc = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');

export function local(base, href) {
  if (href.startsWith('#') || href.startsWith('https://')) return href;
  if (/^(?:[a-z]+:|\/\/)|(?:^|\/)\.\.(?:\/|$)/i.test(href)) throw Error('不支持的链接 ' + href);
  return href.startsWith(base) ? href : base + href.replace(/^\//,'');
}

export function markdown(source, base, anchors=[], downloads=null) {
  const ids = new Set(), toc = [];
  const parser = new Marked({
    extensions: [{
      name: 'advice', level: 'block',
      start(src) { return src.match(/\n:::/)?.index; },
      tokenizer(src) {
        const match = /^::: (tip|warning|danger)(?:[ \t]+([^\n]*))?\n([\s\S]*?)\n:::(?:\n|$)/.exec(src);
        if (match) return { type:'advice', raw:match[0], kind:match[1], title:match[2], tokens:this.lexer.blockTokens(match[3]) };
      },
      renderer(t) {
        const labels = {tip:'提示',warning:'注意',danger:'警告'};
        return '<aside class="advice '+t.kind+'"><strong>'+esc(t.title || labels[t.kind])+'</strong>'+this.parser.parse(t.tokens)+'</aside>';
      },
    }],
    renderer: {
      heading({tokens,depth}) {
        const text = this.parser.parseInline(tokens);
        const title = text.replace(/<[^>]+>/g,'');
        const slug = title.trim().replace(/\s+/g,'-').replace(/[^\p{L}\p{N}_-]+/gu,'') || 'section';
        let id = anchors[ids.size]||slug;
        for (let i=2; ids.has(id); i++) id = slug+'-'+i;
        ids.add(id);
        if (depth <= 3) toc.push({id,title,depth});
        const tag = 'h'+Math.max(2,depth);
        return '<'+tag+' id="'+id+'">'+text+'<a class="hash" aria-label="本节链接" href="#'+id+'">#</a></'+tag+'>\n';
      },
      link({href,tokens}) {
        if(downloads && href==='@curseforge')href=downloads.curseforge;
        if(downloads && href==='@github-releases')href=downloads.github;
        return '<a href="'+esc(local(base,href))+'">'+this.parser.parseInline(tokens)+'</a>';
      },
      html({text}) { return esc(text); },
    },
  });
  const html = parser.parse(source).replaceAll('<table>', '<div class="scroll"><table>').replaceAll('</table>','</table></div>');
  return {html,toc};
}
