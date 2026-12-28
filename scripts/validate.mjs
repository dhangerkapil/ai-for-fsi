import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseHTML } from 'linkedom';
import learn from '../src/data/learn.json' with { type: 'json' };
import catalog from '../src/data/catalog.json' with { type: 'json' };
import goDeeper from '../src/data/godeeper.json' with { type: 'json' };
import { isMicrosoftSample } from './microsoft-samples.mjs';
import { finopsTasks } from '../src/data/finops-tasks.ts';
import { useCaseFlows, workshopFlows } from '../src/data/flows/usecases.ts';
import { deeperFor, sourceKey } from '../src/lib/godeeper.ts';
import { parse as parseYaml } from 'yaml';
import { sourceCoverageIssues, loadCoverage } from './source-coverage.mjs';

const origin = 'https://dhangerkapil.github.io';
const prefix = '/ai-for-fsi/';
const read = (path) => readFileSync(path, 'utf8');
const errors = [];
const anchors = new Map();
const internal = [];
const external = new Set();
// Repo links come from the plain allowlist in src/data/catalog.json (scripts/sync-data.mjs): a link to any other
// dhangerkapil repository fails.
const linkable = new Set(catalog.map((r) => r.name));
const linkedFrom = new Map();
const routes = new Set();
const redirects = new Set();
const learnByUrl = new Map(Object.values(learn).map((item) => [item.url.split('#')[0], item]));
// Microsoft hosts are allowed only for the exact pages recorded in src/data/learn.json (origin + path).
const officialHosts = new Set(['learn.microsoft.com', 'azure.microsoft.com', 'www.microsoft.com']);
const exact = new Set([
  'https://github.com/dhangerkapil',
  'https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/global-enterprise-multi-agent-systems-in-production-design-and-security-part-1/4564913',
  'https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/global-enterprise-multi-agent-systems-in-production-release-and-operations-part-/4564916',
]);
// Check every public file, including search data and client JS, for challenge record IDs.
// The rejection fixtures in scripts/fixtures/confidential/ cover the supported formats.
const recordId = /\bC-(?:F|RA|M-[A-Z]+)-\d+\b/;
const forbidden = [
  [recordId, 'internal challenge record ID'],
  [/\u2014/, 'em dash'],
  [/(?:[A-Z]:\\+Users\\|\/Users\/|\.corp\.microsoft\.com|\.onmicrosoft\.com|BEGIN [A-Z ]*PRIVATE KEY|\/subscriptions\/[a-f0-9-]{36}|localhost:\d+)/i, 'non-public data'],
];
// Em dashes are checked in text files only (bundled JS may carry them in library code); record IDs and non-public data
// are checked in every public file, JS included.
function forbiddenIssues(content, path) {
  return forbidden.filter(([pattern, label]) => (/\.(html|json|txt|xml)$/.test(path) || label !== 'em dash') && pattern.test(content)).map(([, label]) => label);
}
const confidentialFixtures = join('scripts', 'fixtures', 'confidential');
const confidentialNames = readdirSync(confidentialFixtures).filter((name) => /^(?:fail|pass)-.+\.(?:html|json|js)$/.test(name));
for (const ext of ['html', 'json', 'js']) {
  if (!confidentialNames.some((n) => n.startsWith('fail-') && n.endsWith(`.${ext}`))) errors.push(`Record ID fixtures are missing a fail-*.${ext} in scripts/fixtures/confidential`);
}
for (const name of confidentialNames) {
  const issues = forbiddenIssues(read(join(confidentialFixtures, name)), name);
  if (name.startsWith('fail-') && !issues.includes('internal challenge record ID')) errors.push(`Record ID self-test: scripts/fixtures/confidential/${name} should be flagged but passed`);
  if (name.startsWith('pass-') && issues.length) errors.push(`Record ID self-test: scripts/fixtures/confidential/${name} should pass: ${issues.join('; ')}`);
}

// Microsoft blog hosts are allowed only for verified posts recorded in learn.json.
const blogHosts = new Set(['devblogs.microsoft.com', 'techcommunity.microsoft.com']);

function allowedExternal(url) {
  if (exact.has(url.href)) return true;
  if (officialHosts.has(url.hostname) || blogHosts.has(url.hostname)) return learnByUrl.has(url.origin + url.pathname);
  // Public frameworks (OWASP, MITRE ATLAS, NIST, FinOps) are allowed only for the exact pages recorded in learn.json.
  if (learnByUrl.get(url.origin + url.pathname)?.kind === 'framework') return true;
  const [, owner, repo] = url.pathname.split('/');
  if (url.hostname === 'github.com') return isMicrosoftSample(url.href) || (owner === 'dhangerkapil' && (!repo || linkable.has(repo)));
  if (url.hostname === 'dhangerkapil.github.io') {
    if (owner === 'foundry-operations-deep-dives') {
      return linkable.has(owner) && url.href === `${origin}/${owner}/${url.hash}` && ['', '#case/margin'].includes(url.hash);
    }
    return linkable.has(owner);
  }
  return false;
}

