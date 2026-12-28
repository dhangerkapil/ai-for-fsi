// Regenerates the committed data snapshots from the git-excluded research files in brief/.
//   node scripts/sync-data.mjs          rewrite src/data/catalog.json, src/data/learn.json and src/data/godeeper.json
//   node scripts/sync-data.mjs --check  read-only: exit 1 if either snapshot differs from brief/ (validate.mjs runs this)
// The snapshots are generated, never hand-edited. Without brief/ (CI, forks) the committed snapshots are used as they are.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { isMicrosoftSample } from './microsoft-samples.mjs';

const check = process.argv.includes('--check');
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const text = (data) => `${JSON.stringify(data, null, 2)}\n`;
const drift = [];
const write = (path, data) => {
  if (!check) return writeFileSync(path, text(data));
  if (!existsSync(path) || readFileSync(path, 'utf8').replace(/\r\n/g, '\n') !== text(data)) drift.push(path);
};

// The repositories the site links. Any other repository link fails validation.
const approved = [
  'agentic-ai-immersion', 'foundry-compute-finetuning', 'agentic-commerce', 'foundry-usage-metering',
  'batch-web-iq-search-optimization', 'microsoft-iq-durable-harness-foundry', 'decision-model-multi-agent-payments',
  'foundry-claude-workshop', 'ai-agents-contract-review-evidence-grounded', 'benefits-intelligence-agents',
  'fsi-agentic-reporting-copilot', 'investment-advisor-agent-microsoft-iq',
  'foundry-operations-deep-dives',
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

// Learn sources. brief/learn-sources-v3.json is the single source when present: it carries stable IDs, reuses
// every v2 ID with the same URL and adds the v3 series. v2 (brief/learn-sources.md headings plus brief/learn-sources.json)
// is the fallback and, when both exist, a cross-check: a reused ID that points to a different URL fails instead of being
// silently re-pointed. Status is normalised to lower case and kept in the data only; it never renders.
const bare = (u) => u.split('#')[0];
const kindOf = (r) => {
  if (r.kind === 'external-framework') return 'framework';
  if (r.source_type === 'blog') return 'blog';
  if (r.source_type === 'sample') return 'sample';
  const path = new URL(r.url).pathname;
  if (/\/previous-versions\//.test(path)) return 'archived';
  if (r.source_type === 'training' || /\/(?:training|credentials)\//.test(path)) return 'training';
  if (r.source_type === 'architecture' || /\/(?:azure\/(?:architecture|well-architected|cloud-adoption-framework)|compliance|industry)\//.test(path)) return 'guidance';
  return 'product';
};
const publisherOf = (r) => r.publisher ?? (new URL(r.url).host === 'azure.microsoft.com' ? 'Azure pricing' : 'Microsoft Learn');
const v2Pair = ['brief/learn-sources.md', 'brief/learn-sources.json'].filter((f) => existsSync(f));
if (v2Pair.length === 1) throw new Error(`Partial research checkout: ${v2Pair[0]} is present without its pair, so learn.json can't be checked`);
const v2Ids = new Map();
if (v2Pair.length === 2) {
  for (const [, id, , url] of readFileSync('brief/learn-sources.md', 'utf8').matchAll(/^\*\*([A-Z]\d+)\. \[(.+)\]\((https:\/\/[^\s)]+)\)\*\*/gm)) {
    if (v2Ids.has(id)) throw new Error(`brief/learn-sources.md: duplicate ID ${id}`);
    v2Ids.set(id, url);
  }
}
const sourceFile = existsSync('brief/learn-sources-v3.json') ? 'brief/learn-sources-v3.json' : v2Pair.length === 2 ? 'brief/learn-sources.json' : null;
if (sourceFile) {
  let records = read(sourceFile);
  if (sourceFile === 'brief/learn-sources.json') {
    records = [...v2Ids].map(([id, url]) => {
      const matches = records.filter((r) => bare(r.url) === bare(url));
      if (matches.length !== 1) throw new Error(`${id}: ${matches.length} records in brief/learn-sources.json for ${url}`);
      return { ...matches[0], id };
    });
  }
  const learn = {};
  const assigned = new Map();
  for (const r of records) {
    const { id } = r;
    if (!/^[A-Z]\d+$/.test(id ?? '')) throw new Error(`${sourceFile}: record without a stable ID: ${r.url}`);
    if (learn[id]) throw new Error(`${sourceFile}: duplicate ID ${id}`);
    if (assigned.has(bare(r.url))) throw new Error(`${sourceFile}: ${id} and ${assigned.get(bare(r.url))} both point to ${r.url}`);
    assigned.set(bare(r.url), id);
    if (v2Ids.has(id) && bare(v2Ids.get(id)) !== bare(r.url)) throw new Error(`${id}: v3 points to ${r.url} but v2 to ${v2Ids.get(id)}`);
    if (!r.verified) throw new Error(`${id}: ${sourceFile} marks ${r.url} unverified`);
    const status = String(r.status).toLowerCase();
    if (!['unknown', 'preview', 'ga', 'retired'].includes(status)) throw new Error(`${id}: unexpected status ${r.status}`);
    const kind = kindOf(r);
    // A current page whose verified summary announces that part of the feature was retired keeps its link but is always
    // shown with that notice and the page's migration advice (LearnList renders it; validate.mjs checks).
    const retirement = kind === 'product' && (status === 'retired' || /\b(?:retired the|(?:is|was|were|has been|have been) retired)\b/i.test(r.summary))
      ? r.summary.replace(/\s*\([^)]*\)/g, '') : undefined;
    learn[id] = {
      title: (r.display_title ?? r.title).replace(/\s*\((?:public )?preview\)/gi, ''), url: r.url, summary: r.summary, status, date: r.page_date ?? null, kind,
      publisher: publisherOf(r), ...(retirement && { retirement }),
    };
  }
  const missing = [...v2Ids.keys()].filter((id) => !learn[id]);
  if (missing.length) throw new Error(`${sourceFile} drops v2 IDs: ${missing.join(', ')}`);
  write('src/data/learn.json', learn);
  // "Go deeper" lists: the per-route ranking, verified records only. GitHub links stay inside
  // the approved repositories plus the exact verified Microsoft samples (scripts/microsoft-samples.mjs);
  // any other GitHub URL is left out. GoDeeper.astro renders at most 5.
  const kinds = ['docs', 'blog', 'architecture', 'training', 'sample'];
  const approvedRepo = (u) => {
    const url = new URL(u);
    if (url.hostname !== 'github.com') return true;
    if (isMicrosoftSample(u)) return true;
    const [, owner, repo] = url.pathname.split('/');
    return owner === 'dhangerkapil' && approved.includes(repo);
  };
  for (const r of records) {
    if (r.source_type === 'sample' && new URL(r.url).hostname === 'github.com' && !isMicrosoftSample(r.url)) {
      throw new Error(`${r.id}: ${r.url} is a sample outside scripts/microsoft-samples.mjs; add it there only after it is verified`);
    }
  }
  const deeper = {};
  for (const r of records) {
    if (!r.verified || !kinds.includes(r.source_type) || !approvedRepo(r.url) || learn[r.id].kind === 'archived' || learn[r.id].retirement) continue;
    for (const p of r.pages ?? []) (deeper[p.route] ??= []).push({ id: r.id, kind: r.source_type, rank: p.rank });
  }
  // Best-ranked first, at most 3 of one kind, so every list mixes kinds.
  const pick = (list) => {
    const out = [];
    for (const e of list.sort((a, b) => a.rank - b.rank)) if (out.length < 5 && out.filter((o) => o.kind === e.kind).length < 3) out.push({ id: e.id, kind: e.kind });
    return out;
  };
  const goDeeper = Object.fromEntries(Object.keys(deeper).sort().map((route) => [route, pick(deeper[route])]));
  write('src/data/godeeper.json', goDeeper);
  const counts = Object.values(learn).reduce((acc, i) => ({ ...acc, [i.kind]: (acc[i.kind] ?? 0) + 1 }), {});
  console.log(`learn.json: ${Object.keys(learn).length} sources from ${sourceFile} ${JSON.stringify(counts)}`);
}
if (drift.length) {
  console.error(`Snapshot out of date with brief/: ${drift.join(', ')}. Run node scripts/sync-data.mjs.`);
  process.exitCode = 1;
}
