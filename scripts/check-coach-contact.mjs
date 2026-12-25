// Run after npm run build. All requests (including calls to the registration sheet) are mocked.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
import vercel from '../api/coach-request.js';
import netlify from '../netlify/functions/coach-request.mjs';

const server = await createServer({
  configFile: false, appType: 'custom', optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, watch: null },
});
const originalFetch = globalThis.fetch;
try {
  const { coachTopics, coachLink, requestReply } = await server.ssrLoadModule('/src/lib/coachContact.ts');
  const pages = Array.from((await readFile('dist/sitemap.xml', 'utf8')).matchAll(/<loc>(.*?)<\/loc>/g),
    match => new URL(match[1]).pathname);
  for (const path of pages) {
    const html = await readFile('dist' + path + 'index.html', 'utf8');
    assert.equal((html.match(/class="coach-trigger"/g) || []).length, 2, path);
    if (path === '/tools/') {
      assert.ok(html.includes('class="coach-reply"'));
      assert.ok(html.includes(coachLink('tools')));
    }
    if (path === '/privacy-policy/') assert.ok(html.includes('id="coach-requests"'));
  }
  const topics = ['website', 'tools', ...pages.filter(path => /^\/tools\/.+/.test(path)).map(path => path.split('/')[2])];
  assert.deepEqual(Object.keys(coachTopics).sort(), topics.sort());
  for (const topic of topics) {
    const url = new URL(coachLink(topic));
    assert.equal(url.origin + url.pathname, 'https://wa.me/919380422603');
    assert.deepEqual([...url.searchParams.keys()], ['text']);
    assert.equal(url.searchParams.get('text'), 'Hi KN0X-FIT! ' + coachTopics[topic].question);
    assert.doesNotMatch(url.searchParams.get('text'), /\d{2}|undefined|null|kcal|kg|%|@/);
  }
  console.log(pages.length, 'page headers, directory, privacy notice and', topics.length, 'WhatsApp drafts passed');

  const events = [], sent = [], saved = [];
  globalThis.window = { gtag: (...args) => events.push(args) };
  const expected = { name: 'Local QA', email: 'qa@example.invalid', phone: '+91 98765 43210', consent: true, source: 'tools' };
  const form = new FormData();
  for (const [k,v] of Object.entries({ name: expected.name, email: expected.email, phone: expected.phone,
    weight: '82', bmi: '24.6', result: 'private', other: 'ignore' })) form.set(k, v);
  const headers = { 'content-type': 'application/json' };
  async function runVercel(body, method = 'POST', h = headers) {
    let code;
    const res = {
      setHeader() {},
      status(status) { code = status; return this; },
      json(data) { return Response.json(data, {status: code}); },
    };
    return vercel({ method, headers: h, body }, res);
  }
  let reply = '{"saved":true}';
  globalThis.fetch = async (target, options) => {
    if (target === '/api/coach-request') {
      sent.push(JSON.parse(options.body));
      return runVercel(JSON.parse(options.body), options.method);
    }
    saved.push(JSON.parse(options.body));
    if (reply === null) throw Error('Offline');
    return new Response(reply);
  };
  assert.equal(await requestReply(form, 'tools'), false);
  assert.equal(sent.length, 0);
  assert.equal((await runVercel({}, 'GET')).status, 405);
  assert.equal((await runVercel(expected, 'POST', { ...headers, 'sec-fetch-site': 'cross-site' })).status, 400);
  assert.equal((await runVercel(expected, 'POST', {})).status, 400);
  for (const invalid of [{ consent: false }, { consent: 'true' }, { consent: undefined }, { phone: '42' },
    { email: '=formula@example.org' }, { source: 'untrusted' }, { name: ' ' }, { name: 'A\nB' }]) {
    assert.equal((await runVercel({ ...expected, ...invalid })).status, 400);
  }
  assert.equal(saved.length, 0);
  form.set('consent', 'yes');
  assert.equal(await requestReply(form, 'tools'), true);
  assert.deepEqual(sent[0], expected);
  assert.deepEqual(saved[0], {name: '[Coach request - Tools] Local QA', email: expected.email, phone: '919876543210'});
  assert.deepEqual(events, [['event', 'generate_lead', {method: 'coach_request', finder_source: 'tools'}]]);
  for (reply of ['{"saved":false}', '<html>Sign in</html>', null]) {
    assert.equal(await requestReply(form, 'tools'), false);
  }
  assert.equal(events.length, 1);
  reply = 'success';
  globalThis.window.gtag = () => { throw Error('Analytics blocked'); };
  assert.equal(await requestReply(form, 'website'), true);
  assert.equal(saved.at(-1).name, '[Coach request - Website] Local QA');
  const runNetlify = body => netlify(new Request('https://example.invalid/api/coach-request', {method: 'POST', headers, body}));
  assert.equal((await runNetlify('invalid')).status, 400);
  assert.equal((await runNetlify(JSON.stringify({ ...expected, consent: false }))).status, 400);
  assert.equal((await runNetlify(JSON.stringify(expected))).status, 200);
  assert.deepEqual(saved.at(-1), saved[0]);
  console.log('Consent, contact validation, request labels, data minimisation, error handling and confirmed lead counting passed.');
} finally {
  globalThis.fetch = originalFetch;
  delete globalThis.window;
  await server.close();
}