// Repository allowlist for links in page content: the approved repositories, or an exact verified Microsoft
// sample URL (scripts/microsoft-samples.mjs). A deeper path under an allowed sample, or any other repository, fails.
function repoIssue(url) {
  if (isMicrosoftSample(url.href)) return undefined;
  const [, owner, repo] = url.pathname.split('/');
  const name = url.hostname === 'github.com' ? repo : url.hostname === 'dhangerkapil.github.io' ? owner : undefined;
  if (url.hostname === 'github.com' && name && owner !== 'dhangerkapil') return `links a repository outside the allowlist: ${owner}/${name}`;
  if (name && name !== 'ai-for-fsi' && !linkable.has(name)) return `links a repository outside the allowlist: ${name}`;
  return undefined;
}
// Self-test: every URL in scripts/fixtures/links/pass-links.txt passes both link checks and every URL in
// fail-links.txt fails at least one; the Go deeper data must place at least one Microsoft sample.
const linkFixtures = join('scripts', 'fixtures', 'links');
const fixtureUrls = (name) => read(join(linkFixtures, name)).split(/\r?\n/).map((l) => l.trim()).filter((l) => l && !l.startsWith('#'));
for (const href of fixtureUrls('pass-links.txt')) {
  const url = new URL(href);
  if (!allowedExternal(url) || repoIssue(url)) errors.push(`Link self-test: scripts/fixtures/links/pass-links.txt: ${href} should be allowed`);
}
for (const href of fixtureUrls('fail-links.txt')) {
  const url = new URL(href);
  if (allowedExternal(url) && !repoIssue(url)) errors.push(`Link self-test: scripts/fixtures/links/fail-links.txt: ${href} should be rejected`);
}
for (const item of Object.values(learn)) {
  if (item.kind === 'sample' && new URL(item.url).hostname === 'github.com' && !isMicrosoftSample(item.url)) errors.push(`learn.json: sample ${item.url} is outside scripts/microsoft-samples.mjs`);
}
if (!Object.values(goDeeper).flat().some((e) => e.kind === 'sample' && isMicrosoftSample(learn[e.id]?.url ?? ''))) errors.push('src/data/godeeper.json places no Microsoft sample; run node scripts/sync-data.mjs');

function checkLink(href, page) {
  const url = new URL(href, origin + page);
  if (url.origin === origin && url.pathname.startsWith(prefix)) {
    internal.push({ page, pathname: url.pathname, hash: url.hash });
    if (url.pathname !== page && !page.endsWith('.json')) (linkedFrom.get(url.pathname) ?? linkedFrom.set(url.pathname, new Set()).get(url.pathname)).add(page);
    return;
  }
  if (url.protocol !== 'https:' || url.username || url.password || !allowedExternal(url)) {
    errors.push(`${page}: unapproved link: ${href}`);
    return;
  }
  url.hash = '';
  external.add(url.href);
}

