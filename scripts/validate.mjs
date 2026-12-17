import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { parseHTML } from 'linkedom';
import { cases, sectors } from '../src/data/cases.ts';
import sources from '../src/data/sources.json' with { type: 'json' };

const origin = 'https://dhangerkapil.github.io';
const prefix = '/ai-for-fsi/';
const text = (path) => readFileSync(path, 'utf8');
const errors = [];
const anchors = new Map();
const internal = [];
const external = new Set();
const resourceTargets = new Map();
const indexed = new Set();
const excluded = Object.keys(sources).filter((id) => sources[id].exclude);
const official = new Set(['learn.microsoft.com', 'www.fincen.gov', 'www.dtcc.com', 'www.fca.org.uk']);
const projectLinks = new Set([
  'https://github.com/dhangerkapil/ai-for-fsi',
  'https://github.com/dhangerkapil/ai-for-fsi/blob/main/RESEARCH.md',
  'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection',
]);
const ids = new Set();

for (const item of cases) {
  if (ids.has(item.id) || !/^[a-z][a-z0-9-]*$/.test(item.id)) errors.push(`Invalid or repeated case ID: ${item.id}`);
  ids.add(item.id);
  const changed = item.evidence.filter((line) => line.alternate !== undefined);
  if (changed.length !== 1 || !changed[0].alternate || changed[0].alternate === changed[0].value) {
    errors.push(`${item.id}: exactly one source line must change`);
  }
}
for (const id of Object.keys(sectors)) {
  if (!cases.some((item) => item.sector === id && item.id === id)) errors.push(`No default case for ${id}`);
}

function checkLink(href, page) {
  const url = new URL(href, origin + page);
  const { hostname, pathname, hash } = url;
  // The public labs share the Pages origin but live outside this project.
  if (url.origin === origin && pathname.startsWith(prefix) && !url.username && !url.password) {
    internal.push({ page, pathname, hash });
    return;
  }
  const [, owner, repo, mode, sha] = pathname.split('/');
  const pinned = hostname === 'github.com' && owner === 'dhangerkapil' && Object.hasOwn(sources, repo)
    && !sources[repo].exclude && mode === 'blob' && sha === sources[repo].revision;
  const lab = url.origin === origin && /^\/foundry-compute-finetuning\/labs\/lab03[a-d]$/.test(pathname)
    && Object.hasOwn(sources, owner) && !sources[owner].exclude;
  if (url.protocol !== 'https:' || url.username || url.password || !(official.has(hostname) || projectLinks.has(url.href) || pinned || lab)) {
    errors.push(`${page}: unapproved link: ${href}`);
    return;
  }
  url.hash = '';
  external.add(url.href);
}

for (const item of JSON.parse(text(join('dist', 'search-index.json')))) {
  if (indexed.has(item.href)) errors.push(`Duplicate search destination: ${item.href}`);
  indexed.add(item.href);
  checkLink(item.href, `${prefix}search-index.json`);
}

for (const entry of readdirSync('dist', { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  if (path === join('dist', 'social.png')) continue;
  if (!/\.(html|js|json|css|xml|svg|txt)$/.test(path)) {
    errors.push(`Review unexpected public file: ${path}`);
    continue;
  }
  const content = text(path);
  if (/(?:[A-Z]:\\+Users\\|\/Users\/|\.corp\.microsoft\.com|\.visualstudio\.com\/_packaging|\.onmicrosoft\.com|BEGIN [A-Z ]*PRIVATE KEY|\/subscriptions\/[a-f0-9-]{36}|localhost:\d+)/i.test(content)) {
    errors.push(`Review non-public data in ${path}`);
  }
  if (excluded.some((id) => content.includes(id))) errors.push(`Excluded source was bundled into ${path}`);
  if (!path.endsWith('.html')) continue;
  const page = prefix + relative('dist', path).split(sep).join('/').replace(/index\.html$/, '');
  const { document } = parseHTML(content);
  const sectionIds = new Set();
  for (const node of document.querySelectorAll('[id]')) {
    if (sectionIds.has(node.id)) errors.push(`${page}: duplicate HTML id ${node.id}`);
    sectionIds.add(node.id);
  }
  anchors.set(page, sectionIds);
  if (!document.title || !document.querySelector('main h1') || !document.querySelector('meta[name="description"]')) {
    errors.push(`${page}: missing title, heading or description`);
  }
  const canonical = document.querySelector('link[rel=canonical]')?.getAttribute('href');
  if (canonical !== origin + page) errors.push(`${page}: unexpected canonical URL: ${canonical}`);
  for (const el of document.querySelectorAll('a[href],link[rel=stylesheet],link[rel=icon],script[src],img[src],meta[property="og:image"]')) {
    checkLink(el.getAttribute('href') ?? el.getAttribute('src') ?? el.getAttribute('content'), page);
  }
  checkLink(document.querySelector('#search-dialog').getAttribute('data-index'), page);
  if (page !== prefix && document.querySelector('.case-file, .document-grid') && !indexed.has(page)) {
    errors.push(`${page}: missing search entry`);
  }
  const target = document.querySelector('#start a.primary')?.getAttribute('href');
  if (target) {
    if (resourceTargets.has(target)) errors.push(`${page}: duplicate exercise destination with ${resourceTargets.get(target)}`);
    resourceTargets.set(target, page);
  }
}

if (indexed.size !== ids.size + resourceTargets.size) errors.push('Search index does not match published cases and resources');
for (const { page, pathname, hash } of internal) {
  if (pathname.endsWith('/') ? !anchors.has(pathname) : !existsSync(join('dist', pathname.slice(prefix.length)))) {
    errors.push(`${page}: missing target ${pathname}`);
  } else if (hash && !anchors.get(pathname)?.has(decodeURIComponent(hash.slice(1)))) {
    errors.push(`${page}: missing section ${pathname}${hash}`);
  }
}
if (!anchors.has(prefix) || !existsSync('dist/sitemap-index.xml')) errors.push('Missing homepage or sitemap');

if (process.argv.includes('--external') && !errors.length) {
  const pending = [...external];
  async function checkNext() {
    while (pending.length) {
      const url = pending.pop();
      try {
        const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
        await response.body?.cancel();
        if (!response.ok) errors.push(`${response.status}: ${url}`);
      } catch (error) {
        errors.push(`${url}: ${error.message}`);
      }
    }
  }
  await Promise.all(Array.from({ length: 4 }, checkNext));
}
if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`${anchors.size} pages and ${cases.length} case files. ${external.size} external destinations ${process.argv.includes('--external') ? 'reachable' : 'allowlisted'}.`);
}
