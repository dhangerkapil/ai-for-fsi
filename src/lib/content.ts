import { getCollection, type CollectionEntry } from 'astro:content';
import learn from '../data/learn.json';
import { repoUrl } from '../data/taxonomy';
import { url } from './routes';
import type { SearchItem } from './search';

export type LearnId = keyof typeof learn;
export type LearnSource = { title: string; url: string; summary: string; status: 'GA' | 'preview' | 'unknown'; date: string | null; kind: 'product' | 'training' | 'guidance' | 'archived'; retirement?: string };
export const learnLink = (id: string) => learn[id as LearnId] as LearnSource;

// What a Preview or GA chip covers, taken from each source's verified summary (brief/learn-sources.md: a label applies
// only to the capability the summary names). LearnList renders it beside the chip; validate.mjs and the tests fail
// when a labelled source has no scope.
export const releaseScope: Record<string, string> = {
  B5: 'Web Search for prompt agents',
  C5: 'auditing hosted agent egress with Azure Policy, in listed regions',
  D4: 'an agent acting on behalf of a user',
  E5: 'Foundry IQ ingestion and retrieval through API Management',
  G6: 'Flex processing',
  I2: 'the Task Completion evaluator; other evaluators carry their own labels',
  I3: 'rubric evaluators in evaluation rules',
  I4: 'Evaluations, Insights and Red teaming in the portal; individual evaluators carry their own labels',
  I5: 'sending an insight to Agent Optimizer',
  J2: 'protecting sensitive content in traces',
  K2: 'agent content safety, PII and Task Adherence guardrails; hosted network egress controls are GA except Transform rules, which remain in preview',
  K3: 'the two tool intervention points',
  L5: 'the v1 API; check support for each operation',
  M3: 'ACL and RBAC permission filtering in REST API 2026-10-01; Purview label enforcement is preview',
  M4: 'indexed SharePoint permissions and permissions resync in REST API 2026-10-01',
  M5: 'the custom metadata soft-delete method',
  M6: 'the 2025-11-01 API; 2026-06-01-preview capabilities are preview',
  N4: 'Version 2 models hosted on Azure; other versions vary, so check the exact model',
  N6: 'model router version 2025-11-18; access through the Messages API is preview',
  O3: 'synthetic data generation for fine-tuning',
  O4: 'the managed compute adapter deployment',
};

// Learn pages behind the stack diagram on Home, grouped by the diagram's layers so a reader can map each box to its
// sources. MCP is covered by B1 (remote MCP servers) and B4 (MCP-compatible Toolbox endpoint); red teaming by I4.
export const homeSourceGroups: { layer: string; covers: string; ids: string[] }[] = [
  { layer: 'Security and governance', covers: 'Entra ID, private networking, guardrails', ids: ['D1', 'C1', 'K2'] },
  { layer: 'AI gateway', covers: 'Identity, quotas, routing, chargeback', ids: ['E1'] },
  { layer: 'Agents', covers: 'Prompt and hosted agents, workflows, remote MCP servers', ids: ['B1', 'J3', 'B2'] },
  { layer: 'Knowledge and tools', covers: 'Foundry IQ, Content Understanding, Toolbox (MCP), web search', ids: ['M1', 'M6', 'B4', 'B5'] },
  { layer: 'Models', covers: 'OpenAI, Claude and open models', ids: ['N1', 'N4'] },
  { layer: 'Evaluation and observability', covers: 'Evaluators, red teaming, traces', ids: ['I1', 'I2', 'I4', 'J1'] },
];
export const homeSources = homeSourceGroups.flatMap((g) => g.ids);

