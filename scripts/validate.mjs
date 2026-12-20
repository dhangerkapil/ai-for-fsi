import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseHTML } from 'linkedom';
import learn from '../src/data/learn.json' with { type: 'json' };
import catalog from '../src/data/catalog.json' with { type: 'json' };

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
const strictLearn = process.argv.includes('--strict-learn');
const warnings = [];
const linkedFrom = new Map();
const routes = new Set();
const learnByUrl = new Map(Object.values(learn).map((item) => [item.url.split('#')[0], item]));
// Microsoft hosts are allowed only for the exact pages recorded in src/data/learn.json (origin + path).
const officialHosts = new Set(['learn.microsoft.com', 'azure.microsoft.com', 'www.microsoft.com']);
const exact = new Set([
  'https://github.com/dhangerkapil',
  'https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/global-enterprise-multi-agent-systems-in-production-design-and-security-part-1/4564913',
  'https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/global-enterprise-multi-agent-systems-in-production-release-and-operations-part-/4564916',
]);
// Text that must never ship: internal record IDs, em dashes, local paths and secrets.
const forbidden = [
  [/\bC-(?:F|RA)-\d+\b/, 'internal challenge record ID'],
  [/\u2014/, 'em dash'],
  [/(?:[A-Z]:\\+Users\\|\/Users\/|\.corp\.microsoft\.com|\.onmicrosoft\.com|BEGIN [A-Z ]*PRIVATE KEY|\/subscriptions\/[a-f0-9-]{36}|localhost:\d+)/i, 'non-public data'],
];

function allowedExternal(url) {
  if (exact.has(url.href)) return true;
  if (officialHosts.has(url.hostname)) return learnByUrl.has(url.origin + url.pathname);
  const [, owner, repo] = url.pathname.split('/');
  if (url.hostname === 'github.com') return owner === 'dhangerkapil' && (!repo || linkable.has(repo));
  if (url.hostname === 'dhangerkapil.github.io') return linkable.has(owner);
  return false;
}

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

const index = JSON.parse(read(join('dist', 'search-index.json')));
const indexed = new Set();
for (const item of index) {
  if (indexed.has(item.href)) errors.push(`Duplicate search destination: ${item.href}`);
  indexed.add(item.href);
  checkLink(item.href, `${prefix}search-index.json`);
}
const kinds = new Set(index.map((item) => item.kind));
for (const kind of ['Page', 'Workshop', 'Sample', 'Use case', 'Production pillar', 'Practice', 'Seen in the field', 'Field guide', 'Path', 'Writing', 'Glossary', 'FAQ', 'Changelog']) {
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
  for (const [pattern, label] of forbidden) {
    if (/\.(html|json|txt|xml)$/.test(path) || label === 'non-public data') {
      if (pattern.test(content)) errors.push(`${path}: contains ${label}`);
    }
  }
  if (!path.endsWith('.html')) continue;
  const page = prefix + relative('dist', path).split(sep).join('/').replace(/index\.html$/, '');
  const { document } = parseHTML(content);
  const ids = new Set();
  for (const node of document.querySelectorAll('[id]')) {
    if (ids.has(node.id)) errors.push(`${page}: duplicate HTML id ${node.id}`);
    ids.add(node.id);
  }
  anchors.set(page, ids);
  if (!document.title || document.querySelectorAll('main h1').length !== 1 || !document.querySelector('meta[name="description"]')) {
    errors.push(`${page}: needs a title, exactly one h1 and a description`);
  }
  const canonical = document.querySelector('link[rel=canonical]')?.getAttribute('href');
  if (canonical !== origin + page) errors.push(`${page}: unexpected canonical URL: ${canonical}`);
  for (const el of document.querySelectorAll('a[href],link[rel=stylesheet],link[rel=icon],script[src],img[src],meta[property="og:image"]')) {
    checkLink(el.getAttribute('href') ?? el.getAttribute('src') ?? el.getAttribute('content'), page);
  }
  for (const img of document.querySelectorAll('img')) if (!img.hasAttribute('alt')) errors.push(`${page}: image without alt text`);
  if (!page.endsWith('404.html')) routes.add(page);
  for (const a of document.querySelectorAll('main a[href]')) {
    const url = new URL(a.getAttribute('href'), origin + page);
    const [, owner, repo] = url.pathname.split('/');
    const name = url.hostname === 'github.com' ? repo : url.hostname === 'dhangerkapil.github.io' ? owner : undefined;
    if (name && name !== 'ai-for-fsi' && !linkable.has(name)) errors.push(`${page}: links a repository outside the allowlist: ${name}`);
    const source = officialHosts.has(url.hostname) ? learnByUrl.get(url.origin + url.pathname) : undefined;
    // Archived pages describe retired features: never cite them as current guidance.
    if (source?.kind === 'archived') errors.push(`${page}: cites an archived (retired) source: ${url.pathname}`);
    if (source?.retirement && !a.closest('[data-retirement]')) errors.push(`${page}: cites ${url.pathname} without its retirement notice`);
    // A Preview/GA label applies only to product documentation; training paths and architecture guidance carry none.
    if (source?.kind === 'product' && source.status === 'unknown') warnings.push(`${page}: cites a product page that carries no single Preview/GA label: ${url.pathname}`);
  }
}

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
const unknownLearn = new Set(warnings).size;
if (unknownLearn) {
  const message = `${unknownLearn} citations of product pages that carry no single Preview/GA label`;
  if (strictLearn) errors.push(`${message}:\n${[...new Set(warnings)].join('\n')}`);
  else console.warn(`Warning: ${message} (fails under --strict-learn).`);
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
  console.log(`${anchors.size} pages, ${index.length} search entries across ${kinds.size} content types. ${external.size} external destinations ${process.argv.includes('--external') ? 'reachable' : 'allowlisted'}.`);
}
