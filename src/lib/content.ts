import { getCollection, type CollectionEntry } from 'astro:content';
import learn from '../data/learn.json';
import catalog from '../data/catalog.json';
import { repoUrl } from '../data/taxonomy';
import { packRefs } from '../data/review-pack';
import { selfCheckRefs } from '../data/finops-selfcheck';
import { costRefs, roleRefs, workshopRefs } from '../data/workshop-refs';
import { hardRefs } from '../data/usecase-hard-refs';
import { url, movedPillars, pillarUrl } from './routes';
import type { SearchItem } from './search';

export type LearnId = keyof typeof learn;
export type LearnSource = { title: string; url: string; summary: string; status: 'ga' | 'preview' | 'unknown' | 'retired'; date: string | null; kind: 'product' | 'training' | 'guidance' | 'archived' | 'blog' | 'sample' | 'framework'; publisher: string; retirement?: string };
// "GH:<repo>" cites the public README of one of the allowlisted samples or workshops, for facts only that README states;
// "GH:<repo>/<path>" cites one file in that repository (for example docs/ARCHITECTURE.md), for facts that file states.
const allowlisted = new Set((catalog as { name: string }[]).map((r) => r.name));
export const learnLink = (id: string): LearnSource => {
  if (id.startsWith('GH:')) {
    const [repo, ...rest] = id.slice(3).split('/');
    if (!allowlisted.has(repo)) throw new Error(`${id}: not an allowlisted repository`);
    if (!rest.length) return { title: `${repo} README`, url: repoUrl(repo), summary: '', status: 'unknown', date: null, kind: 'sample', publisher: 'GitHub' };
    const path = rest.join('/');
    return { title: `${repo}: ${path}`, url: `${repoUrl(repo)}/blob/main/${path}`, summary: '', status: 'unknown', date: null, kind: 'sample', publisher: 'GitHub' };
  }
  const l = learn[id as LearnId] as LearnSource;
  if (!l) throw new Error(`${id}: unknown source ID`);
  return l;
};
// A page's References order: each ID numbered by its first citation, in render order.
export const firstUse = (...groups: string[][]) => [...new Set(groups.flat())];
// Publisher shown in a References entry, from the source's host.
export const publisher = (href: string) => {
  const { hostname, pathname } = new URL(href);
  if (hostname === 'learn.microsoft.com') return 'Microsoft Learn';
  if (hostname === 'azure.microsoft.com' && pathname.includes('/pricing')) return 'Azure pricing';
  if (hostname === 'techcommunity.microsoft.com') return 'Microsoft Tech Community';
  if (hostname === 'azure.microsoft.com') return 'Microsoft Azure';
  if (hostname === 'devblogs.microsoft.com') return 'Microsoft Developer Blogs';
  return hostname.replace(/^www\./, '');
};

// Display title for a cited source: Learn's own status suffix, such as "(preview)", is dropped because the site shows no
// release status. The status stays in learn.json for the sync and never renders.
export const learnTitle = (l: LearnSource) => l.title.replace(/\s*\((?:public |limited )?preview\)/gi, '').replace(/ general availability overview$/i, ' overview');

// Learn pages behind the stack diagram on Home, grouped by the diagram's layers so a reader can map each box to its
// sources. MCP is covered by B1 (remote MCP servers) and B4 (MCP-compatible Toolbox endpoint); red teaming by I4.
export const homeSourceGroups: { layer: string; covers: string; ids: string[] }[] = [
  { layer: 'Security and governance', covers: 'Entra ID, private networking, guardrails and where they intervene', ids: ['D1', 'C1', 'K2', 'K3'] },
  { layer: 'AI gateway', covers: 'Identity, quotas, routing, chargeback', ids: ['E1'] },
  { layer: 'Agents', covers: 'Prompt, voice-based prompt and hosted agents; Agent Framework workflows deployed as hosted agents; remote MCP servers', ids: ['B1', 'J3', 'B2'] },
  { layer: 'Knowledge and tools', covers: 'Foundry IQ with per-user permissions at query time, Content Understanding, Toolbox (MCP), web search', ids: ['M1', 'M3', 'M6', 'B4', 'B5'] },
  { layer: 'Models', covers: 'OpenAI, Claude and open models', ids: ['N1', 'N4', 'N3', 'N2'] },
  { layer: 'Evaluation and observability', covers: 'Evaluators, red teaming, traces', ids: ['I1', 'I2', 'I4', 'J1'] },
];
export const homeSources = homeSourceGroups.flatMap((g) => g.ids);

