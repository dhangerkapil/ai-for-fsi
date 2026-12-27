// FinOps maturity self-check: six phases in lifecycle order, each capability with the Learn page
// that explains how to do it and the roles that own it. The scoring functions are pure so tests can check the rule.
export type Role = 'Developer' | 'Platform admin' | 'FinOps and finance';
export type Answer = 'no' | 'partly' | 'yes';
export interface Capability { id: string; text: string; ref: string; roles: Role[] }
export interface Phase { id: string; label: string; page: string; capabilities: Capability[] }

export const roles: Role[] = ['Developer', 'Platform admin', 'FinOps and finance'];
export const answers: { value: Answer; label: string; points: number }[] = [
  { value: 'no', label: 'Not yet', points: 0 },
  { value: 'partly', label: 'Partly', points: 1 },
  { value: 'yes', label: 'Yes', points: 2 },
];

export const phases: Phase[] = [
  {
    id: 'access', label: 'Access', page: 'finops/#access',
    capabilities: [
      { id: 'access.rbac', text: 'Teams reach models through Foundry projects with role-based access, not shared keys.', ref: 'D2', roles: ['Platform admin', 'Developer'] },
      { id: 'access.cost-roles', text: 'The people who can view cost data and change cost controls are named and given those roles on purpose.', ref: 'S12', roles: ['Platform admin', 'FinOps and finance'] },
      { id: 'access.quota', text: 'Deployment quota is requested per use case and sized to its expected tokens per minute.', ref: 'G1', roles: ['Platform admin', 'Developer'] },
      { id: 'access.limits', text: 'The quotas and regional limits of the agent features you plan to use are checked before the build starts.', ref: 'F5', roles: ['Platform admin', 'Developer'] },
    ],
  },
  {
    id: 'plan', label: 'Plan', page: 'finops/plan/',
    capabilities: [
      { id: 'plan.estimate', text: 'Each use case has a token estimate (requests, input and output tokens per request, working days) before it is built.', ref: 'S2', roles: ['Developer', 'FinOps and finance'] },
      { id: 'plan.billing', text: 'You know how each model you use is billed: per token, by provisioned throughput, or through the model provider\'s own units.', ref: 'S3', roles: ['FinOps and finance', 'Platform admin'] },
      { id: 'plan.ptu', text: 'Steady workloads are sized with the provisioned throughput sizing guidance before any capacity is bought.', ref: 'S17', roles: ['Platform admin', 'FinOps and finance'] },
      { id: 'plan.budget', text: 'Every subscription or resource group that runs AI workloads has a budget.', ref: 'H4', roles: ['FinOps and finance'] },
    ],
  },
  {
    id: 'track', label: 'Track', page: 'finops/track/',
    capabilities: [
      { id: 'track.project', text: 'Costs are viewed per project, agent and model, not only per subscription.', ref: 'S5', roles: ['FinOps and finance', 'Platform admin'] },
      { id: 'track.tags', text: 'Resources carry the tags cost reports group by, such as application, cost center and environment.', ref: 'S23', roles: ['Platform admin'] },
      { id: 'track.allocation', text: 'Shared costs are split across teams with cost allocation rules.', ref: 'S24', roles: ['FinOps and finance'] },
      { id: 'track.exports', text: 'Cost data is exported on a schedule for finance reporting.', ref: 'S25', roles: ['FinOps and finance'] },
      { id: 'track.review', text: 'A named owner reviews Foundry costs in Cost Management every month.', ref: 'H3', roles: ['FinOps and finance'] },
    ],
  },
  {
    id: 'control', label: 'Control', page: 'finops/control/',
    capabilities: [
      { id: 'control.gateway', text: 'Token limits per caller are enforced at an AI gateway.', ref: 'E2', roles: ['Platform admin'] },
      { id: 'control.cost-controls', text: 'Foundry cost controls are set behind the gateway.', ref: 'S13', roles: ['Platform admin', 'FinOps and finance'] },
      { id: 'control.metrics', text: 'Token use is emitted as metrics per caller, so each team can be charged for its own use.', ref: 'S22', roles: ['Platform admin', 'Developer'] },
      { id: 'control.alerts', text: 'Budget alerts reach a named owner who can act on them.', ref: 'H4', roles: ['FinOps and finance'] },
    ],
  },
  {
    id: 'optimize', label: 'Optimize', page: 'finops/optimize/',
    capabilities: [
      { id: 'optimize.batch', text: 'We check eligibility for Batch or Flex before moving offline work. If neither fits, we get the cost approved on the original endpoint.', ref: 'S11', roles: ['Developer'] },
      { id: 'optimize.caching', text: 'Prompts keep their repeated content first, so prompt caching can apply.', ref: 'S20', roles: ['Developer'] },
      { id: 'optimize.router', text: 'Model router or a smaller model is evaluated against your own prompts for simple requests.', ref: 'N6', roles: ['Developer', 'Platform admin'] },
      { id: 'optimize.mix', text: 'Steady base load runs on provisioned throughput and bursts spill to standard deployments.', ref: 'G2', roles: ['Platform admin'] },
    ],
  },
  {
    id: 'commitments', label: 'Commitments', page: 'finops/commitments/',
    capabilities: [
      { id: 'commitments.reservations', text: 'Provisioned throughput reservations are bought only for capacity you have measured.', ref: 'S19', roles: ['FinOps and finance', 'Platform admin'] },
      { id: 'commitments.billing', text: 'Provisioned throughput charges are reconciled against reservation coverage every month.', ref: 'S18', roles: ['FinOps and finance'] },
      { id: 'commitments.benefit', text: 'You have checked which Foundry charges count toward your Azure consumption commitment.', ref: 'H6', roles: ['FinOps and finance'] },
      { id: 'commitments.burn', text: 'Progress against the commitment is tracked.', ref: 'S36', roles: ['FinOps and finance'] },
    ],
  },
];

export type Level = 'Crawl' | 'Walk' | 'Run';
const points = (a: Answer | undefined) => answers.find((x) => x.value === a)?.points ?? 0;

// An unanswered capability counts as Not yet. A phase's score is the average of its capabilities, from 0 to 2.
export function phaseScore(phase: Phase, given: Record<string, Answer | undefined>) {
  return phase.capabilities.reduce((t, c) => t + points(given[c.id]), 0) / phase.capabilities.length;
}

export function level(score: number): Level {
  return score < 0.75 ? 'Crawl' : score < 1.5 ? 'Walk' : 'Run';
}

// The lowest-scored capabilities not yet answered Yes, ties broken in lifecycle order, then page order.
export function nextActions(given: Record<string, Answer | undefined>, count = 3, list: Phase[] = phases) {
  return list
    .flatMap((p, pi) => p.capabilities.map((c, ci) => ({ phase: p, capability: c, points: points(given[c.id]), pi, ci })))
    .filter((x) => x.points < 2)
    .sort((a, b) => a.points - b.points || a.pi - b.pi || a.ci - b.ci)
    .slice(0, count);
}

export const selfCheckRefs = phases.flatMap((p) => p.capabilities.map((c) => c.ref));
