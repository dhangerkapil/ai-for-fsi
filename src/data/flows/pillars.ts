import type { Flow } from '../../lib/flow';

// Diagram 12: the evaluation loop.
const evaluationFlow: Flow = {
  id: 'pillar-evaluation-loop',
  title: 'The evaluation loop',
  caption: 'A golden set, evaluators and agreed thresholds gate every change, and production failures come back as new test cases.',
  synthesis: true,
  nodes: [
    { id: 'golden', label: 'Golden set', at: [0, 0] },
    { id: 'run', label: 'Run', at: [1, 0] },
    { id: 'evaluators', label: 'Evaluators', at: [2, 0] },
    { id: 'thresholds', label: 'Thresholds', at: [3, 0] },
    { id: 'gate', label: 'CI gate', at: [3, 1] },
    { id: 'traces', label: 'Production scoring', at: [2, 1] },
    { id: 'cases', label: 'New test cases', at: [1, 1] },
  ],
  paths: [['golden', 'run', 'evaluators', 'thresholds', 'gate', 'traces', 'cases', 'golden']],
  steps: [
    { node: 'golden', check: 'Your golden set', text: 'Ask your business owner to validate representative questions and expected answers. Include cases where the correct response is a refusal.', refs: ['P4'] },
    { node: 'run', check: 'Run', text: 'Run the agent on the golden set and keep the outputs for scoring.', refs: ['I1'] },
    { node: 'evaluators', check: 'Evaluators', text: 'Score with quality, agent and safety evaluators, and read their explanations, not only the numbers.', refs: ['I1', 'I2', 'V13'] },
    { node: 'thresholds', check: 'Your thresholds', text: 'Set a minimum score for each required check. Fail your build on any miss so a high average cannot hide a safety failure.', refs: ['P4'] },
    { node: 'gate', check: 'Your release gate', text: 'A GitHub Actions workflow can run agent evaluations. Configure your pipeline to require a passing result for changes to prompts, models, tools or data.', refs: ['Z6', 'Z5'] },
    { node: 'traces', check: 'Production scoring', text: 'Continuous evaluation scores production responses. It needs Application Insights connected to the project.', refs: ['I3'] },
    { node: 'cases', check: 'Your regression cases', text: 'Use Insights to find recurring failures in production traces. Add a representative example and its reviewed answer to your golden set before the next release.', refs: ['I5'] },
  ],
  mistakes: [
    'One blended score that hides a safety failure.',
    'Open questions with no known answer, so nothing can be scored against them.',
    'Thresholds set at 100 percent instead of from a measured baseline.',
    'Production failures that never become test cases.',
  ],
};

// Diagram 13: failover and spillover.
const resilienceFlow: Flow = {
  id: 'pillar-failover-spillover',
  title: 'Failover and spillover',
  caption: 'One gateway in front of provisioned and standard deployments across regions, with a separate plan for agent state.',
  synthesis: true,
  nodes: [
    { id: 'app', label: 'App', at: [0, 0] },
    { id: 'gateway', label: 'Gateway', at: [1, 0] },
    { id: 'ptu', label: 'Region A provisioned', at: [2, 0] },
    { id: 'spill', label: 'Region A standard', at: [2, 1] },
    { id: 'regionb', label: 'Region B standard', at: [1, 1] },
    { id: 'state', label: 'State stores', at: [0, 1] },
  ],
  paths: [['app', 'gateway', 'ptu', 'spill'], ['gateway', 'regionb'], ['app', 'state']],
  steps: [
    { node: 'app', check: 'Gateway front door', text: 'The app calls one gateway endpoint, never a model deployment directly.', refs: ['E1', 'E3'] },
    { node: 'ptu', check: 'Provisioned first', text: 'Traffic goes to the provisioned deployment first, where capacity is reserved.', refs: ['G2'] },
    { node: 'spill', check: 'Spillover on 429', text: 'When provisioned capacity runs out, configured spillover routes the throttled request to an active Standard (pay-as-you-go) deployment of the same model and version in the same Foundry resource.', refs: ['G3'] },
    { node: 'regionb', check: 'Cross-region', text: 'The gateway balances load or fails over across regions and endpoints.', refs: ['E1', 'E3'] },
    { node: 'state', check: 'State: active-passive', text: 'Agent state needs its own plan. There is no built-in state replication, and the recommended regional design is active-passive with mirrored networking. Deleting a project loses its thread and file data, and a deleted production thread can\u2019t be recovered, so guard these resources against deletion as well as regional outages.', refs: ['J6', 'Z12', 'Z13'] },
  ],
  mistakes: [
    'Adding model backends while the single gateway or state store remains a single point of failure.',
    'Expecting a standby project to see threads created before the failover.',
    'Counting Global deployment routing as regional disaster recovery.',
    'Choosing a recovery region where the model or deployment type isn\u2019t available.',
    'Logging the requested deployment instead of the one that served the request.',
  ],
};