// Learn IDs that pages and flow diagrams declare inline (Start, Architecture, Security, FinOps, src/data/flows): every quoted
// key of learn.json inside a learn: [...], official = [...], refs: [...] or ids={[...]} array in the source. Security and FinOps keep IDs only on the claims
// that cite them (refs: [...]), so a source that nothing cites can't inflate the cited-sources stat.
const pageRaw = import.meta.glob(['../pages/**/*.astro', '../data/flows/*.ts'], { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const pageSources = Object.values(pageRaw).flatMap((src) =>
  [...src.matchAll(/(?:learn:|official =|refs:|ids=\{)\s*\[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/'([A-Z]\d+)'/g)].map((x) => x[1])),
).filter((id) => id in learn);
// Learn sources for the "Learn by role" tabs on Resources (IDs A and R). Each note restates only
// what that source's verified summary says.
export const roleSources = [
  { id: 'architects', label: 'Architects', ids: ['A1', 'R1'], note: "Before Start Step 2, draw the trust boundaries and assign the identity and network owners. Before Step 4, demonstrate hand-off failure and recovery on the chosen design. Skip implementation modules outside that design." },
  { id: 'developers', label: 'Developers', ids: ['A6', 'A2', 'A4', 'R2'], note: "At Start Step 2, produce one authenticated sandbox call. By Step 3, save a trace, a versioned evaluation result and a failed-tool recovery test. Use the agent and GenAIOps paths to close whichever check is missing." },
  { id: 'data-scientists', label: 'Data scientists', ids: ['R3', 'R2'], note: "At Start Step 3, freeze a human-checked evaluation set and compare the current and candidate models on it. Record quality, latency and cost. Take the tuning modules only after the baseline exposes a measurable gap." },
  { id: 'risk', label: 'Risk and compliance', ids: ['R4', 'K2', 'C6'], note: "At Start Step 1, agree the highest-impact action and who approves it. Before Step 4, inspect the control evidence and test an attempted unauthorized action. Choose the linked responsible AI, guardrail and encryption material for that control." },
  { id: 'finops', label: 'FinOps', ids: ['R5'], note: "Before Start Step 2, estimate dependency costs with the builder. At Step 3, reconcile a test workload and record cost per accepted outcome. Before Step 4, name the owner of each spend limit and its failure response." },
  { id: 'leaders', label: 'Leaders', ids: ['R4', 'A1'], note: "At Start Step 1, name the business outcome, accountable owner and risk decision. At Step 4, use measured benefit, unresolved evidence and operating cost to decide whether the pilot proceeds. Delegate technical modules to their owners." },
];

// Certification guidance on Resources: A5 is the current credential; R6 is the retirement register, cited so nobody
// is pointed at the retired AI-102 exam.
export const certificationSources = ['A5', 'R6'];

// One image per repository, downloaded from its public repo into public/repos/ (or drawn for this site when every
// repo diagram carried product icons). validate.mjs checks that every referenced file exists.
export type RepoVisual = { src: string; width: number; height: number; alt: string; credit: string };
// Keep short model identifiers together while preserving the exact text for copying.
export function modelParts(text: string) {
  return text.split(/(\bMicrosoft-Decision-1\b)/g).map((value, i) => ({ value, model: i % 2 === 1 }));
}

export const repoVisuals: Record<string, RepoVisual> = {
  'agentic-ai-immersion': { src: 'repos/agentic-ai-immersion/workshop-journey.webp', width: 1600, height: 534, alt: 'Workshop journey in three steps: prepare with a readiness check and plan, run nine tracks from T0 Foundations to T8 Bring your own use case, then build a roadmap.', credit: 'Image: agentic-ai-immersion repository' },
  'foundry-claude-workshop': { src: 'repos/foundry-claude-workshop/engagement-model.webp', width: 1600, height: 929, alt: 'Engagement model in six phases: scoping call, readiness assessment, environment, immersion sessions, closeout and teardown, with the artifact handed over at each step.', credit: 'Image: foundry-claude-workshop repository' },
  'foundry-compute-finetuning': { src: 'repos/foundry-compute-finetuning/evaluate-then-tune.webp', width: 1600, height: 440, alt: 'Four steps: freeze the data, score the base model, tune and re-score on the same data, then price the decision.', credit: 'Illustration based on the foundry-compute-finetuning repository' },
  'ai-agents-contract-review-evidence-grounded': { src: 'repos/ai-agents-contract-review-evidence-grounded/review-workspace.webp', width: 1600, height: 889, alt: 'Contract review workspace on a synthetic agreement: run metrics, an AI review finding with its cited clause, highlighted evidence and suggested language.', credit: 'Image: ai-agents-contract-review-evidence-grounded repository' },
  'decision-model-multi-agent-payments': { src: 'repos/decision-model-multi-agent-payments/agent-workflow.webp', width: 1600, height: 1040, alt: 'Multi-agent payments decision workflow: a shield and dispatcher feed lane agents, policy code sets thresholds, writers draft messages and people own adverse or uncertain outcomes.', credit: 'Image: decision-model-multi-agent-payments repository' },
  'batch-web-iq-search-optimization': { src: 'repos/batch-web-iq-search-optimization/job-flow.webp', width: 1600, height: 1141, alt: 'Flowchart of one batch job: cost forecasts with stop limits, rate-limited web searches, batch submission with retries and held records, then results and cost written out.', credit: 'Image: batch-web-iq-search-optimization repository' },
  'foundry-usage-metering': {
    src: 'repos/foundry-usage-metering/request-level-metering-flow.webp', width: 1600, height: 820,
    alt: 'Meter each gateway call once. For direct Azure OpenAI calls, verify the observed match between apim-request-id and diagnostic CorrelationId. Model Router logs a different ID, so use response token counts. Keep unmatched errors such as unlogged 401 and 404 responses separate. FinOps reconciles totals with Cost Management. Restrict log access with a dedicated workspace, Azure RBAC and optional Protected tables.',
    credit: 'Illustration based on the foundry-usage-metering repository',
  },
  'investment-advisor-agent-microsoft-iq': { src: 'repos/investment-advisor-agent-microsoft-iq/single-agent-flow.webp', width: 1000, height: 1000, alt: 'Four steps for one agent: the advisor asks for a client brief, the agent reads work, portfolio, policy and news, client data stays out of public news searches, and emails are drafted only after approval.', credit: 'Illustration based on the investment-advisor-agent-microsoft-iq repository' },
  'microsoft-iq-durable-harness-foundry': { src: 'repos/microsoft-iq-durable-harness-foundry/multi-agent-flow.webp', width: 1000, height: 1000, alt: 'How the advisor team builds a meeting brief: a lead agent plans and four specialists gather evidence (client context, portfolio, firm policy, then market); a writer agent drafts and calls calculation tools (rebalancing_check, liquidity_check, to_eastern_time); a number check in code and a compliance reviewer agent check the draft independently, with one revision before it is cleared or not cleared. A separate panel shows checkpoint recovery: review packs 1 and 2 are saved, the process stops, and a new process restores them and runs pack 3.', credit: 'Illustration based on the microsoft-iq-durable-harness-foundry repository' },
  'agentic-commerce': { src: 'repos/agentic-commerce/approval-gate-flow.webp', width: 1000, height: 1000, alt: 'Four steps for a commerce concierge: the customer asks for a trip or basket, coordinator and specialist agents compare options, the best option is priced with test payment data, and nothing is paid until the customer approves.', credit: 'Illustration based on the agentic-commerce repository' },
  'fsi-agentic-reporting-copilot': { src: 'repos/fsi-agentic-reporting-copilot/report-flow.webp', width: 1000, height: 1000, alt: 'Four steps from a question to a chart: request a plan metric over a date range, agents transform and merge time-series files, chart code runs in a sandbox without storage credentials, and a reproducible chart with commentary is returned.', credit: 'Illustration based on the fsi-agentic-reporting-copilot repository' },
};

type Evidence = { basis: 'customers' | 'customers-at-least'; count: number } | { basis: 'qualitative' };
// A count is published only for 3 or more distinct customers; everything else reads "Common in FSI".
export function seenLabel(evidence?: Evidence) {
  if (!evidence || evidence.basis === 'qualitative' || evidence.count < 3) return 'Common in FSI';
  return evidence.basis === 'customers' ? `Seen across ${evidence.count} FSI teams` : `Seen across ${evidence.count} or more FSI teams`;
}

// Primary pages, so the palette can open any top-level page directly (for example "reference architecture").
export const primaryPages = [
  { title: 'Home', path: '', context: 'Workshops, samples and guidance proven with FSI teams for financial services on Microsoft Foundry.', terms: 'home overview' },
  { title: 'Start here', path: 'start/', context: 'Choose a workshop, follow the steps from kickoff to a pilot, and start the decisions with long lead times.', terms: 'start getting started chooser steps pilot decide' },
  { title: 'Workshops', path: 'workshops/', context: 'Hands-on workshops with modules, prerequisites and costs.', terms: 'workshop training labs' },
  { title: 'Use cases', path: 'use-cases/', context: 'FSI use-case patterns by line of business, capability and stage.', terms: 'use case explorer scenarios' },
  { title: 'Security for AI', path: 'production/security/', context: 'A layered security model for AI agents and models on Microsoft Foundry.', terms: 'security identity network guardrails gateway compliance' },
  { title: 'Review pack', path: 'production/governance/review-pack/', context: 'The evidence security, model risk, third-party risk, privacy and resilience reviewers ask for, with a status per item and a Markdown cover sheet.', terms: 'review pack evidence approval sign-off security review third-party risk questionnaire cover sheet' },
  { title: 'Governance for AI', path: 'production/governance/', context: 'Model risk, policy, threat protection and compliance evidence for AI agents on Microsoft Foundry.', terms: 'governance model risk policy purview defender compliance evidence audit' },
  { title: 'FinOps maturity self-check', path: 'finops/self-check/', context: 'Score access, plan, track, control, optimize and commitments as Crawl, Walk or Run and download your next actions.', terms: 'finops maturity self-check assessment crawl walk run checklist' },
  { title: 'FinOps for AI', path: 'finops/', context: 'Plan, track, control and optimize the cost of AI workloads on Microsoft Foundry.', terms: 'finops cost budget quota chargeback optimize' },
  { title: 'From pilot to production', path: 'production/', context: 'The maturity path, production pillars and readiness self-check.', terms: 'production readiness pillars self-check maturity' },
  { title: 'The production playbook', path: 'production/practices/', context: 'Fourteen practices for multi-agent systems in production.', terms: 'playbook practices' },
  { title: 'Reference architecture', path: 'production/architecture/', context: 'A layered reference architecture for FSI AI on Microsoft Foundry.', terms: 'reference architecture diagram landing zone' },
  { title: 'Samples and tools', path: 'use-cases/#samples', context: 'Working samples, demos and tools you can deploy.', terms: 'samples demos tools code' },
  { title: 'Resources', path: 'resources/', context: 'Learn paths by role, glossary and FAQ.', terms: 'resources learn glossary faq certification' },
  { title: 'Writing', path: 'writing/', context: "Kapil's posts on the Microsoft Foundry blog.", terms: 'writing blog posts articles' },
  { title: 'About', path: 'about/', context: 'Who runs this site, how it is maintained and what changed.', terms: 'about changelog disclaimer' },
];

// Distinct Microsoft sources the built pages actually cite. Archived pages never count, and neither do third-party
// frameworks (OWASP, MITRE, NIST, FinOps Foundation), which are cited but not published by Microsoft. Add a collection
// here when a page starts rendering its learn field; tests/site.spec.ts compares the result with the links in dist.
async function citedSources({ usecases, guides, pillars, practices }: { usecases: CollectionEntry<'usecases'>[]; guides: CollectionEntry<'guides'>[]; pillars: CollectionEntry<'pillars'>[]; practices: CollectionEntry<'practices'>[] }) {
  const [patterns, glossary, faq, security, governance, finops, samples, workshops] = await Promise.all([getCollection('patterns'), getCollection('glossary'), getCollection('faq'), getCollection('security'), getCollection('governance'), getCollection('finops'), getCollection('samples'), getCollection('workshops')]);
  const ids: string[] = [
    ...homeSources, ...roleSources.flatMap((r) => r.ids), ...certificationSources, ...pageSources,
    ...usecases.flatMap((u) => u.data.built.flatMap((b) => b.learn)), ...guides.flatMap((g) => g.data.learn),
    ...pillars.flatMap((p) => [...p.data.learn, ...p.data.whatWorks.flatMap((w) => w.learn)]), ...practices.flatMap((p) => p.data.learn),
    ...patterns.flatMap((p) => p.data.learn), ...glossary.flatMap((g) => g.data.learn), ...faq.flatMap((f) => f.data.learn), ...security.flatMap((t) => t.data.refs), ...governance.flatMap((t) => t.data.refs), ...finops.flatMap((t) => t.data.refs), ...packRefs, ...selfCheckRefs,
    // Sample sources (use-case hub cards), workshop section and role sources, start-card cost lines and use-case production items.
    ...samples.flatMap((s) => s.data.sources), ...Object.values(workshopRefs).flatMap((w) => Object.values(w).flat()), ...workshops.flatMap((w) => w.data.prerequisites.roles.flatMap(roleRefs)), ...costRefs,
    ...Object.values(hardRefs).flatMap((h) => Object.values(h).flat()),
  ];
  return new Set(ids.filter((id) => !['archived', 'framework'].includes(learnLink(id).kind)));
}

// Every count on the site comes from here, never typed by hand.
export async function siteStats() {
  const [workshops, samples, guides, pillars, usecases, practices] = await Promise.all([
    getCollection('workshops'), getCollection('samples'), getCollection('guides'), getCollection('pillars'), getCollection('usecases'), getCollection('practices'),
  ]);
  return {
    workshops: workshops.length,
    modules: workshops.reduce((sum, w) => sum + w.data.moduleCount, 0),
    samples: samples.length,
    guides: guides.length,
    pillars: pillars.filter((p) => !(p.id in movedPillars)).length,
    usecases: usecases.length,
    practices: practices.length,
    learn: (await citedSources({ usecases, guides, pillars, practices })).size,
  };
}

export async function searchIndex(): Promise<SearchItem[]> {
  const items: SearchItem[] = primaryPages.map((p) => ({ title: p.title, href: url(p.path), kind: 'Page', context: p.context, terms: p.terms }));
  for (const w of await getCollection('workshops')) items.push({ title: w.data.title, href: url(`workshops/${w.id}/`), kind: 'Workshop', context: w.data.tagline, terms: [...w.data.capabilities, ...w.data.segments].join(' ') });
  for (const s of await getCollection('samples')) items.push({ title: s.data.title, href: url(`use-cases/#sample-${s.id}`), kind: 'Sample', context: s.data.summary, terms: [...s.data.capabilities, s.data.type].join(' ') });
  for (const u of await getCollection('usecases')) items.push({ title: u.data.title, href: url(`use-cases/${u.id}/`), kind: 'Use case', context: u.data.summary, terms: [...u.data.segments, u.data.pattern, ...u.data.capabilities].join(' ') });
  for (const p of await getCollection('pillars', (x) => !(x.id in movedPillars))) items.push({ title: p.data.title, href: url(`production/${p.id}/`), kind: 'Production pillar', context: p.data.summary, terms: p.data.checklist.join(' ') });
  for (const p of await getCollection('practices')) items.push({ title: `Practice ${p.data.number}: ${p.data.title}`, href: url(`production/practices/#practice-${p.data.number}`), kind: 'Practice', context: p.data.summary, terms: p.data.watchFor.join(' ') });
  for (const p of await getCollection('patterns')) items.push({ title: p.data.title, href: pillarUrl(p.data.pillar, p.id), kind: 'Lessons from FSI teams', context: p.data.worked, terms: p.data.why });
  for (const t of await getCollection('security')) items.push({ title: `Security for AI: ${t.data.title}`, href: url(`production/security/${t.id}/`), kind: 'Security topic', context: t.data.summary, terms: [t.data.layer, ...t.data.roles].join(' ') });
  for (const t of await getCollection('governance')) items.push({ title: `Governance for AI: ${t.data.title}`, href: url(`production/governance/${t.id}/`), kind: 'Governance topic', context: t.data.summary, terms: t.data.roles.join(' ') });
  for (const t of await getCollection('finops')) items.push({ title: `FinOps for AI: ${t.data.title}`, href: url(`finops/${t.id}/`), kind: 'FinOps topic', context: t.data.summary, terms: `${t.data.lifecycle} ${t.data.roles.join(' ')}` });
  for (const g of await getCollection('guides')) items.push({ title: g.data.title, href: url(`guides/${g.id}/`), kind: 'Implementation guide', context: g.data.summary, terms: g.data.traps.join(' ') });
  for (const p of await getCollection('paths')) items.push({ title: `${p.data.label}: ${p.data.title}`, href: url(`production/#${p.id}`), kind: 'Path', context: p.data.summary, terms: p.data.gate });
  for (const w of await getCollection('writing')) items.push({ title: w.data.title, href: url(`writing/#${w.id}`), kind: 'Writing', context: w.data.summary, terms: w.data.tags.join(' ') });
  for (const g of await getCollection('glossary')) items.push({ title: g.data.term, href: url(`resources/#glossary-${g.id}`), kind: 'Glossary', context: g.data.definition, terms: '' });
  for (const f of await getCollection('faq')) items.push({ title: f.data.question, href: url(`resources/#faq-${f.id}`), kind: 'FAQ', context: f.data.answer, terms: f.data.topic });
  for (const c of await getCollection('changelog')) items.push({ title: c.data.title, href: url(`about/#changelog-${c.id}`), kind: 'Changelog', context: c.data.detail, terms: c.data.date });
  return items;
}

export { repoUrl };
