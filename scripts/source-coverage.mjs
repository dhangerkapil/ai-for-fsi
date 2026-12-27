// Source coverage checklist. Every FinOps (S), Security or governance (T, U, V, X, Y) and
// production operations (Z) source in src/data/learn.json has an entry in src/data/source-coverage.ts: the routes that
// cite it, or a reason it's unused.
// A mapped route must render the source in its References (id="ref-<ID>"), and an unused reason that starts with
// "pending" is still open work. Run `node scripts/source-coverage.mjs` after a build; it exits 1 when anything fails.
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const coveredPrefixes = /^[STUVXYZ]\d+$/;

export function sourceCoverageIssues(distDir, learn, coverage) {
  const issues = [];
  const ids = Object.keys(learn).filter((id) => coveredPrefixes.test(id));
  for (const id of ids) if (!coverage[id]) issues.push(`${id} has no entry in the source coverage checklist`);
  for (const [id, entry] of Object.entries(coverage)) {
    if (!learn[id]) { issues.push(`${id} is in the source coverage checklist but not in learn.json`); continue; }
    if ('unused' in entry) {
      if (typeof entry.unused !== 'string' || !entry.unused.trim()) issues.push(`${id} is marked unused without a reason`);
      else if (/^pending\b/i.test(entry.unused.trim())) issues.push(`${id} is still pending: ${entry.unused}`);
      continue;
    }
    if (!Array.isArray(entry.routes) || !entry.routes.length) { issues.push(`${id} has neither routes nor an unused reason`); continue; }
    for (const route of entry.routes) {
      const file = join(distDir, ...route.split('/').filter(Boolean), 'index.html');
      if (!existsSync(file)) { issues.push(`${id} maps to ${route}, which wasn't built`); continue; }
      if (!readFileSync(file, 'utf8').includes(`id="ref-${id}"`)) issues.push(`${id} maps to ${route}, but that page doesn't cite it`);
    }
  }
  return issues;
}

// Reads the object literal exported from src/data/source-coverage.ts without a TypeScript toolchain.
export function loadCoverage(file) {
  const text = readFileSync(file, 'utf8');
  const start = text.indexOf('{', text.indexOf('sourceCoverage'));
  const end = text.lastIndexOf('}');
  if (start === -1 || end <= start) throw new Error(`Can't find the sourceCoverage object in ${file}`);
  return new Function(`return (${text.slice(start, end + 1)});`)();
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const learn = JSON.parse(readFileSync(join('src', 'data', 'learn.json'), 'utf8'));
  const issues = sourceCoverageIssues('dist', learn, loadCoverage(join('src', 'data', 'source-coverage.ts')));
  for (const issue of issues) console.log(`source coverage: ${issue}`);
  if (issues.length) process.exit(1);
  console.log('source coverage: every S, T, U, V, X, Y and Z source is cited where mapped or has a reason');
}
