// Self-test for scripts/source-coverage.mjs: run with `node scripts/fixtures/source-coverage/check.mjs`.
// Builds a throwaway dist under this folder, checks one valid and four failing checklists, then removes it.
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { sourceCoverageIssues } from '../../source-coverage.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const dist = join(here, '.dist');
rmSync(dist, { recursive: true, force: true });
mkdirSync(join(dist, 'finops', 'control'), { recursive: true });
mkdirSync(join(dist, 'production', 'security'), { recursive: true });
writeFileSync(join(dist, 'finops', 'control', 'index.html'), '<ol class="ref-list"><li id="ref-S1">S1</li></ol>');
writeFileSync(join(dist, 'production', 'security', 'index.html'), '<ol class="ref-list"><li id="ref-T1">T1</li></ol>');

const learn = { A1: {}, S1: {}, T1: {}, Y7: {}, Z1: {} };
const valid = { S1: { routes: ['/finops/control/'] }, T1: { routes: ['/production/security/'] }, Y7: { unused: 'Superseded by Y15' }, Z1: { unused: 'Covered by Z3' } };
const cases = [
  ['valid checklist', valid, 0],
  ['missing mapping', { S1: valid.S1, T1: valid.T1, Z1: valid.Z1 }, 1],
  ['missing production operations (Z) mapping', { S1: valid.S1, T1: valid.T1, Y7: valid.Y7 }, 1],
  ['mapped route that does not cite its source', { ...valid, T1: { routes: ['/finops/control/'] } }, 1],
  ['pending disposition', { ...valid, Y7: { unused: 'pending: /production/governance/' } }, 1],
];
let failed = 0;
try {
  for (const [name, coverage, expected] of cases) {
    const issues = sourceCoverageIssues(dist, learn, coverage);
    const ok = expected ? issues.length === expected : issues.length === 0;
    if (!ok) failed++;
    console.log(`${ok ? 'pass' : 'FAIL'}: ${name}${issues.length ? ` (${issues.join('; ')})` : ''}`);
  }
} finally {
  rmSync(dist, { recursive: true, force: true });
}
process.exit(failed ? 1 : 0);
