import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { createServer } from 'vite';

const dist = resolve('dist');
const template = await readFile(join(dist, 'index.html'), 'utf8');
const sitemap = await readFile(join(dist, 'sitemap.xml'), 'utf8');
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]));
if (!urls.length) throw new Error('Sitemap contains no public pages');

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function pageHtml(url, head, body) {
  if (head?.canonical !== url.href || !head.title || !head.description || !/<h1\b/.test(body)) {
    throw new Error('Incomplete page or mismatched canonical for ' + url.href);
  }
  const tags = {
    title: head.title, description: head.description, keywords: head.keywords, robots: head.robots,
    'og:title': head.title, 'og:description': head.description, 'og:type': head.ogType,
    'og:url': head.canonical, 'og:image': head.ogImage, 'og:image:alt': head.title,
    'twitter:title': head.title, 'twitter:description': head.description,
    'twitter:url': head.canonical, 'twitter:image': head.ogImage, 'twitter:image:alt': head.title
  };
  return template
    .replace(/<title>.*?<\/title>/s, () => '<title>' + escapeHtml(head.title) + '</title>')
    .replace(/(<meta (?:property|name)="([^"]+)" content=")[^"]*(")/g,
      (tag, prefix, key, suffix) => tags[key] ? prefix + escapeHtml(tags[key]) + suffix : tag)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, (_, before, after) => before + escapeHtml(head.canonical) + after)
    .replace('<div id="root"></div>', () => '<div id="root" data-page="' + escapeHtml(url.pathname) + '">' + body + '</div>');
}

const server = await createServer({
  configFile: false,
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
  ssr: { noExternal: ['react-router-dom', 'react-router'], resolve: { conditions: ['module', 'import'] } },
  resolve: { alias: { '@': resolve('src') } },
  esbuild: { jsx: 'automatic' },
  server: { middlewareMode: true, hmr: false, watch: null }
});
try {
  const { renderPage } = await server.ssrLoadModule('/scripts/render-page.tsx');
  const { blogPosts } = await server.ssrLoadModule('/src/data/guides.ts');
  const items = blogPosts.map(post => {
    const url = 'https://kn0x.fit/blog/' + post.slug + '/';
    if (!urls.some(entry => entry.href === url)) throw new Error('Article missing from sitemap: ' + url);
    return `<item>
      <title>${escapeHtml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <description>${escapeHtml(post.excerpt)}</description>
      <pubDate>${new Date(post.date).toUTCString()}</pubDate>
    </item>`;
  });
  await writeFile(join(dist, 'feed.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>KN0X-FIT fitness guides</title>
    <link>https://kn0x.fit/blog/</link>
    <atom:link href="https://kn0x.fit/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Practical strength training, nutrition and fitness guides.</description>
    <language>en</language>
    ${items.join('\n    ')}
  </channel>
</rss>\n`);
  for (const url of urls) {
    const { head, body } = renderPage(url.pathname);
    const html = pageHtml(url, head, body);
    if (!html.includes('data-page="' + url.pathname + '"')) throw new Error('Missing app root');
    const dir = join(dist, url.pathname);
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'index.html'), html);
  }
  console.log('Prerendered ' + urls.length + ' public pages');
} finally {
  await server.close();
}