// Diagram 14: the version timeline. No lifecycle-stage nodes; the
// retirement date is a deadline at the end, not a step.
const lifecycleFlow: Flow = {
  id: 'pillar-version-timeline',
  title: 'The version timeline',
  caption: 'From the notice to the switch, finished before the published retirement date.',
  synthesis: true,
  nodes: [
    { id: 'notice', label: 'New version or notice', at: [0, 0] },
    { id: 'choice', label: 'Migration choice', at: [1, 0] },
    { id: 'evaluate', label: 'Evaluate vs baseline', at: [2, 0] },
    { id: 'approve', label: 'Approve', at: [2, 1] },
    { id: 'switch', label: 'Staged switch', at: [1, 1] },
    { id: 'deadline', label: 'Retirement date', at: [0, 1] },
  ],
  paths: [['notice', 'choice', 'evaluate', 'approve', 'switch', 'deadline']],
  steps: [
    { node: 'notice', check: 'Notice reaches the pipeline', text: 'A new model version is released, or a retirement notice arrives by email to subscription owners, in Service Health or through the Models API. Route it to the release pipeline and the model owner, not one inbox. Notice periods differ by model and can be shortened for security reasons, so don\u2019t plan on one fixed period.', refs: ['L1', 'L2'] },
    { node: 'choice', check: 'Migration choice for this deployment', text: 'Check what this deployment will do. Standard-family deployments follow their upgrade setting; with no automatic upgrade, the deployment stops at retirement. Provisioned deployments migrate manually, in place or side by side; batch deployments migrate side by side; fine-tuned deployments are tuned again on the replacement base model. For a staged switch with rollback, choose side by side.', refs: ['L4', 'L2', 'L3'] },
    { node: 'evaluate', check: 'Evaluated against the baseline', text: 'Evaluate the candidate on the frozen golden set against the current baseline, and confirm API compatibility, deployment-type and regional availability, quota and cost.', refs: ['L3', 'L1'] },
    { node: 'approve', check: 'Your switch decision', text: 'Compare the replacement against your quality rubric. Have your release owner record the evidence and route any material change to model-risk review before switching.', refs: ['L3'] },
    { node: 'switch', check: 'Staged switch, rollback kept', text: 'Move traffic in stages while the old deployment still serves requests, and keep it as the rollback target until the release is accepted. Finish before the published retirement date: read it from the Models API and don\u2019t count on an extension.', refs: ['L3', 'L1'] },
  ],
  mistakes: [
    'Discovering the retirement in production.',
    'Retirement notices reaching one person\u2019s inbox instead of the release pipeline.',
    'No golden set to compare the old and new versions.',
    'Assuming every deployment upgrades itself, when provisioned, batch and fine-tuned deployments need a planned migration.',
  ],
};

export const pillarFlows: Record<string, Flow> = {
  'evaluation-quality': evaluationFlow,
  'observability-operations': resilienceFlow,
  'model-lifecycle': lifecycleFlow,
};