// no Preview or GA tag, badge, chip or release-status note renders anywhere. Status may stay in the
// data files. Each allowlist entry is an exact phrase that is removed from one built file before the check:
// model lifecycle facts, feature-flag registration steps and the quoted approval-policy lesson are carve-outs.
const lessonQuote = 'We cannot build on preview, and a GA feature without private networking still does not work for us.';
const statusAllow = {
  [`${prefix}production/model-lifecycle/`]: [lessonQuote],
  'fixtures/pass-approval-quote.html': [lessonQuote],
};
const statusClasses = [
  [/class="[^"]*\bchip\s+(?:preview|ga)\b/i, 'a Preview or GA chip'],
  [/\blearn-label\b/, 'a learn-label status element'],
  [/\bdata-release-scope\b/, 'a release-scope note'],
];
const statusWords = [
  [/\((?:public |limited )?preview\)/i, '"(preview)"'],
  [/\b(?:is|are|in|remains?) (?:public |limited )?preview\b/i, '"in preview" or "is preview"'],
  [/\b(?:public|limited) preview\b/i, '"public preview" or "limited preview"'],
  [/\bpreview (?:features?|capabilit\w*|services?|models?|access|part|lanes?|packages?|APIs?)\b/i, 'a feature labelled preview'],
  [/\bGA\b/, '"GA"'],
  [/\bgenerally available\b|\bgeneral availability\b/i, '"generally available"'],
];
// "field" jargon is checked with the same text, attributes and search index as the status words.
const fieldJargon = /\bfield[- ](?:guides?|hubs?|work|tested|patterns?|notes?|teams?|engineers?|sellers?)\b|\b(?:from|in) the field\b/i;
const badgeText = /^(?:(?:public |limited )?preview|GA|generally available)$/i;
function statusIssues(html, key, kind = 'html') {
  const found = [];
  let text;
  if (kind === 'json') {
    text = JSON.stringify(JSON.parse(html), (k, v) => v).replace(/[{}[\]",:]+/g, ' ');
  } else {
    for (const [pattern, label] of statusClasses) if (pattern.test(html)) found.push(label);
    const { document } = parseHTML(html);
    for (const node of document.querySelectorAll('script, style')) node.remove();
    for (const el of document.querySelectorAll('*')) {
      if (!el.children.length && badgeText.test((el.textContent ?? '').trim())) found.push(`badge text "${el.textContent.trim()}"`);
    }
    const attrs = [...document.querySelectorAll('[alt],[aria-label],[title],meta[content]')].map((el) => ['alt', 'aria-label', 'title', 'content'].map((a) => el.getAttribute(a) ?? '').join(' '));
    text = [document.documentElement?.textContent ?? '', ...attrs].join(' ');
  }
  text = text.replace(/\s+/g, ' ');
  for (const phrase of statusAllow[key] ?? []) text = text.split(phrase).join(' ');
  for (const [pattern, label] of statusWords) {
    const m = text.match(pattern);
    if (m) found.push(`${label} in "...${text.slice(Math.max(0, m.index - 40), m.index + m[0].length + 40).trim()}..."`);
  }
  const f = text.match(fieldJargon);
  if (f) found.push(`field jargon "${f[0]}" in "...${text.slice(Math.max(0, f.index - 40), f.index + f[0].length + 40).trim()}..."`);
  return found;
}
// Self-test: every fail-* fixture must be flagged and every pass-* fixture must pass.
const fixtureDir = join('scripts', 'fixtures');
const fixtures = readdirSync(fixtureDir).filter((name) => /^(?:fail|pass)-.+\.html$/.test(name));
if (!fixtures.some((n) => n.startsWith('fail-')) || !fixtures.some((n) => n.startsWith('pass-'))) errors.push('Release-status fixtures are missing from scripts/fixtures');
for (const name of fixtures) {
  const issues = statusIssues(read(join(fixtureDir, name)), `fixtures/${name}`);
  if (name.startsWith('fail-') && !issues.length) errors.push(`Release-status self-test: scripts/fixtures/${name} should be flagged but passed`);
  if (name.startsWith('pass-') && issues.length) errors.push(`Release-status self-test: scripts/fixtures/${name} should pass: ${issues.join('; ')}`);
}

// "Go deeper": at least 3 entries mixing at least 2 kinds, each a verified source in learn.json, and
// blog entries carry their post date. scripts/fixtures/godeeper/ holds the self-test pages.
const deeperKinds = new Set(['docs', 'blog', 'architecture', 'training', 'sample']);
function goDeeperIssues(document) {
  const found = [];
  const seen = new Set([...document.querySelectorAll('.ref-list a[href]')].map((a) => sourceKey(a.getAttribute('href'))));
  for (const section of document.querySelectorAll('section.go-deeper')) {
    const items = [...section.querySelectorAll('li[data-kind]')];
    const kindsSeen = new Set(items.map((li) => li.getAttribute('data-kind')));
    if (items.length < 3) found.push(`Go deeper has ${items.length} entries, needs at least 3`);
    if (kindsSeen.size < 2) found.push('Go deeper needs at least 2 kinds');
    for (const li of items) {
      const kind = li.getAttribute('data-kind');
      const href = li.querySelector('a[href]')?.getAttribute('href') ?? '';
      const source = sourceKey(href);
      if (seen.has(source)) found.push('Go deeper repeats a reference or another entry: ' + href);
      seen.add(source);
      if (!deeperKinds.has(kind)) found.push(`Go deeper entry has unknown kind ${kind}`);
      let key = '';
      try { const u = new URL(href); key = u.origin + u.pathname; } catch { /* reported below */ }
      if (!learnByUrl.has(key)) found.push(`Go deeper links a source that isn't verified: ${href}`);
      if (kind === 'blog' && !/posted \d{4}-\d{2}-\d{2}/.test(li.textContent)) found.push(`Go deeper blog entry without a post date: ${href}`);
    }
  }
  return found;
}
const deeperFixtures = join('scripts', 'fixtures', 'godeeper');
const deeperNames = readdirSync(deeperFixtures).filter((name) => /^(?:fail|pass)-.+\.html$/.test(name));
if (!deeperNames.some((n) => n.startsWith('fail-')) || !deeperNames.some((n) => n.startsWith('pass-'))) errors.push('Go deeper fixtures are missing from scripts/fixtures/godeeper');
for (const name of deeperNames) {
  const issues = goDeeperIssues(parseHTML(read(join(deeperFixtures, name))).document);
  if (name.startsWith('fail-') && !issues.length) errors.push(`Go deeper self-test: scripts/fixtures/godeeper/${name} should be flagged but passed`);
  if (name.startsWith('pass-') && issues.length) errors.push(`Go deeper self-test: scripts/fixtures/godeeper/${name} should pass: ${issues.join('; ')}`);
}
// A link already cited under another ID or fragment must never return via a fallback.
{
  const docs = (id) => ({ id, kind: 'docs' });
  const ranked = {
    'topic/detail/': [docs('cited#section'), docs('first'), docs('first/?lang=en')],
    'topic/': [docs('second'), docs('third'), docs('fourth'), docs('fifth')],
    '': [docs('cited'), { id: 'course', kind: 'training' }],
  };
  const selected = deeperFor(ranked, 'topic/detail/', ['reference'], (id) => id === 'reference' ? 'cited/' : id);
  if (selected.map((entry) => entry.id).join(',') !== 'first,second,third,fourth,course') {
    errors.push('Go deeper self-test failed to remove duplicates or preserve a second kind via fallback');
  }
  const example = parseHTML(read(join(deeperFixtures, deeperNames.find((name) => name.startsWith('pass-'))))).document;
  const first = example.querySelector('.go-deeper li');
  first.after(first.cloneNode(true));
  if (!goDeeperIssues(example).some((issue) => issue.includes('repeats a reference'))) {
    errors.push('Go deeper self-test allowed a repeated URL');
  }
}
const deeperRoutes = new Set(Object.keys(goDeeper).map((route) => prefix + route));
// a new one-file use case or workshop has no list of its own, so check from the content files that the list it
// gets (src/lib/godeeper.ts: its own, else its nearest parent route's) has at least 3 entries of 2 kinds.
function deeperListIssues(route) {
  const list = deeperFor(goDeeper, route);
  const found = [];
  if (list.length < 3) found.push(`Go deeper for ${route} resolves to ${list.length} entries, needs at least 3`);
  if (new Set(list.map((e) => e.kind)).size < 2) found.push(`Go deeper for ${route} needs at least 2 kinds`);
  return found;
}
for (const [dir, section] of [['usecases', 'use-cases'], ['workshops', 'workshops']]) {
  for (const name of readdirSync(join('src', 'content', dir)).filter((n) => /\.mdx?$/.test(n))) {
    for (const issue of deeperListIssues(`${section}/${name.replace(/\.mdx?$/, '')}/`)) errors.push(issue);
  }
}

// Citations (every page renders References, About included). A content page needs at least one References
// entry; every entry is cited on the page and every citation has an entry; and each element marked data-cited (a guide
// step, a pillar "What works" step) carries at least one citation. scripts/fixtures/citations/ holds the self-tests.
// a content page also lists at least 2 distinct Microsoft sources (learn.json pages that aren't public
// frameworks such as OWASP or MITRE ATLAS), and References is numbered by first use: the order in which the page body
// first cites each entry is exactly the listed order.
function citationIssues(document, contentPage = true) {
  const found = [];
  const listed = [...document.querySelectorAll('.ref-list li[id^="ref-"]')].map((li) => li.id);
  const cited = new Set([...document.querySelectorAll('a[href^="#ref-"]')].map((a) => a.getAttribute('href').slice(1)));
  if (contentPage && !listed.length) found.push('has no References entries; every content page cites its sources');
  if (contentPage && listed.length) {
    const microsoft = new Set();
    for (const li of document.querySelectorAll('.ref-list li[id^="ref-"]')) {
      const href = li.querySelector('a[href]')?.getAttribute('href') ?? '';
      let key = '';
      try { const u = new URL(href); key = u.origin + u.pathname; } catch { /* not a source URL */ }
      const source = learnByUrl.get(key);
      if (source && source.kind !== 'framework') microsoft.add(key);
    }
    if (microsoft.size < 2) found.push(`References lists ${microsoft.size} distinct Microsoft source(s); at least 2 are needed (public frameworks don't count)`);
  }
  const firstUse = [...new Set([...document.querySelectorAll('a[href^="#ref-"]')].filter((a) => !a.closest('.ref-list')).map((a) => a.getAttribute('href').slice(1)))];
  const mismatch = listed.findIndex((id, i) => firstUse[i] !== id);
  if (mismatch !== -1 && firstUse.length === listed.length) found.push(`References isn't in first-use order: entry ${mismatch + 1} is ${listed[mismatch]} but the page first cites ${firstUse[mismatch]} there`);
  for (const id of listed) if (!cited.has(id)) found.push(`${id} is in References but nothing cites it`);
  for (const id of cited) if (!listed.includes(id)) found.push(`cites #${id}, which isn't in References`);
  for (const el of document.querySelectorAll('[data-cited]')) {
    if (!el.querySelector('a[href^="#ref-"]')) found.push(`step without a source: "${el.textContent.trim().slice(0, 60)}"`);
  }
  return found;
}
const citeFixtures = join('scripts', 'fixtures', 'citations');
const citeNames = readdirSync(citeFixtures).filter((name) => /^(?:fail|pass)-.+\.html$/.test(name));
if (!citeNames.some((n) => n.startsWith('fail-')) || !citeNames.some((n) => n.startsWith('pass-'))) errors.push('Citation fixtures are missing from scripts/fixtures/citations');
for (const name of citeNames) {
  const issues = citationIssues(parseHTML(read(join(citeFixtures, name))).document);
  if (name.startsWith('fail-') && !issues.length) errors.push(`Citation self-test: scripts/fixtures/citations/${name} should be flagged but passed`);
  if (name.startsWith('pass-') && issues.length) errors.push(`Citation self-test: scripts/fixtures/citations/${name} should pass: ${issues.join('; ')}`);
}
// At entry level: every entry in every content collection (glossary term, changelog entry, FAQ answer,
// production practice, lesson from FSI teams, use case, workshop, sample, maturity path, post, guide, pillar and FinOps,
// security and governance topic) cites at least 2 distinct Microsoft sources; frameworks and repeats don't count, and
// GH:<repo> flow citations are repositories, not sources. There are no exemptions. The Zod schemas in
// src/content.config.ts enforce the same rule at build time.
function entrySourceIssues(entries, field, label) {
  return entries.flatMap((entry) => {
    const ids = (Array.isArray(entry[field]) ? entry[field] : []).filter((id) => !String(id).startsWith('GH:'));
    const unknown = ids.filter((id) => !Object.hasOwn(learn, id));
    if (unknown.length) return [`${label} ${entry.id}: unknown source ${unknown.join(', ')}`];
    const official = new Set(ids.filter((id) => learn[id].kind !== 'framework'));
    return official.size < 2 ? [`${label} ${entry.id}: ${field} lists ${official.size} distinct Microsoft source(s); at least 2 are needed`] : [];
  });
}
const frontMatter = (path) => parseYaml(/^---\r?\n([\s\S]*?)\r?\n---/.exec(read(path))?.[1] ?? '') ?? {};
const mdEntries = (dir) => readdirSync(join('src', 'content', dir)).filter((n) => /\.mdx?$/.test(n)).map((n) => ({ id: n.replace(/\.mdx?$/, ''), ...frontMatter(join('src', 'content', dir, n)) }));
// Use case and workshop pages cite their flow steps (src/data/flows/usecases.ts or the entry's own `flow`) and, for a
// use case, the sources of its "How we built it" steps.
const flowSources = (flows) => flows.filter(Boolean).flatMap((f) => f.steps.flatMap((s) => s.refs));
const usecaseEntries = mdEntries('usecases').map((u) => ({ id: u.id, refs: [...flowSources(useCaseFlows[u.id] ?? [u.flow]), ...(u.built ?? []).flatMap((b) => b.learn ?? [])] }));
const workshopEntries = mdEntries('workshops').map((w) => ({ id: w.id, refs: flowSources([workshopFlows[w.id] ?? w.flow]) }));
const entryCollections = [
  ['glossary.json', 'learn', JSON.parse(read(join('src', 'content', 'glossary.json'))), 'glossary'],
  ['changelog.json', 'sources', JSON.parse(read(join('src', 'content', 'changelog.json'))), 'changelog'],
  ['faq.json', 'learn', JSON.parse(read(join('src', 'content', 'faq.json'))), 'faq'],
  ['practices', 'learn', mdEntries('practices'), 'practices'],
  ['patterns', 'learn', mdEntries('patterns'), 'patterns'],
  ['use case', 'refs', usecaseEntries, 'usecases'],
  ['workshop', 'refs', workshopEntries, 'workshops'],
  ['sample', 'sources', mdEntries('samples'), 'samples'],
  ['path', 'sources', mdEntries('paths'), 'paths'],
  ['post', 'sources', mdEntries('writing'), 'writing'],
  ['guide', 'learn', mdEntries('guides'), 'guides'],
  ['pillar', 'learn', mdEntries('pillars'), 'pillars'],
  ['FinOps topic', 'refs', mdEntries('finops'), 'finops'],
  ['security topic', 'refs', mdEntries('security'), 'security'],
  ['governance topic', 'refs', mdEntries('governance'), 'governance'],
];
for (const [label, field, entries] of entryCollections) {
  for (const issue of entrySourceIssues(entries, field, label)) errors.push(issue);
}
// Every content collection must be in the list above, so a new collection can't skip the rule.
const configCollections = /export const collections = \{([^}]*)\}/.exec(read(join('src', 'content.config.ts')))?.[1].split(',').map((s) => s.trim()).filter(Boolean) ?? [];
for (const c of configCollections) if (!entryCollections.some(([, , , key]) => key === c)) errors.push(`Entry-source rule: content collection ${c} is not checked`);
// Fixtures: fail-<collection>-*.json / pass-<collection>-*.json hold entries in that collection's shape; files without a
// collection prefix are glossary-shaped. Each collection needs failing fixtures (no sources, one source, a repeat,
// frameworks only) so the rule can't quietly stop applying to it.
const entryFields = Object.fromEntries(entryCollections.map(([, field, , collection]) => [collection, field]));
const entryFixtures = join('scripts', 'fixtures', 'entries');
const entryNames = readdirSync(entryFixtures).filter((name) => /^(?:fail|pass)-.+\.json$/.test(name));
if (!entryNames.some((n) => n.startsWith('fail-')) || !entryNames.some((n) => n.startsWith('pass-'))) errors.push('Entry-source fixtures are missing from scripts/fixtures/entries');
for (const collection of Object.keys(entryFields)) {
  const cases = entryNames.filter((n) => n.startsWith(`fail-${collection}-`)).map((n) => n.replace(`fail-${collection}-`, ''));
  for (const need of ['empty', 'one', 'duplicate', 'frameworks']) if (!cases.some((c) => c.startsWith(need))) errors.push(`Entry-source fixtures: scripts/fixtures/entries/fail-${collection}-${need}*.json is missing`);
  if (!entryNames.some((n) => n.startsWith(`pass-${collection}-`))) errors.push(`Entry-source fixtures: scripts/fixtures/entries/pass-${collection}-*.json is missing`);
}
for (const name of entryNames) {
  const collection = Object.keys(entryFields).find((c) => name.startsWith(`fail-${c}-`) || name.startsWith(`pass-${c}-`)) ?? 'glossary';
  const issues = entrySourceIssues(JSON.parse(read(join(entryFixtures, name))), entryFields[collection], name);
  if (name.startsWith('fail-') && !issues.length) errors.push(`Entry-source self-test: scripts/fixtures/entries/${name} should be flagged but passed`);
  if (name.startsWith('pass-') && issues.length) errors.push(`Entry-source self-test: scripts/fixtures/entries/${name} should pass: ${issues.join('; ')}`);
}
// FinOps task-to-guide map: every row of the /finops/ lifecycle table matches
// src/data/finops-tasks.ts on task, product location and guides together, and each guide's References entry links the
// learn.json page for that ID. scripts/fixtures/finops/ holds the self-tests (a swapped-guide page must fail).
const clean = (el) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
function finopsTaskIssues(document) {
  const found = [];
  const table = document.querySelector('[aria-label="FinOps lifecycle on Foundry"] table');
  if (!table) return ['has no FinOps lifecycle table'];
  const rows = [...table.querySelectorAll('tbody tr')];
  if (rows.length !== finopsTasks.length) found.push(`lifecycle table has ${rows.length} rows, the task map has ${finopsTasks.length}`);
  for (const t of finopsTasks) {
    const matches = rows.filter((tr) => clean(tr.querySelector('td[data-label="Task"]')) === t.task);
    if (matches.length !== 1) { found.push(`task "${t.task}" appears ${matches.length} times in the lifecycle table`); continue; }
    const [tr] = matches;
    if (tr.hasAttribute('data-task') && tr.getAttribute('data-task') !== t.id) found.push(`task "${t.task}" is marked ${tr.getAttribute('data-task')}, the map says ${t.id}`);
    if (clean(tr.querySelector('td[data-label="Where"]')) !== t.where) found.push(`task "${t.task}" lives in "${t.where}", the table says "${clean(tr.querySelector('td[data-label="Where"]'))}"`);
    const cited = [...tr.querySelectorAll('a[href^="#ref-"]')].map((a) => a.getAttribute('href').slice(5)).filter((id) => id !== 'H2').sort();
    if (cited.join() !== [...t.guides].sort().join()) found.push(`task "${t.task}" cites ${cited.join(', ') || 'no guide'}, the map says ${t.guides.join(', ')}`);
    for (const id of t.guides) {
      const href = document.querySelector(`.ref-list li[id="ref-${id}"] a[href]`)?.getAttribute('href');
      if (href && learn[id] && href.split('#')[0] !== learn[id].url.split('#')[0]) found.push(`reference ${id} links ${href}, not the ${id} page`);
    }
  }
  return found;
}
const finopsFixtures = join('scripts', 'fixtures', 'finops');
const finopsNames = readdirSync(finopsFixtures).filter((name) => /^(?:fail|pass)-.+\.html$/.test(name));
if (!finopsNames.some((n) => n.startsWith('fail-')) || !finopsNames.some((n) => n.startsWith('pass-'))) errors.push('FinOps task map fixtures are missing from scripts/fixtures/finops');
for (const name of finopsNames) {
  const issues = finopsTaskIssues(parseHTML(read(join(finopsFixtures, name))).document);
  if (name.startsWith('fail-') && !issues.length) errors.push(`FinOps task map self-test: scripts/fixtures/finops/${name} should be flagged but passed`);
  if (name.startsWith('pass-') && issues.length) errors.push(`FinOps task map self-test: scripts/fixtures/finops/${name} should pass: ${issues.join('; ')}`);
}
let deeperPages = 0;
// Diagram inventory (brief/tasks/v3-additions.md section A, items 1 to 17, plus the use case pairs): route -> minimum
// FlowDiagram count. Items 18 and 19 (every use case and workshop page) are checked per page below.
const requiredFlows = {
  'start/': 1, 'production/': 1, 'production/security/': 1, 'production/security/identity/': 1,
  'production/security/networking/': 1, 'production/security/data-protection/': 1, 'production/security/guardrails/': 1,
  'production/security/tools-actions/': 1, 'production/security/threats/': 1, 'production/governance/': 1,
  'production/governance/model-risk/': 1, 'production/governance/policy-and-protection/': 1,
  'production/governance/compliance-evidence/': 1, 'production/governance/review-pack/': 1, 'production/evaluation-quality/': 1, 'production/observability-operations/': 1,
  'production/model-lifecycle/': 1, 'finops/': 1, 'finops/control/': 1, 'finops/optimize/': 1,
  'use-cases/advisor-assistant/': 2, 'use-cases/agent-assisted-payments/': 2, 'use-cases/benefits-benchmarking/': 2,
};
const flowCounts = new Map();

const index = JSON.parse(read(join('dist', 'search-index.json')));
for (const issue of statusIssues(read(join('dist', 'search-index.json')), `${prefix}search-index.json`, 'json')) errors.push(`${prefix}search-index.json: release status: ${issue}`);
const indexed = new Set();
for (const item of index) {
  if (indexed.has(item.href)) errors.push(`Duplicate search destination: ${item.href}`);
  indexed.add(item.href);
  checkLink(item.href, `${prefix}search-index.json`);
}
const kinds = new Set(index.map((item) => item.kind));
for (const kind of ['Page', 'Workshop', 'Sample', 'Use case', 'Production pillar', 'Practice', 'Lessons from FSI teams', 'Implementation guide', 'Path', 'Writing', 'Glossary', 'FAQ', 'Changelog']) {
  if (!kinds.has(kind)) errors.push(`Search index has no ${kind} entries`);
}

for (const entry of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  if (/social\.png$/.test(path) || /[\\/]repos[\\/].+\.(png|webp)$/.test(path)) continue;
  if (!/\.(html|js|json|css|xml|svg|txt)$/.test(path)) {
    errors.push(`Review unexpected public file: ${path}`);
    continue;
  }
  const content = read(path);
  for (const issue of forbiddenIssues(content, path)) errors.push(`${path}: contains ${issue}`);
  if (!path.endsWith('.html')) continue;
  const page = prefix + relative('dist', path).split(sep).join('/').replace(/index\.html$/, '');
  const { document } = parseHTML(content);
  const ids = new Set();
  for (const node of document.querySelectorAll('[id]')) {
    if (ids.has(node.id)) errors.push(`${page}: duplicate HTML id ${node.id}`);
    ids.add(node.id);
  }
  anchors.set(page, ids);
  for (const issue of statusIssues(content, page)) errors.push(`${page}: release status: ${issue}`);
  if (!document.title || document.querySelectorAll('main h1').length !== 1 || !document.querySelector('meta[name="description"]')) {
    errors.push(`${page}: needs a title, exactly one h1 and a description`);
  }
  // A redirect page refreshes at once, points its canonical and a visible link at the target, is
  // noindex, and is not a route: it needs no search entry or inbound link, and nothing may link to it.
  const refresh = document.querySelector('meta[http-equiv="refresh"]')?.getAttribute('content');
  const redirectTo = refresh && new URL(refresh.replace(/^0;\s*url=/i, ''), origin + page).href;
  if (refresh) {
    redirects.add(page);
    if (!/^0;\s*url=/i.test(refresh)) errors.push(`${page}: redirect must refresh after 0 seconds`);
    if (document.querySelector('meta[name="robots"]')?.getAttribute('content') !== 'noindex') errors.push(`${page}: redirect page must be noindex`);
    const visible = document.querySelector('main a[data-redirect-target]')?.getAttribute('href');
    if (!visible || new URL(visible, origin + page).href !== redirectTo) errors.push(`${page}: redirect page needs a visible link to ${redirectTo}`);
  }
  const canonical = document.querySelector('link[rel=canonical]')?.getAttribute('href');
  if (canonical !== (redirectTo || origin + page)) errors.push(`${page}: unexpected canonical URL: ${canonical}`);
  for (const el of document.querySelectorAll('a[href],link[rel=stylesheet],link[rel=icon],script[src],img[src],meta[property="og:image"]')) {
    checkLink(el.getAttribute('href') ?? el.getAttribute('src') ?? el.getAttribute('content'), page);
  }
  for (const img of document.querySelectorAll('img')) if (!img.hasAttribute('alt')) errors.push(`${page}: image without alt text`);
  // Running flow diagrams: the step list is the text equivalent, so each needs four or more cited
  // steps, one lit node per step, the three controls and a live caption.
  for (const fig of document.querySelectorAll('[data-flow]')) {
    const name = `${page}: flow ${fig.getAttribute('data-flow')}`;
    const steps = fig.querySelectorAll('.flow-steps > li');
    if (steps.length < 4) errors.push(`${name} needs at least 4 steps in its list`);
    for (const li of steps) if (!li.querySelector('a[href^="#ref-"]')) errors.push(`${name}: step "${li.textContent.trim().slice(0, 40)}" has no source`);
    if (fig.querySelectorAll('.flow-node[data-step]').length !== steps.length) errors.push(`${name}: steps and lit nodes differ`);
    for (const action of ['replay', 'prev', 'next']) if (!fig.querySelector(`button[data-flow-action="${action}"]`)) errors.push(`${name}: missing ${action} control`);
    if (fig.querySelector('.flow-caption')?.getAttribute('aria-live') !== 'polite') errors.push(`${name}: caption must be aria-live="polite"`);
  }
  // Diagrams 18 and 19 (v3-additions section A): every use case and workshop page shows how it works, from the
  // src/data/flows/usecases.ts registry or the `flow` in the entry's own front matter (tests/contribution.check.mjs).
  if (!refresh && /\/(use-cases|workshops)\/[^/]+\/$/.test(page) && !document.querySelector('[data-flow]')) errors.push(`${page}: use case and workshop pages need a flow diagram`);
  if (!refresh) flowCounts.set(page, document.querySelectorAll('figure[data-flow]').length);
  for (const issue of citationIssues(document, !refresh && !page.endsWith('404.html'))) errors.push(`${page}: ${issue}`);
  for (const issue of goDeeperIssues(document)) errors.push(`${page}: ${issue}`);
  if (page === `${prefix}finops/`) for (const issue of finopsTaskIssues(document)) errors.push(`${page}: FinOps task map: ${issue}`);
  // every content page renders Go deeper (its own list or its parent route's), not only the mapped routes.
  if (document.querySelector('section.go-deeper')) deeperPages++;
  else if (!refresh && !page.endsWith('404.html')) errors.push(`${page}: has no Go deeper section; every content page needs at least 3 entries of 2 kinds${deeperRoutes.has(page) ? ' (src/data/godeeper.json has a list for it)' : ''}`);
  if (!page.endsWith('404.html') && !refresh) routes.add(page);
  for (const a of document.querySelectorAll('main a[href]')) {
    const url = new URL(a.getAttribute('href'), origin + page);
    const repoProblem = repoIssue(url);
    if (repoProblem) errors.push(`${page}: ${repoProblem}`);
    const source = officialHosts.has(url.hostname) ? learnByUrl.get(url.origin + url.pathname) : undefined;
    // Archived pages describe retired features: never cite them as current guidance.
    if (source?.kind === 'archived') errors.push(`${page}: cites an archived (retired) source: ${url.pathname}`);
    if (source?.retirement && !a.closest('[data-retirement]')) errors.push(`${page}: cites ${url.pathname} without its retirement notice`);
  }
}

for (const [route, min] of Object.entries(requiredFlows)) {
  const count = flowCounts.get(prefix + route) ?? 0;
  if (count < min) errors.push(`${prefix}${route}: diagram inventory needs ${min} flow diagram(s), found ${count}`);
}
const diagramTotal = [...flowCounts.values()].reduce((a, b) => a + b, 0);
if ([...flowCounts.values()].filter(Boolean).length < 19) errors.push(`diagram inventory: only ${[...flowCounts.values()].filter(Boolean).length} pages have a flow diagram; v3-additions section A lists at least 19 diagrams`);
if (diagramTotal < 19) errors.push(`diagram inventory: ${diagramTotal} flow diagrams in the build, at least 19 required`);
for (const { page, pathname } of internal) if (redirects.has(pathname) && page !== pathname) errors.push(`${page}: links the redirect page ${pathname}; link its target instead`);
if (existsSync('dist/sitemap-0.xml')) for (const r of redirects) if (read('dist/sitemap-0.xml').includes(`<loc>${origin}${r}</loc>`)) errors.push(`${r}: redirect page is in the sitemap`);
for (const { page, pathname, hash } of internal) {
  const known = pathname.endsWith('/') ? anchors.has(pathname) : existsSync(join('dist', pathname.slice(prefix.length)));
  if (!known) errors.push(`${page}: missing target ${pathname}`);
  else if (hash && !anchors.get(pathname)?.has(decodeURIComponent(hash.slice(1)))) errors.push(`${page}: missing section ${pathname}${hash}`);
}
if (!anchors.has(prefix) || !existsSync('dist/sitemap-index.xml')) errors.push('Missing home page or sitemap');
// Every route must be findable: a search destination and linked from at least one other page.
const destinations = new Set([...indexed].map((href) => new URL(href, origin).pathname));
for (const route of routes) {
  if (!destinations.has(route)) errors.push(`${route}: not a search destination`);
  if (route !== prefix && !linkedFrom.has(route)) errors.push(`${route}: no inbound link from another page`);
}

// When the research files are present (local runs), the committed snapshots must match them.
if (['brief/learn-sources.json', 'brief/learn-sources.md', 'brief/catalog.json'].some((f) => existsSync(f))) {
  const sync = spawnSync(process.execPath, ['scripts/sync-data.mjs', '--check'], { encoding: 'utf8' });
  if (sync.status !== 0) errors.push(sync.stderr.trim() || 'scripts/sync-data.mjs --check failed');
}

// Repository images: every /repos/ image a built page references must exist in public/repos/.
const walkHtml = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkHtml(join(dir, e.name)) : e.name.endsWith('.html') ? [join(dir, e.name)] : []));
if (existsSync('dist')) {
  for (const page of walkHtml('dist')) {
    for (const m of read(page).matchAll(/(?:src|href)="([^"]*\/repos\/[^"#?]+)"/g)) {
      const path = m[1].replace(/^https?:\/\/[^/]+/, '');
      if (!path.startsWith(prefix)) continue;
      if (!existsSync(join('public', path.slice(prefix.length)))) errors.push(`${relative('dist', page)}: missing repository image ${path}`);
    }
  }
}
// The social card must stay 1200x630 (PNG IHDR width and height at bytes 16 to 23).
if (!existsSync('public/social.png')) errors.push('public/social.png is missing');
else {
  const png = readFileSync('public/social.png');
  const [w, h] = [png.readUInt32BE(16), png.readUInt32BE(20)];
  if (png.toString('ascii', 1, 4) !== 'PNG' || w !== 1200 || h !== 630) errors.push(`public/social.png must be a 1200x630 PNG, found ${w}x${h}`);
}