// Learn IDs that pages declare inline (Start, Architecture): every quoted key of learn.json inside a learn: [...] or
// official = [...] array in a page's source. Keeps the cited-sources stat honest without duplicating those lists.
const pageRaw = import.meta.glob('../pages/**/*.astro', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const pageSources = Object.values(pageRaw).flatMap((src) =>
  [...src.matchAll(/(?:learn:|official =)\s*\[([^\]]*)\]/g)].flatMap((m) => [...m[1].matchAll(/'([A-Z]\d+)'/g)].map((x) => x[1])),
).filter((id) => id in learn);
// Learn sources for the "Learn by role" tabs on Resources (brief/learn-sources.md, IDs A and R). Each note restates only
// what that source's verified summary says.
export const roleSources = [
  { id: 'architects', label: 'Architects', ids: ['A1', 'R1'], note: 'Start with what Foundry groups together, then the advanced four-module path on session state, hand-offs between agents and recovery from partial failures.' },
  { id: 'developers', label: 'Developers', ids: ['A6', 'A2', 'A4', 'R2'], note: 'The ten-module agent path covers Foundry Agent Service, custom tools, MCP and retrieval with Foundry IQ; the GenAIOps path adds prompt versioning, evaluation experiments and fine-tuning.' },
  { id: 'data-scientists', label: 'Data scientists', ids: ['R3', 'R2'], note: 'MLOps covers MLflow run tracking, hyperparameter tuning and repeatable Azure Machine Learning pipelines; GenAIOps covers evaluation experiments and fine-tuning in Foundry.' },
  { id: 'risk', label: 'Risk and compliance', ids: ['R4', 'K2', 'C6'], note: 'Start with the "Embrace responsible AI principles and practices" module in the business path, then the Foundry guardrails and customer-managed key pages.' },
  { id: 'finops', label: 'FinOps', ids: ['R5'], note: 'Identify the cost drivers of an AI agent, forecast returns and plan ongoing optimization.' },
  { id: 'leaders', label: 'Leaders', ids: ['R4', 'A1'], note: 'Plan and scale AI projects, with a short overview of what Microsoft Foundry is.' },
];

// Certification guidance on Resources: A5 is the current credential; R6 is the retirement register, cited so nobody
// is pointed at the retired AI-102 exam.
export const certificationSources = ['A5', 'R6'];

// One image per repository, downloaded from its public repo into public/repos/ (or drawn for this site when every
// repo diagram carried product icons). validate.mjs checks that every referenced file exists.
export type RepoVisual = { src: string; width: number; height: number; alt: string; credit: string };
export const repoVisuals: Record<string, RepoVisual> = {
  'agentic-ai-immersion': { src: 'repos/agentic-ai-immersion/workshop-journey.webp', width: 1600, height: 534, alt: 'Workshop journey in three steps: prepare with a readiness check and plan, run nine tracks from T0 Foundations to T8 Bring your own use case, then build a roadmap.', credit: 'Image: agentic-ai-immersion repository' },
  'foundry-claude-workshop': { src: 'repos/foundry-claude-workshop/engagement-model.webp', width: 1600, height: 929, alt: 'Engagement model in six phases: scoping call, readiness assessment, environment, immersion sessions, closeout and teardown, with the artifact handed over at each step.', credit: 'Image: foundry-claude-workshop repository' },
  'foundry-compute-finetuning': { src: 'repos/foundry-compute-finetuning/evaluate-then-tune.webp', width: 1600, height: 440, alt: 'Four steps: freeze the data, score the base model, tune and re-score on the same data, then price the decision.', credit: 'Illustration based on the foundry-compute-finetuning repository' },
  'ai-agents-contract-review-evidence-grounded': { src: 'repos/ai-agents-contract-review-evidence-grounded/review-workspace.webp', width: 1600, height: 889, alt: 'Contract review workspace on a synthetic agreement: run metrics, an AI review finding with its cited clause, highlighted evidence and suggested language.', credit: 'Image: ai-agents-contract-review-evidence-grounded repository' },
  'decision-model-multi-agent-payments': { src: 'repos/decision-model-multi-agent-payments/agent-workflow.webp', width: 1600, height: 1040, alt: 'Multi-agent payments decision workflow: a shield and dispatcher feed lane agents, policy code sets thresholds, writers draft messages and people own adverse or uncertain outcomes.', credit: 'Image: decision-model-multi-agent-payments repository' },
  'batch-web-iq-search-optimization': { src: 'repos/batch-web-iq-search-optimization/job-flow.webp', width: 1600, height: 1141, alt: 'Flowchart of one batch job: cost forecasts with stop limits, rate-limited web searches, batch submission with retries and held records, then results and cost written out.', credit: 'Image: batch-web-iq-search-optimization repository' },
  'foundry-usage-metering': { src: 'repos/foundry-usage-metering/request-level-metering-flow.webp', width: 1600, height: 820, alt: 'Diagram of request-level metering: an API gateway records each call, Foundry exports diagnostic logs, and the two are joined on the request ID.', credit: 'Image: foundry-usage-metering repository' },
  'investment-advisor-agent-microsoft-iq': { src: 'repos/investment-advisor-agent-microsoft-iq/single-agent-flow.webp', width: 1000, height: 1000, alt: 'Four steps for one agent: the advisor asks for a client brief, the agent reads work, portfolio, policy and news, client data stays out of public news searches, and emails are drafted only after approval.', credit: 'Illustration based on the investment-advisor-agent-microsoft-iq repository' },
  'microsoft-iq-durable-harness-foundry': { src: 'repos/microsoft-iq-durable-harness-foundry/multi-agent-flow.webp', width: 1000, height: 1000, alt: 'Four steps for a team of agents: a lead agent splits meeting prep into tasks, specialists check liquidity and policy limits, a checkpointed workflow resumes after a failure, and a compliance maker-checker signs off.', credit: 'Illustration based on the microsoft-iq-durable-harness-foundry repository' },
  'agentic-commerce': { src: 'repos/agentic-commerce/approval-gate-flow.webp', width: 1000, height: 1000, alt: 'Four steps for a commerce concierge: the customer asks for a trip or basket, coordinator and specialist agents compare options, the best option is priced with test payment data, and nothing is paid until the customer approves.', credit: 'Illustration based on the agentic-commerce repository' },
  'fsi-agentic-reporting-copilot': { src: 'repos/fsi-agentic-reporting-copilot/report-flow.webp', width: 1000, height: 1000, alt: 'Four steps from a question to a chart: request a plan metric over a date range, agents transform and merge time-series files, chart code runs in a sandbox without storage credentials, and a reproducible chart with commentary is returned.', credit: 'Illustration based on the fsi-agentic-reporting-copilot repository' },
};

