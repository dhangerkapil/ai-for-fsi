import type { Flow } from '../../lib/flow';

// Diagram 15: where AI cost comes from and where each number shows up.
export const costFlow: Flow = {
  id: 'cost-flow',
  title: 'Where AI cost comes from and where each number shows up',
  caption: 'Usage shows in Foundry within minutes; Foundry shows cost 8 to 24 hours later, and Azure closes the billing period typically up to 72 hours after it ends.',
  synthesis: true,
  nodes: [
    { id: 'usage', label: 'Usage', group: 'foundry', at: [0, 0] },
    { id: 'meters', label: 'Meters', group: 'foundry', at: [1, 0] },
    { id: 'portal', label: 'Usage in Foundry', group: 'foundry', at: [2, 0] },
    { id: 'cost', label: 'Cost Management', group: 'billing', at: [2, 1] },
    { id: 'analysis', label: 'Cost by meter and tag', group: 'billing', at: [1, 1] },
    { id: 'allocate', label: 'Allocation and export', group: 'billing', at: [0, 1] },
    { id: 'showback', label: 'Showback or chargeback', at: [0, 2] },
  ],
  groups: [
    { id: 'foundry', label: 'Within minutes' },
    { id: 'billing', label: '8 to 24 hours later' },
  ],
  paths: [['usage', 'meters', 'portal', 'cost', 'analysis', 'allocate', 'showback']],
  steps: [
    { node: 'usage', check: 'Follow each charge', text: 'Tool calls add model turns and tokens. Code Interpreter and file search can cost extra. Provisioned throughput bills hourly even when idle. Hosted sessions accrue compute charges until suspended. Check the separate meters for search, storage and monitoring.', refs: ['S3', 'H2'] },
    { node: 'portal', check: 'Usage: minutes', text: 'Usage appears in Foundry within minutes.', refs: ['H2'] },
    { node: 'cost', check: 'Cost: 8 to 24 hours', text: 'Foundry shows cost 8 to 24 hours after the usage, before credits and taxes. In Cost Management that is typical for Enterprise Agreement and Microsoft Customer Agreement subscriptions; pay-as-you-go can take up to 72 hours, and a billing period closes typically up to 72 hours after it ends.', refs: ['H2', 'S48'] },
    { node: 'analysis', check: 'Analyze by meter and tag', text: 'Cost analysis groups cost by meter and tag. Project tag allocation excludes Marketplace and Claude models.', refs: ['H3'] },
    { node: 'allocate', check: 'Allocate', text: 'Allocate with tags and cost allocation rules, then export the data for showback.', refs: ['S23', 'S24', 'S25'] },
    { node: 'showback', check: 'Showback', text: 'Show back or charge back each business owner\u2019s cost, with a separate line for cost nobody owns yet.', refs: ['S42'] },
  ],
  mistakes: [
    'Comparing views with different scopes and dates.',
    'Budgets that only alert, with nothing that caps spend.',
  ],
};