// Source coverage checklist: every S, T, U, V, X and Y source is cited where mapped or has a reason.
for (const issue of sourceCoverageIssues('dist', learn, loadCoverage(join('src', 'data', 'source-coverage.ts')))) errors.push(`source coverage: ${issue}`);
const coverageSelfTest = spawnSync(process.execPath, [join('scripts', 'fixtures', 'source-coverage', 'check.mjs')], { encoding: 'utf8' });
if (coverageSelfTest.status !== 0) errors.push(`source coverage self-test failed: ${(coverageSelfTest.stdout + coverageSelfTest.stderr).trim()}`);

if (process.argv.includes('--external') && !errors.length) {
  const pending = [...external];
  async function next() {
    while (pending.length) {
      const url = pending.pop();
      try {
        const response = await fetch(url, { redirect: 'follow', signal: AbortSignal.timeout(20000) });
        await response.body?.cancel();
        if (!response.ok) errors.push(`${response.status}: ${url}`);
      } catch (error) {
        errors.push(`${url}: ${error.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, next));
}
if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${anchors.size} pages, ${index.length} search entries across ${kinds.size} content types. ${external.size} external destinations ${process.argv.includes('--external') ? 'reachable' : 'allowlisted'}. ${deeperPages} pages with Go deeper.`);
}
