// Run after npm run build. No signups, external requests or analytics.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'vite';
const server = await createServer({
  configFile: false,
  appType: 'custom',
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, watch: null },
});
try {
  const { energy, protein, bodyStats, recomposition, lbToKg, inchToCm } =
    await server.ssrLoadModule('/src/lib/fitness.ts');
  const { finderSource } = await server.ssrLoadModule('/src/lib/planFinder.ts');
  const origin = 'https://kn0x.fit';
  assert.equal(finderSource('', origin + '/tools/calorie-calculator/', origin), 'Fitness tools');
  const body = { kg: 80, cm: 180, age: 30, sex: 'male', activity: 2 };
  assert.deepEqual(energy(body, 'maintain'), { rest: 1780, maintenance: 2759, target: 2759, limited: false });
  assert.equal(energy(body, 'lose').target, 2483);
  assert.equal(energy(body, 'gain').target, 2897);
  assert.equal(energy({ ...body, sex: 'female', activity: 0 }, 'maintain').rest, 1614);
  assert.equal(energy({ ...body, kg: 62 }, 'lose').limited, true);
  assert.deepEqual(protein(80, 2, 4), { low: 128, high: 160, perMeal: 36 });
  assert.deepEqual(protein(70, 0, 3), { low: 56, high: 70, perMeal: 21 });
  assert.equal(bodyStats(80, 180).ffmi, null);
  const stats = bodyStats(80, 180, 20);
  assert.equal(stats.lean, 64);
  assert.equal(stats.ffmi.toFixed(1), '19.8');
  assert.equal(stats.index.toFixed(1), '24.7');
  assert.equal(bodyStats(176.37 * lbToKg, 70.866 * inchToCm).index.toFixed(1), '24.7');
  for (const days of [2, 3, 4, 5]) {
    const { training, rest, maintenance } = recomposition(body, days);
    assert.ok(training > maintenance && rest < maintenance);
    assert.ok(Math.abs((days * training + (7 - days) * rest) / 7 - maintenance) < 0.5);
  }
  console.log('Body metrics, energy, protein and recomposition checks passed.');
  const html = (path) => readFile('dist' + path + 'index.html', 'utf8');
  const sitemap = await readFile('dist/sitemap.xml', 'utf8');
  const paths = Array.from(sitemap.matchAll(/<loc>https:\/\/kn0x\.fit(\/tools\/[^<]*)<\/loc>/g), (m) => m[1]);
  assert.deepEqual(paths, [
    '/tools/',
    '/tools/calorie-calculator/',
    '/tools/protein-calculator/',
    '/tools/body-recomposition/',
    '/tools/bmi-ffmi-calculator/',
  ]);
  const directory = await html('/tools/');
  assert.equal((directory.match(/class="ft-tile /g) || []).length, 4);
  const titles = new Set();
  for (const path of paths) {
    const page = await html(path);
    assert.ok(directory.includes('href="' + path + '"'));
    assert.ok(page.includes('rel="canonical" href="' + origin + path + '"'));
    assert.equal((page.match(/<h1\b/g) || []).length, 1);
    assert.ok(page.includes('href="/plan-finder/"'));
    assert.ok(page.includes('instagram.com/kn0x.fit/'));
    assert.doesNotMatch(page, /meal[ -]builder|indian[ -]food/i);
    titles.add(page.match(/<title>(.+?)<\/title>/)[1]);
  }
  assert.equal(titles.size, paths.length);
  assert.ok((await html('/')).includes('href="/tools/"'));
  console.log('Directory, four calculator pages, titles, canonical URLs and lead links passed.');
} finally {
  await server.close();
}
