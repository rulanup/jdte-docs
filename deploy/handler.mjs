// Only this Worker handles the documentation hostname. No zone-wide rules.
export function makeHandler({host, redirects, versions, locales}) {
  const origin = 'https://' + host;
  return {
    async fetch(request, env) {
      const url = new URL(request.url);
      if (url.hostname !== host) return new Response('Not found', {status:404});
      let path = url.pathname;
      if (path === '/jdte-docs' || path.startsWith('/jdte-docs/')) {
        path = path.slice('/jdte-docs'.length) || '/';
      }
      const first=path.split('/')[1];
      const prefix=locales.includes(first)?'/'+first:'';
      const relative=path.slice(prefix.length)||'/';
      if (relative==='/index.html'||relative==='/') path=prefix+'/';
      const old = redirects[relative] || redirects[relative+'.html'];
      if (old || path !== url.pathname || url.protocol !== 'https:') {
        const dest = new URL(origin);
        const [next, anchor] = (old ? prefix+old : path).split('#');
        dest.pathname = next;
        dest.search = url.search;
        if (anchor) dest.hash = anchor;
        return new Response(null, {status:308,headers:{
          Location:dest.href, 'Cache-Control':'public, max-age=300'
        }});
      }
      if (!['GET','HEAD'].includes(request.method)) {
        return new Response(null,{status:405,headers:{Allow:'GET, HEAD','Cache-Control':'no-store'}});
      }

      // Explicit .html paths stay stable. Also accept extensionless article URLs.
      if (relative === '/') url.pathname = prefix+'/index.html';
      else if (/^\/[a-z0-9-]+(?:\/[a-z0-9-]+)?\/?$/.test(relative)) {
        url.pathname = path.replace(/\/$/,'')+'.html';
      }
      const response = await env.ASSETS.fetch(new Request(url, request));
      const headers = new Headers(response.headers);
      const versioned = versions[path] && url.searchParams.get('v') === versions[path];
      const missing = response.status === 404 || url.pathname === prefix+'/404.html';
      const status = missing ? 404 : response.status;
      headers.set('Cache-Control', status >= 400 ? 'no-store' :
        versioned ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate');
      headers.set('X-Content-Type-Options','nosniff');
      headers.set('Referrer-Policy','strict-origin-when-cross-origin');
      headers.set('Strict-Transport-Security','max-age=86400');
      if (missing) headers.set('X-Robots-Tag','noindex');
      return new Response(request.method === 'HEAD' ? null : response.body, {status,headers});
    }
  };
}
