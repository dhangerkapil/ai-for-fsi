import type { Flow } from '../../lib/flow';

// Diagram 1: the two-lane journey converging into the pilot. Steps, never weeks.
// Review intake opens at Step 1 and the formal review and pilot decision close at Step 4, the same two milestones the
// decision cards on /start/ use.
export const startFlow: Flow = {
  id: 'start-flow',
  title: 'Two lanes, one pilot decision',
  caption: 'Builders and the platform and risk owners work in parallel from the kickoff and meet at the formal review.',
  nodes: [
    { id: 'sandbox', label: 'Workshop sandbox', group: 'builders', at: [0, 0] },
    { id: 'agent', label: 'First agent', group: 'builders', at: [1, 0] },
    { id: 'evidence', label: 'Evidence', group: 'builders', at: [2, 0] },
    { id: 'kickoff', label: 'Kickoff, review intake', group: 'platform', at: [0, 1] },
    { id: 'region', label: 'Region, deployment type', group: 'platform', at: [1, 1] },
    { id: 'design', label: 'Pilot design, evidence', group: 'platform', at: [2, 1] },
    { id: 'review', label: 'Formal review, decision', at: [3, 1] },
    { id: 'verify', label: 'Pilot verified', at: [3, 2] },
    { id: 'clear', label: 'Real data cleared', at: [2, 2] },
    { id: 'pilot', label: 'Pilot, named group', at: [1, 2] },
    { id: 'handover', label: 'Handover', at: [0, 2] },
  ],
  groups: [
    { id: 'builders', label: 'Builders' },
    { id: 'platform', label: 'Platform and risk' },
  ],
  paths: [
    ['kickoff', 'sandbox', 'agent', 'evidence', 'review'],
    ['kickoff', 'region', 'design', 'review', 'verify', 'clear', 'pilot', 'handover'],
  ],
  steps: [
    { node: 'kickoff', badge: '1', check: 'Step 1 · Kick off', text: 'Choose one use case, business owner and measurable outcome. Use the Well-Architected self-assessment to surface gaps. At your kickoff, bring network, DevOps, security, data and model-risk owners together, collect their evidence requests and file requests for sandbox, identity and pipeline access.', refs: ['P6', 'P5'] },
    { node: 'sandbox', badge: '1', check: 'Step 1 · Hands-on in a sandbox', text: 'Builders learn hands-on in a sandbox resource and project that are separate from the pilot, with fictional data only.', refs: ['A2'] },
    { node: 'agent', badge: '2', check: 'Step 2 · Trace the first agent', text: 'Build a first prompt agent in the sandbox, using Microsoft Entra ID rather than keys, with Application Insights tracing and one read-only tool.', refs: ['D1', 'Z15'] },
    { node: 'region', badge: '2', check: 'Step 2 · Agree on region and deployment type', text: 'The platform lane agrees the region, the deployment type (Global, Data Zone or a single geography) and the allowed model providers with whoever approves data residency, after checking that the region has every feature the design needs.', refs: ['F1', 'F2', 'F4'] },
    { node: 'evidence', badge: '3', check: 'Step 3 · Measure useful results', text: 'Agree on a golden set with your business owner and score every change. For your cost comparison, divide the estimated cost of the run by all requests, then by accepted results. If none pass, report that failure.', refs: ['I1', 'P4', 'S2'] },
    { node: 'design', badge: '3', check: 'Step 3 · Draft the pilot design', text: 'The platform lane designs the pilot environment (gateway, private endpoint with public network access disabled, managed identity, monitoring, usage attribution) and drafts the evidence the reviewers asked for at Step 1. The agent networking mode is chosen here only if the pilot needs agents, because it is set when the Foundry account is created.', refs: ['P3', 'U1', 'C1'] },
    { node: 'review', badge: '4', check: 'Step 4 · Record your pilot decision', text: 'Use the self-assessment as one input to your formal review. Have reviewers check the evidence and identify unresolved issues. Record the decision and, if approved, the design, pilot users and success measures.', refs: ['P5'] },
    { node: 'verify', badge: '5', check: 'Step 5 · Verify network access', text: 'Create the pilot resource as approved, verify from outside the network that the endpoint refuses requests and from the app\u2019s own path that it works, test document permissions with two users, and confirm monitoring reaches its operating owner.', refs: ['U1', 'M3', 'Z3'] },
    { node: 'pilot', badge: '5', check: 'Step 5 · Run and hand over your pilot', text: 'Wait for your data and security owners to clear real data before admitting the named group. Run continuous evaluation during the pilot and agree who will investigate a drop in scores.', refs: ['I3'] },
  ],
  mistakes: [
    'Asking for the sandbox only after the workshop is booked: subscriptions, roles, quota and model deployments are the critical path.',
    'Using the sandbox resource as the pilot resource.',
    'Starting security, privacy and model-risk reviews only when the proof of concept is finished.',
    'Admitting real data as soon as the pilot resource is created, before the network path, permissions and monitoring are verified with fictional data.',
  ],
};
