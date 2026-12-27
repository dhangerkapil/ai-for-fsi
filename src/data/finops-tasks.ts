// FinOps task-to-guide map: each row of the /finops/ lifecycle table names a task,
// where it lives in the product and the guides to read ("More"), from H2's "What you can do" table as recorded in
// brief/learn-sources-v3.md. The page renders these rows; scripts/validate.mjs checks every rendered row against this
// map (task, location and guides together), so swapping two rows' guides fails. Keep this file free of TypeScript-only
// runtime syntax: the validator imports it directly with Node.

export interface FinopsTask {
  id: string;
  stage: 'Plan' | 'Track' | 'Control' | 'Optimize' | 'Access';
  task: string;
  where: string;
  guides: string[];
}

export const finopsTasks: FinopsTask[] = [
  { id: 'estimate', stage: 'Plan', task: 'Estimate costs before you deploy', where: 'Azure pricing calculator', guides: ['S2', 'H1'] },
  { id: 'meters', stage: 'Plan', task: 'Understand how each charge accrues', where: 'Billing models and meters', guides: ['S3'] },
  { id: 'subscription-cost', stage: 'Track', task: 'See spending across a subscription', where: 'Manage > Cost in the Foundry portal', guides: ['S4'] },
  { id: 'project-cost', stage: 'Track', task: 'See what a project, agent or model deployment costs', where: 'Monitor > Cost in a project', guides: ['S5'] },
  { id: 'fleet', stage: 'Track', task: 'Spot cost changes next to activity and health', where: 'Manage > Fleet', guides: ['S6'] },
  { id: 'operations', stage: 'Track', task: 'Find the usage behind a cost change: runs, requests, tool calls and tokens', where: 'Manage > Operations', guides: ['S7'] },
  { id: 'cost-analysis', stage: 'Track', task: 'Analyze cost by meter and tag, charge it back to projects and export it', where: 'Cost analysis in Azure Cost Management', guides: ['H3'] },
  { id: 'cost-control', stage: 'Control', task: 'Send alerts or block requests when spending or tokens reach a budget', where: 'Cost controls: Manage > Cost > Cost Control, Monitor > Cost Control in a project, or the REST API', guides: ['S8', 'S13'] },
  { id: 'budgets', stage: 'Control', task: 'Get alerts when cost reaches a budget', where: 'Azure Cost Management budgets', guides: ['H4'] },
  { id: 'quota', stage: 'Control', task: 'Cap deployment throughput', where: 'Manage > Quota', guides: ['S9'] },
  { id: 'token-limits', stage: 'Control', task: 'Cap the tokens that a project can use on a model deployment', where: 'If API Management is your AI gateway: the API Management llm-token-limit policy (Foundry shows existing limits read-only)', guides: ['S10', 'E2'] },
  { id: 'insights', stage: 'Optimize', task: 'Find recurring cost and token issues in an agent\u2019s traces', where: 'The Insights tab of an agent', guides: ['I5'] },
  { id: 'optimize', stage: 'Optimize', task: 'Lower the cost of each request', where: 'Model router, prompt caching, batch, provisioned throughput, flex processing and Agent Optimizer', guides: ['S11', 'N6', 'G4', 'G2', 'G6', 'I6'] },
  { id: 'access', stage: 'Access', task: 'Give people access to cost data and cost controls', where: 'Foundry roles and Azure roles', guides: ['S12'] },
];
