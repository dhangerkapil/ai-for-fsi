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
  'Web grounding',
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

// The radar groups the 14 pillars into 7 families so every axis stays readable.
export const pillarFamilies = [
  { id: 'security', label: 'Security and identity', pillars: ['security-networking', 'identity-access', 'data-residency'] },
  { id: 'capacity', label: 'Capacity and cost', pillars: ['capacity-throughput', 'cost-billing'] },
  { id: 'quality', label: 'Evaluation and quality', pillars: ['evaluation-quality', 'model-lifecycle'] },
  { id: 'governance', label: 'Governance and risk', pillars: ['governance-risk'] },
  { id: 'operations', label: 'Observability and operations', pillars: ['observability-operations'] },
  { id: 'build', label: 'Agents and knowledge', pillars: ['knowledge-retrieval', 'agent-design', 'multi-model'] },
  { id: 'delivery', label: 'Delivery and skills', pillars: ['poc-to-production', 'skills-enablement'] },
] as const;

export const repoUrl = (repo: string) => `https://github.com/dhangerkapil/${repo}`;
