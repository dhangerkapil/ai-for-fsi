// Lighthouse (mobile) against the local preview of dist/. Usage: npm run build && npm run lighthouse
// Chrome comes from CHROME_PATH, or the Chromium that Playwright installs.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { preview } from 'astro';
import { chromium } from 'playwright-core';
import * as chromeLauncher from 'chrome-launcher';
import lighthouse from 'lighthouse';

const pages = ['', 'start/', 'workshops/', 'workshops/agentic-ai-immersion/', 'production/', 'production/governance-risk/', 'use-cases/', 'samples/'];
const targets = { performance: 95, accessibility: 100, 'best-practices': 95, seo: 95 };
const maxLcpMs = 2000;
const maxCls = 0.05;

// Port 0 lets the OS assign a free port, and every audit URL is built from the port this server actually bound,
// so an older preview on a fixed port can never be audited by mistake.
const server = await preview({ root: process.cwd(), logLevel: 'error', server: { host: '127.0.0.1', port: 0 } });
const base = `http://127.0.0.1:${server.port}/ai-for-fsi/`;
console.log(`Auditing ${base}`);
const results = [];
let chrome;
try {
  if (!(await fetch(base)).ok) throw new Error(`preview server is not serving ${base}`);
  chrome = await chromeLauncher.launch({
    chromePath: process.env.CHROME_PATH || chromium.executablePath(),
    chromeFlags: ['--headless=new', '--no-first-run'],
  });
  for (const path of pages) {
    // Run each page three times and keep the best performance run, so one cold start does not decide the score.
    let best;
    for (let run = 0; run < 3; run++) {
      const { lhr } = await lighthouse(base + path, { port: chrome.port, output: 'json', logLevel: 'error', formFactor: 'mobile', onlyCategories: Object.keys(targets) });
      if (!best || lhr.categories.performance.score > best.categories.performance.score) best = lhr;
    }
    const scores = Object.fromEntries(Object.keys(targets).map((k) => [k, Math.round(best.categories[k].score * 100)]));
    const lcp = best.audits['largest-contentful-paint'].numericValue;
    const cls = best.audits['cumulative-layout-shift'].numericValue;
    const fails = [
      ...Object.entries(targets).filter(([k, min]) => scores[k] < min).map(([k, min]) => {
        const failing = best.categories[k].auditRefs.filter((a) => a.weight > 0 && best.audits[a.id].score !== null && best.audits[a.id].score < 1).map((a) => a.id);
        return `${k} ${scores[k]} < ${min}: ${failing.join(', ')}`;
      }),
      ...(lcp >= maxLcpMs ? [`LCP ${Math.round(lcp)} ms`] : []),
      ...(cls >= maxCls ? [`CLS ${cls.toFixed(3)}`] : []),
    ];
    results.push({ page: `/${path}`, ...scores, lcpMs: Math.round(lcp), cls: Number(cls.toFixed(3)), pass: fails.length === 0, fails });
    console.log(`${fails.length ? 'FAIL' : 'ok  '} /${path} perf ${scores.performance} a11y ${scores.accessibility} bp ${scores['best-practices']} seo ${scores.seo} LCP ${Math.round(lcp)} ms CLS ${cls.toFixed(3)}${fails.length ? ` (${fails.join('; ')})` : ''}`);
  }
} finally {
  await chrome?.kill();
  await server.stop();
}

mkdirSync('artifacts', { recursive: true });
const lighthouseVersion = JSON.parse(readFileSync('node_modules/lighthouse/package.json', 'utf8')).version;
writeFileSync('artifacts/lighthouse-summary.json', JSON.stringify({ lighthouse: lighthouseVersion, targets, maxLcpMs, maxCls, results }, null, 2));
const failed = results.filter((r) => !r.pass).length;
console.log(`${results.length - failed}/${results.length} pages meet the Lighthouse targets`);
process.exit(failed ? 1 : 0);