type Evidence = { basis: 'customers' | 'customers-at-least'; count: number } | { basis: 'qualitative' };
// BRIEF section 8: a count is published only for 3 or more distinct customers; everything else reads "Seen in the field".
export function seenLabel(evidence?: Evidence) {
  if (!evidence || evidence.basis === 'qualitative' || evidence.count < 3) return 'Seen in the field';
  return evidence.basis === 'customers' ? `Seen across ${evidence.count} FSI teams` : `Seen across ${evidence.count} or more FSI teams`;
}

// Primary pages, so the palette can open any top-level page directly (for example "reference architecture").
export const primaryPages = [
  { title: 'Home', path: '', context: 'Workshops, samples and field-tested guidance for financial services on Microsoft Foundry.', terms: 'home overview' },
  { title: 'Start here', path: 'start/', context: 'Choose a workshop, see Foundry in 10 minutes and decide what matters before a PoC.', terms: 'start getting started chooser decide' },
  { title: 'Workshops', path: 'workshops/', context: 'Hands-on workshops with modules, prerequisites and costs.', terms: 'workshop training labs' },
  { title: 'Use cases', path: 'use-cases/', context: 'FSI use-case patterns by line of business, capability and stage.', terms: 'use case explorer scenarios' },
  { title: 'From pilot to production', path: 'production/', context: 'The maturity path, production pillars and readiness self-check.', terms: 'production readiness pillars self-check maturity' },
  { title: 'The production playbook', path: 'production/practices/', context: 'Fourteen practices for multi-agent systems in production.', terms: 'playbook practices' },
  { title: 'Reference architecture', path: 'production/architecture/', context: 'A layered reference architecture for FSI AI on Microsoft Foundry.', terms: 'reference architecture diagram landing zone' },
  { title: 'Samples and tools', path: 'samples/', context: 'Working samples, demos and tools you can deploy.', terms: 'samples demos tools code' },
  { title: 'Resources', path: 'resources/', context: 'Learn paths by role, glossary and FAQ.', terms: 'resources learn glossary faq certification' },
  { title: 'Writing', path: 'writing/', context: "Kapil's posts on the Microsoft Foundry blog.", terms: 'writing blog posts articles' },
  { title: 'About', path: 'about/', context: 'Who runs this site, how it is maintained and what changed.', terms: 'about changelog disclaimer' },
];

