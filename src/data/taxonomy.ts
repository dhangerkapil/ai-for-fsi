// Shared vocabularies for every collection. Change a list here and the schemas, filters and validation follow.

import catalog from './catalog.json';

// The repositories the site links (src/data/catalog.json). This feeds every repo enum and validate.mjs.
export const linkableRepos = catalog.map((r) => r.name) as [string, ...string[]];

export const segments = ['Banking', 'Payments', 'Capital Markets', 'Insurance', 'Wealth & Asset Management'] as const;

export const capabilities = [
  'Foundry Models',
  'Prompt agents',
  'Hosted agents',
  'Agent Framework workflows',
  'Foundry IQ',
  'Content Understanding',
  'Tools and MCP',
  'Web grounding', // Learn's own term (B5, "Overview of web grounding capabilities in Foundry"): Web Search and Grounding with Bing
  'Evaluations',
  'Observability',
  'Guardrails',
  'AI gateway',
  'Fine-tuning',
  'Batch',
] as const;

export const stages = ['1', '2', '3', 'scale'] as const;

export const pillarIds = [
  'security-networking',
  'identity-access',
  'data-residency',
  'capacity-throughput',
  'cost-billing',
  'evaluation-quality',
  'governance-risk',
  'observability-operations',
  'model-lifecycle',
  'knowledge-retrieval',
  'agent-design',
  'multi-model',
  'poc-to-production',
  'skills-enablement',
] as const;

export const stageNames: Record<(typeof stages)[number], string> = {
  '1': 'Serve models well',
  '2': 'Ground in your knowledge',
  '3': 'Build agents',
  scale: 'Operate at scale',
};
const stageShort = (s: (typeof stages)[number]) => (s === 'scale' ? 'scale' : `stage ${s}`);
// Ordered stage sequences: [2, 3] reads "Stage 2, then stage 3"; enablement that spans every stage reads "Every stage".
export function stageLabel(sequence: readonly (typeof stages)[number][], crossStage = false) {
  if (crossStage) return 'Every stage';
  const text = sequence.map(stageShort).join(', then ');
  return text[0].toUpperCase() + text.slice(1);
}

// The pillars that still have their own page. The other four (security-networking, identity-access, data-residency,
// governance-risk) are replaced by the Security and Governance sections; their IDs stay valid for content references
// and saved self-check answers.
export const activePillarIds = [
  'capacity-throughput',
  'cost-billing',
  'evaluation-quality',
  'observability-operations',
  'model-lifecycle',
  'knowledge-retrieval',
  'agent-design',
  'multi-model',
  'poc-to-production',
  'skills-enablement',
] as const satisfies readonly (typeof pillarIds)[number][];

// The readiness self-check sections that replace the four moved pillars. Their questions keep the `<pillar>.<question>`
// IDs, so answers saved before the move still restore. Security lists identity, network, then data protection.
export const selfCheckSections = [
  { id: 'security', title: 'Security', href: 'production/security/', pillars: ['identity-access', 'security-networking', 'data-residency'] },
  { id: 'governance', title: 'Governance, risk and compliance', href: 'production/governance/', pillars: ['governance-risk'] },
] as const;

// The radar groups the ten pillars and the Security and Governance sections into 7 families so every axis stays readable.
export const pillarFamilies = [
  { id: 'security', label: 'Security', pillars: ['security-networking', 'identity-access', 'data-residency'] },
  { id: 'capacity', label: 'Capacity and cost', pillars: ['capacity-throughput', 'cost-billing'] },
  { id: 'quality', label: 'Evaluation and quality', pillars: ['evaluation-quality', 'model-lifecycle'] },
  { id: 'governance', label: 'Governance, risk and compliance', pillars: ['governance-risk'] },
  { id: 'operations', label: 'Observability and operations', pillars: ['observability-operations'] },
  { id: 'build', label: 'Agents and knowledge', pillars: ['knowledge-retrieval', 'agent-design', 'multi-model'] },
  { id: 'delivery', label: 'Delivery and skills', pillars: ['poc-to-production', 'skills-enablement'] },
] as const;

export const repoUrl = (repo: string) => `https://github.com/dhangerkapil/${repo}`;
