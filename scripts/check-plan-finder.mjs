// Run after npm run build. All signup requests are mocked in this process.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
import handler from '../api/free-plan.js';

const server = await createServer({
  configFile: false, appType: 'custom', optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { questions, buildMatch, finderSource } = await server.ssrLoadModule('/src/lib/planFinder.ts');
  const { programs, formatINR } = await server.ssrLoadModule('/src/data/programs.ts');
  const { trackLeadEvent } = await server.ssrLoadModule('/src/lib/leadEvents.ts');
  const origin = 'https://kn0x.fit';
  assert.equal(finderSource('?utm_source=ig', '', origin), 'Instagram');
  assert.equal(finderSource('?utm_source=FACEBOOK', '', origin), 'Facebook');
  assert.equal(finderSource('?utm_source=private%40example.org', '', origin), 'Direct or unknown');
  assert.equal(finderSource('', 'https://notfacebook.com/', origin), 'Direct or unknown');
  assert.equal(finderSource('', origin + '/blog/abc/', origin), 'Blog');
  assert.equal(finderSource('', origin + '/programs/', origin), 'Programs');
  assert.equal(finderSource('', 'https://l.instagram.com/', origin), 'Instagram');
  assert.equal(buildMatch([1, 2], 'Home'), null);
  assert.equal(buildMatch([0, 0, 0, 5, 0], 'Home'), null);
  const combinations = questions.reduce((rows, q) =>
    rows.flatMap(row => q.options.map((_, i) => [...row, i])), [[]]);
  const drafts = new Set();
  for (const picks of combinations) {
    const match = buildMatch(picks, 'Home');
    assert.ok(match);
    assert.ok(match.action && match.fix && match.week && match.reason);
    assert.equal(match.plan.href, ['/elite-program/', '/general-fitness/', '/custom-workout-plan/', '/diet-guide/'][picks[3]]);
    assert.equal(match.exploring, picks[4] === 2);
    assert.equal(match.price, '₹' + formatINR(programs.find(p => p.href === match.plan.href).price));
    const url = new URL(match.whatsapp);
    assert.equal(url.origin + url.pathname, 'https://wa.me/919380422603');
    assert.equal(url.searchParams.get('text'), match.message);
    for (const text of [match.price, match.plan.title, match.days, match.goal, questions[2].options[picks[2]], 'Home']) {
      assert.ok(match.message.includes(text));
    }
    assert.doesNotMatch(match.message, /undefined|null/);
    drafts.add(match.message);
  }
  assert.equal(drafts.size, combinations.length);
  const first = buildMatch([0, 2, 1, 0, 0], 'Home');
  const edited = buildMatch([0, 2, 1, 3, 0], 'Home');
  assert.ok(!edited.message.includes(first.plan.title) && edited.price !== first.price);
  assert.equal(edited.week, first.week);
  console.log(combinations.length + ' distinct drafts and plan matches passed');

  const events = [];
  globalThis.window = { gtag: (...args) => events.push(args) };
  trackLeadEvent('coaching_enquiry_click', 'whatsapp', 'Home');
  assert.deepEqual(events, [['event', 'coaching_enquiry_click', { method: 'whatsapp', finder_source: 'Home' }]]);
  globalThis.window.gtag = () => { throw Error('blocked'); };
  assert.doesNotThrow(() => trackLeadEvent('plan_finder_complete', 'plan_finder', 'Home'));
  delete globalThis.window;
  const html = path => readFile('dist' + path + 'index.html', 'utf8');
  const finder = await html('/plan-finder/');
  assert.ok(finder.includes('rel="canonical" href="' + origin + '/plan-finder/"'));
  assert.ok(finder.includes(questions[0].title) && finder.includes('Question '));
  assert.equal((finder.match(/<h1\b/g) || []).length, 1);
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  let pages = 0;
  for (const [, href] of sitemap.matchAll(/<loc>(.*?)<\/loc>/g)) {
    const path = new URL(href).pathname;
    const markup = await html(path);
    assert.ok(markup.includes('href="/plan-finder/"'), 'Missing finder link on ' + path);
    if (path === '/' || path === '/programs/' || path.startsWith('/blog/')) {
      assert.ok(markup.split('<footer')[0].includes('href="/plan-finder/"'), 'Missing in-page link on ' + path);
    }
    pages++;
  }
  for (const program of programs) await html(program.href);
  assert.equal((await readFile('dist/files/5-day-plan.pdf')).subarray(0, 5).toString(), '%PDF-');
  console.log(pages + ' pages, canonical, coaching destinations, analytics parameters and preview PDF passed');
} finally {
  await server.close();
}

const realFetch = globalThis.fetch;
try {
  const data = { name: 'Local QA', email: 'qa@example.invalid', phone: '12345678901' };
  let calls = 0;
  const submit = async (method, body, response, expected) => {
    globalThis.fetch = async (_, options) => {
      calls++;
      assert.deepEqual(JSON.parse(options.body), data);
      if (response === null) throw Error('Offline');
      return new Response(response);
    };
    const res = {
      setHeader() {},
      status(code) { assert.equal(code, expected); return this; },
      json(result) { assert.deepEqual(result, { saved: expected === 200 }); }
    };
    await handler({ method, body }, res);
  };
  await submit('GET', {}, '', 405);
  await submit('POST', { ...data, phone: '12' }, '', 400);
  await submit('POST', { ...data, email: 'invalid' }, '', 400);
  assert.equal(calls, 0);
  await submit('POST', data, 'success', 200);
  await submit('POST', data, '{"saved":true}', 200);
  await submit('POST', data, '{"success":true,"saved":false}', 502);
  await submit('POST', data, '<html>Sign in</html>', 502);
  await submit('POST', data, null, 502);
  assert.equal(calls, 5);
  console.log('Mock registration success, rejection, malformed response and offline checks passed');
} finally {
  globalThis.fetch = realFetch;
}