// Distinct Microsoft sources the built pages actually cite (archived pages never count). Add a collection here when a
// page starts rendering its learn field; tests/site.spec.ts compares the result with the links in dist.
async function citedSources({ usecases, guides, pillars, practices }: { usecases: CollectionEntry<'usecases'>[]; guides: CollectionEntry<'guides'>[]; pillars: CollectionEntry<'pillars'>[]; practices: CollectionEntry<'practices'>[] }) {
  const [patterns, glossary, faq] = await Promise.all([getCollection('patterns'), getCollection('glossary'), getCollection('faq')]);
  const ids: string[] = [
    ...homeSources, ...roleSources.flatMap((r) => r.ids), ...certificationSources, ...pageSources,
    ...usecases.flatMap((u) => u.data.built.flatMap((b) => b.learn)), ...guides.flatMap((g) => g.data.learn),
    ...pillars.flatMap((p) => [...p.data.learn, ...p.data.whatWorks.flatMap((w) => w.learn)]), ...practices.flatMap((p) => p.data.learn),
    ...patterns.flatMap((p) => p.data.learn), ...glossary.flatMap((g) => (g.data.learn ? [g.data.learn] : [])), ...faq.flatMap((f) => f.data.learn),
  ];
  return new Set(ids.filter((id) => learnLink(id).kind !== 'archived'));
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
    pillars: pillars.length,
    usecases: usecases.length,
    practices: practices.length,
    learn: (await citedSources({ usecases, guides, pillars, practices })).size,
  };
}

export async function searchIndex(): Promise<SearchItem[]> {
  const items: SearchItem[] = primaryPages.map((p) => ({ title: p.title, href: url(p.path), kind: 'Page', context: p.context, terms: p.terms }));
  for (const w of await getCollection('workshops')) items.push({ title: w.data.title, href: url(`workshops/${w.id}/`), kind: 'Workshop', context: w.data.tagline, terms: [...w.data.capabilities, ...w.data.segments].join(' ') });
  for (const s of await getCollection('samples')) items.push({ title: s.data.title, href: url(`samples/#${s.id}`), kind: 'Sample', context: s.data.summary, terms: [...s.data.capabilities, s.data.type].join(' ') });
  for (const u of await getCollection('usecases')) items.push({ title: u.data.title, href: url(`use-cases/${u.id}/`), kind: 'Use case', context: u.data.summary, terms: [...u.data.segments, u.data.pattern, ...u.data.capabilities].join(' ') });
  for (const p of await getCollection('pillars')) items.push({ title: p.data.title, href: url(`production/${p.id}/`), kind: 'Production pillar', context: p.data.summary, terms: p.data.checklist.join(' ') });
  for (const p of await getCollection('practices')) items.push({ title: `Practice ${p.data.number}: ${p.data.title}`, href: url(`production/practices/#practice-${p.data.number}`), kind: 'Practice', context: p.data.summary, terms: p.data.watchFor.join(' ') });
  for (const p of await getCollection('patterns')) items.push({ title: p.data.title, href: url(`production/${p.data.pillar}/#${p.id}`), kind: 'Seen in the field', context: p.data.worked, terms: p.data.why });
  for (const g of await getCollection('guides')) items.push({ title: g.data.title, href: url(`guides/${g.id}/`), kind: 'Field guide', context: g.data.summary, terms: g.data.traps.join(' ') });
  for (const p of await getCollection('paths')) items.push({ title: `${p.data.label}: ${p.data.title}`, href: url(`production/#${p.id}`), kind: 'Path', context: p.data.summary, terms: p.data.gate });
  for (const w of await getCollection('writing')) items.push({ title: w.data.title, href: url(`writing/#${w.id}`), kind: 'Writing', context: w.data.summary, terms: w.data.tags.join(' ') });
  for (const g of await getCollection('glossary')) items.push({ title: g.data.term, href: url(`resources/#glossary-${g.id}`), kind: 'Glossary', context: g.data.definition, terms: '' });
  for (const f of await getCollection('faq')) items.push({ title: f.data.question, href: url(`resources/#faq-${f.id}`), kind: 'FAQ', context: f.data.answer, terms: f.data.topic });
  for (const c of await getCollection('changelog')) items.push({ title: c.data.title, href: url(`about/#changelog-${c.id}`), kind: 'Changelog', context: c.data.detail, terms: c.data.date });
  return items;
}

export { repoUrl };
