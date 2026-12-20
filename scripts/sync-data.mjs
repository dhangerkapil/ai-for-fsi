// Regenerates the committed data snapshots from the git-excluded research files in brief/.
//   node scripts/sync-data.mjs          rewrite src/data/catalog.json and src/data/learn.json
//   node scripts/sync-data.mjs --check  read-only: exit 1 if either snapshot differs from brief/ (validate.mjs runs this)
// The snapshots are generated, never hand-edited. Without brief/ (CI, forks) the committed snapshots are used as they are.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

const check = process.argv.includes('--check');
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const text = (data) => `${JSON.stringify(data, null, 2)}\n`;
const drift = [];
const write = (path, data) => {
  if (!check) return writeFileSync(path, text(data));
  if (!existsSync(path) || readFileSync(path, 'utf8').replace(/\r\n/g, '\n') !== text(data)) drift.push(path);
};

// The 12 repositories the site links. Any other repository link fails validation.
const approved = [
  'agentic-ai-immersion', 'foundry-compute-finetuning', 'agentic-commerce', 'foundry-usage-metering',
  'batch-web-iq-search-optimization', 'microsoft-iq-durable-harness-foundry', 'decision-model-multi-agent-payments',
  'foundry-claude-workshop', 'ai-agents-contract-review-evidence-grounded', 'benefits-intelligence-agents',
  'fsi-agentic-reporting-copilot', 'investment-advisor-agent-microsoft-iq',
];

if (existsSync('brief/catalog.json')) {
  const catalog = Object.values(read('brief/catalog.json'));
  const snapshot = approved.map((name) => {
    const matches = catalog.filter((r) => r.name === name);
    if (matches.length !== 1) throw new Error(`brief/catalog.json has ${matches.length} entries for ${name}`);
    const [repo] = matches;
    return {
      name,
      head_commit: repo.head_commit,
    };
  });
  write('src/data/catalog.json', snapshot);
  console.log(`catalog.json: ${snapshot.length} repos`);
}

// Learn sources. Stable IDs (A1, B2 ...) come from the headings in brief/learn-sources.md; every research field comes
// from the verified record in brief/learn-sources.json with the same URL. Status is copied verbatim (no inference):
// "unknown" stays unknown. A missing or ambiguous mapping fails instead of silently keeping an old value.
const learnPair = ['brief/learn-sources.md', 'brief/learn-sources.json'].filter((f) => existsSync(f));
if (learnPair.length === 1) throw new Error(`Partial research checkout: ${learnPair[0]} is present without its pair, so learn.json can't be checked`);
if (learnPair.length === 2) {
  const bare = (u) => u.split('#')[0];
  const assigned = new Map();
  const records = read('brief/learn-sources.json');
  const headings = [...readFileSync('brief/learn-sources.md', 'utf8').matchAll(/^\*\*([A-Z]\d+)\. \[(.+)\]\((https:\/\/[^\s)]+)\)\*\*/gm)];
  if (!headings.length) throw new Error('brief/learn-sources.md: no "**A1. [Title](url)**" headings found');
  const learn = {};
  for (const [, id, , url] of headings) {
    if (learn[id]) throw new Error(`brief/learn-sources.md: duplicate ID ${id}`);
    if (assigned.has(bare(url))) throw new Error(`brief/learn-sources.md: ${id} and ${assigned.get(bare(url))} both point to ${url}`);
    assigned.set(bare(url), id);
    const matches = records.filter((r) => bare(r.url) === bare(url));
    if (matches.length !== 1) throw new Error(`${id}: ${matches.length} records in brief/learn-sources.json for ${url}`);
    const [r] = matches;
    if (!r.verified) throw new Error(`${id}: brief/learn-sources.json marks ${url} unverified`);
    if (!['GA', 'preview', 'unknown'].includes(r.status)) throw new Error(`${id}: unexpected status ${r.status}`);
    const path = new URL(r.url).pathname;
    // kind says whether a Preview/GA label can apply: product docs carry one; training paths and architecture
    // guidance are verified without one; archived pages describe retired features and must not be cited as current.
    const kind = /\/previous-versions\//.test(path) ? 'archived'
      : /\/(?:training|credentials)\//.test(path) ? 'training'
      : /\/(?:azure\/(?:architecture|well-architected|cloud-adoption-framework)|compliance|industry)\//.test(path) ? 'guidance'
      : 'product';
    // A current page whose verified summary announces that part of the feature was retired (B2's visual workflow
    // designer) keeps its link but must always be shown with that notice and the page's migration advice, verbatim
    // apart from parentheticals (LearnList renders it; validate.mjs checks).
    const retirement = kind === 'product' && /\b(?:retired the|(?:is|was|were|has been|have been) retired)\b/i.test(r.summary)
      ? r.summary.replace(/\s*\([^)]*\)/g, '') : undefined;
    learn[id] = { title: r.title, url: r.url, summary: r.summary, status: r.status, date: r.page_date, kind, ...(retirement && { retirement }) };
  }
  const unmapped = records.filter((r) => !Object.values(learn).some((l) => bare(l.url) === bare(r.url)));
  if (unmapped.length) throw new Error(`brief/learn-sources.json records without an ID: ${unmapped.map((r) => r.url).join(', ')}`);
  write('src/data/learn.json', learn);
  const counts = Object.values(learn).reduce((acc, i) => ({ ...acc, [i.status]: (acc[i.status] ?? 0) + 1 }), {});
  console.log(`learn.json: ${Object.keys(learn).length} sources ${JSON.stringify(counts)}`);
}

if (drift.length) {
  console.error(`Snapshot out of date with brief/: ${drift.join(', ')}. Run node scripts/sync-data.mjs.`);
  process.exitCode = 1;
}
