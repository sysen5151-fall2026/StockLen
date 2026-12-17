import { runInNewContext } from 'node:vm';
import test from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
execFileSync(process.env.PYTHON || 'python', ['scripts/build_site.py']);

test('Pages package contains only the StockLens product and connects its research views', () => {
  assert.deepEqual(readdirSync('.site').sort(), ['.nojekyll', 'index.html', 'research']);
  const html = readFileSync('.site/index.html', 'utf8');
  for (const element of ['news-search', 'stock-picker', 'reaction-rows', 'event-chart', 'ai-interpretation']) {
    assert.ok(html.includes(`id="${element}"`), element);
  }
  assert.deepEqual(readdirSync('.site/research').sort(), [
    'dashboard.css', 'event-dashboard.mjs', 'event-ranking.mjs',
    'market-csv.mjs', 'news-ai.mjs', 'request-context.mjs', 'universe.mjs',
  ]);
  assert.doesNotMatch(html, /(?:compare|evidence|research-lab|skeleton)\.html|type="file"/);
});

test('the GitHub Pages entry hands off to the running site without redirecting other hosts', () => {
  const html = readFileSync('.site/index.html', 'utf8');
  const script = html.match(/<script id="pages-entry">([\s\S]*?)<\/script>/)[1];
  const redirects = [];
  for (const hostname of ['sysen5151-fall2026.github.io', 'stocklens-research-preview.shuxuanwang-624.chatgpt.site', 'localhost']) {
    runInNewContext(script, { location: { hostname, replace: target => redirects.push(target) } });
  }
  assert.deepEqual(redirects, ['https://stocklens-event-stock-research.shuxuanwang-624.chatgpt.site/']);
});


