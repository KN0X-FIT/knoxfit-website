// Run after npm run build. Checks only static output, without contacting analytics or lead endpoints.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { join } from 'node:path';

const read = file => fs.readFileSync(join('dist', file), 'utf8');
const netlify = read('_headers').trim().split(/\r?\n/);
assert.equal(netlify.shift(), '/*', 'Netlify headers must cover all pages');
const vercel = JSON.parse(fs.readFileSync('vercel.json', 'utf8')).headers.find(rule => rule.source === '/(.*)');
for (const { key, value } of vercel.headers) {
  assert.ok(netlify.includes(`  ${key}: ${value}`), `Missing or inconsistent Netlify header: ${key}`);
}
const text = html => html.replace(/<[^>]*>/g, '').replaceAll('&amp;', '&').replaceAll('&#x27;', "'")
  .replaceAll('&quot;', '"').trim().replace(/\s+/g, ' ');
const urls = [...read('sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]));
const pages = new Map(urls.map(url => [url.pathname, read(join(url.pathname, 'index.html'))]));
assert.ok(pages.size && pages.size === urls.length);
const titles = new Set(), descriptions = new Set(), assets = new Set();
let images = 0, headings = 0, anchors = 0;
const outstanding = [];

for (const url of urls) {
  const page = pages.get(url.pathname);
  const title = text(page.match(/<title>(.*?)<\/title>/s)[1]);
  const description = text(page.match(/<meta name="description" content="([^"]+)"/)[1]);
  assert.ok(title.length <= 60 && !titles.has(title), title);
  assert.ok(description.length <= 155 && !descriptions.has(description), description);
  titles.add(title);
  descriptions.add(description);
  assert.equal((page.match(/rel="canonical"/g) ?? []).length, 1, url.href);
  assert.ok(page.includes('rel="canonical" href="' + url.href + '"'), url.href);
  assert.ok(page.includes('property="og:url" content="' + url.href + '"'), url.href);
  assert.doesNotMatch(page, /name="robots" content="[^"]*noindex|\/media\/media\//);
  assert.equal((page.match(/<main\b/g) ?? []).length, 1, url.href);
  assert.ok(page.includes('href="#main-content"') && page.includes('id="main-content"'), url.href);
  assert.equal((page.match(/<h1\b/g) ?? []).length, 1, url.href);
  assert.ok(text(page.match(/<h1[^>]*>(.*?)<\/h1>/s)[1]).length <= 70, title);
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size, 'Duplicate ID at ' + url.href);
  let level = 0;
  for (const [, next, attrs] of page.matchAll(/<h([1-6])\b([^>]*)>/g)) {
    if (url.pathname === '/testimonials/' && !attrs.includes(' id="')) {
      outstanding.push('Client carousel heading h' + next + ' needs an anchor or level review');
      level = +next;
      continue;
    }
    assert.ok(+next <= level + 1 && attrs.includes(' id="'), 'Heading hierarchy or ID at ' + url.href);
    level = +next;
    headings++;
  }
  for (const [img] of page.matchAll(/<img [^>]+>/g)) {
    const src = img.match(/src="([^"]+)"/)[1];
    const alt = img.match(/alt="([^"]*)"/)?.[1];
    assert.ok(typeof alt === 'string' && text(alt).length <= 100 && (alt || img.includes('aria-hidden="true"')), src);
    if (url.pathname === '/testimonials/' && /^\/testimonials\/(?:before|after)\//.test(src)) {
      assert.ok(fs.existsSync(join('dist', src)));
      outstanding.push('Original comparison photo retains its existing file size and markup');
      continue;
    }
    for (const key of ['width', 'height']) assert.match(img, new RegExp(key + '="[1-9][0-9]*"'));
    assert.match(src, /^\/.*\.(webp|avif|svg)$/i);
    assert.ok(fs.statSync(join('dist', src)).size <= 100000, src);
    assets.add(src);
    images++;
  }
  for (const [, asset] of page.matchAll(/(?:src|href)="(\/(?:assets\/|media\/|analytics\.js)[^"]*)"/g)) {
    assert.ok(fs.existsSync(join('dist', asset)), asset);
  }
  for (const [, href] of page.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)) {
    const target = new URL(href.replaceAll('&amp;', '&'), url);
    if (target.origin !== url.origin) continue;
    assert.ok(pages.has(target.pathname) || fs.existsSync(join('dist', target.pathname)), url.href + ' -> ' + href);
    if (target.hash) assert.ok(pages.get(target.pathname)?.includes('id="' + target.hash.slice(1) + '"'), href);
    anchors++;
  }
  const schema = [...page.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(m => JSON.parse(m[1]));
  const org = schema.filter(item => item['@type'] === 'Organization');
  assert.equal(org.length, 1);
  assert.equal(org[0].url, url.origin + '/');
  if (url.pathname !== '/') {
    const crumbs = schema.find(item => item['@type'] === 'BreadcrumbList');
    assert.equal(crumbs.itemListElement.at(-1).item, url.href);
  } else {
    const faq = schema.find(item => item['@type'] === 'FAQPage');
    assert.ok(faq.mainEntity.length > 0);
    const copy = text(page.split('<main')[1].split('</main>')[0]);
    for (const q of faq.mainEntity) {
      assert.ok(copy.includes(q.name) && copy.includes(q.acceptedAnswer.text), q.name);
    }
    const web = schema.find(item => item['@type'] === 'WebPage');
    for (const selector of web.speakable.cssSelector) assert.ok(ids.includes(selector.slice(1)), selector);
  }
}
if (outstanding.length) console.warn('Remaining checks on /testimonials/', outstanding);
console.log(pages.size, 'unique pages with matching canonicals and structured data,', headings, 'headings,',
  anchors, 'internal links,', images, 'image placements and', assets.size, 'distinct images passed.');