// Diagram 16: attribution and token limits through the gateway.
export const controlFlow: Flow = {
  id: 'finops-gateway-limits',
  title: 'Attribution and token limits through the gateway',
  caption: 'Each team reaches the model through the gateway, under its own counter key. Cost Management budgets can alert on charges that Foundry cost controls skip.',
  synthesis: true,
  nodes: [
    { id: 'teamA', label: 'Team A app', at: [0, 1] },
    { id: 'teamB', label: 'Team B app', at: [1, 0] },
    { id: 'gateway', label: 'Gateway: key per team', at: [1, 1] },
    { id: 'metrics', label: 'Token metrics', at: [1, 2] },
    { id: 'controls', label: 'Foundry cost controls', at: [2, 1] },
    { id: 'model', label: 'Model deployment', at: [2, 0] },
    { id: 'outside', label: 'Other charges', at: [2, 3] },
    { id: 'showback', label: 'Usage joined to cost', at: [1, 3] },
  ],
  paths: [['teamA', 'gateway', 'controls', 'model'], ['teamB', 'gateway'], ['gateway', 'metrics', 'showback'], ['outside', 'showback']],
  steps: [
    { node: 'gateway', check: 'Caller identified, no bypass', text: 'Each team calls through the AI gateway with its own subscription key or an identity claim. Block direct calls to the model endpoint, so traffic can\u2019t bypass the gateway.', refs: ['E1', 'U1'] },
    { node: 'metrics', check: 'Token metrics', text: 'The gateway emits token metrics with custom dimensions such as team and app. Choose the dimensions with the Azure Monitor limits in mind.', refs: ['S22'] },
    { node: 'teamA', check: 'One counter per key on each gateway', text: 'Use a distinct counter key for each team. API Management shares that counter across policy scopes on one gateway. Regional and workspace gateways count separately. Split the allowance across gateways and test the same key in both regions. A rate rejection returns HTTP 429 and a quota rejection returns HTTP 403.', refs: ['E2', 'S10'] },
    { node: 'controls', check: 'What each control covers', text: 'Foundry cost controls set a spending or token budget for a resource or project, and can alert or block. Check what each one counts and blocks before you rely on it, and give anything it doesn\u2019t count a budget and its own showback line.', refs: ['S8', 'H2'] },
    { node: 'model', check: 'Which layer blocked', text: 'A cost control and a gateway limit can both reject a request. Record which layer blocked it from the response, so the owner knows which limit to raise.', refs: ['S8', 'S10'] },
    { node: 'teamB', check: 'Each layer tested', text: 'Exceed Team A’s gateway limit and confirm Team B still succeeds. Keep direct access blocked. On the Foundry resource, filter a daily Tokens budget to a supported standard GPT deployment. Set Block usage at 100% and allow up to 15 minutes for activation. Use a test key with enough gateway rate and quota. With retries off, verify that the gateway forwards a nonstreaming request to that deployment and Foundry counts its tokens. Follow the test limits below. At the budget limit, match the next request through the same gateway to its forwarding record and the backend HTTP 429 with x-ms-budget-cause: budget_exceeded. A gateway rejection never reaches Foundry. A project control only counts chat completions to the project. Set Cost Management alerts for excluded charges.', refs: ['S10', 'S8', 'S13', 'H4', 'E2'] },
    { node: 'showback', check: 'Usage joined to cost', text: 'Join gateway usage by team to Cost Management prices and exports for showback.', refs: ['H3', 'S25'] },
  ],
  mistakes: [
    'One team using up another team\u2019s allowance through a shared counter key.',
    'Gateway metrics that miss calls made straight to the model endpoint.',
    'Mistaking a gateway rejection for a Foundry budget block without checking the forwarding record and budget header.',
    'Testing a block with chat completions against a project-level cost control, which counts those requests but never blocks them.',
  ],
};

// Diagram 17: provisioned base, standard spillover and offline eligibility.
export const optimizeFlow: Flow = {
  id: 'finops-capacity-mix',
  title: 'Choose capacity for steady traffic, bursts and offline jobs',
  caption: 'Size provisioned throughput for the base load and use standard spillover for bursts. Compare Batch and Flex for eligible offline jobs. If neither fits, get the cost approved on the original endpoint.',
  synthesis: true,
  nodes: [
    { id: 'base', label: 'Steady base traffic', at: [0, 0] },
    { id: 'ptu', label: 'Provisioned (PTU)', at: [1, 0] },
    { id: 'standard', label: 'Standard: spillover', at: [2, 0] },
    { id: 'reservation', label: 'Reservation: price', at: [1, 1] },
    { id: 'offline', label: 'Offline queue', at: [0, 2] },
    { id: 'batch', label: 'Check eligibility', at: [1, 2] },
    { id: 'monitor', label: 'Utilization monitor', at: [2, 1] },
  ],
  paths: [['base', 'ptu', 'standard'], ['reservation', 'ptu'], ['ptu', 'monitor'], ['offline', 'batch']],
  steps: [
    { node: 'ptu', check: 'PTU sized to base', text: 'For this split, put the steady traffic into the capacity calculator deliberately. Size the provisioned deployment for that load and test the remaining peak against the standard deployment.', refs: ['S17', 'E3', 'G3'] },
    { node: 'standard', check: 'Spillover', text: 'Choose an active Standard (pay-as-you-go) deployment in the same resource as the provisioned deployment. Match the model and version. Check the response status and spillover headers to distinguish attempts from successes.', refs: ['G3'] },
    { node: 'batch', check: 'Offline eligibility', text: 'Check the model version, deployment type, region and permitted processing locations. Batch targets 24 hours and excludes fine-tuned models. Flex needs a supported Global Standard deployment and can be slow or unavailable. If neither fits, get the cost estimate approved before using the original compliant endpoint.', refs: ['G4', 'G6', 'S11', 'F2'] },
    { node: 'reservation', check: 'Reservation', text: 'A reservation lowers the price of matching provisioned throughput. Match its attributes to what you deployed; it doesn\u2019t reserve capacity.', refs: ['S19'] },
    { node: 'monitor', check: 'Utilization', text: 'Benchmark the deployment, watch utilization in production and right-size before you commit.', refs: ['S16'] },
  ],
  mistakes: [
    'Buying provisioned throughput for spiky traffic, so most of it sits idle.',
    'Sending latency-sensitive steps to Batch or Flex.',
  ],
};
