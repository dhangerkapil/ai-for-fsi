import type { Flow } from '../../lib/flow';

// Diagram 10: controls produce evidence, and evidence goes to review.
export const governanceFlow: Flow = {
  id: 'governance-controls-evidence',
  title: 'Controls to evidence to review',
  caption: 'Policy, threat protection and data security each produce signals; evaluations and traces add evidence about behavior. The review pack brings them to the people who sign off.',
  synthesis: true,
  nodes: [
    { id: 'policy', label: 'Azure Policy', at: [0, 0] },
    { id: 'defender', label: 'Defender for Cloud', at: [1, 0] },
    { id: 'purview', label: 'Microsoft Purview', at: [2, 0] },
    { id: 'view', label: 'Governance view', at: [1, 1] },
    { id: 'evals', label: 'Evaluations, red team', at: [0, 2] },
    { id: 'pack', label: 'Review pack', at: [1, 2] },
    { id: 'traces', label: 'Traces', at: [2, 2] },
    { id: 'reviewers', label: 'Reviewers sign off', at: [1, 3] },
  ],
  paths: [['policy', 'view'], ['defender', 'view'], ['purview', 'view'], ['view', 'pack', 'reviewers'], ['evals', 'pack'], ['traces', 'pack']],
  steps: [
    { node: 'policy', check: 'Policy at deployment', text: 'Use the built-in approved models and eligibility requirements policies to check model identity and attributes. To limit processing locations, write a custom Azure Policy rule for the deployment SKU.', refs: ['Y2', 'F1', 'Y16'] },
    { node: 'defender', check: 'Defender', text: 'Defender for Cloud AI threat protection raises alerts for supported models, with incident handling through Defender XDR.', refs: ['Y5'] },
    { node: 'purview', check: 'Purview', text: 'Microsoft Purview applies data security and compliance protections to Foundry apps. Check the Foundry prerequisites first: enforcement depends on how the app integrates and who calls it.', refs: ['Y6', 'Y11'] },
    { node: 'evals', check: 'Evaluations', text: 'Evaluations measure quality and safety on saved outputs, simulated conversations or production traces, and the AI Red Teaming Agent adds a safety assessment before release.', refs: ['I1', 'V12'] },
    { node: 'traces', check: 'Traces', text: 'Traces record each run as ordered spans across the agent\u2019s components, so a reviewer can see what the agent did.', refs: ['Z2'] },
    { node: 'view', check: 'One view', text: 'Compliance in Foundry shows policy violations by policy or by affected asset. Purview and Defender coverage are configured separately, each with its own prerequisites and scope.', refs: ['Y4', 'K6'] },
    { node: 'pack', check: 'Review pack', text: 'The review pack collects the evidence for the security, risk and compliance sign-off. The Well-Architected AI workload assessment can add a readiness review as one input.', refs: ['P5'] },
  ],
  mistakes: [
    'Reading an approval of the model service as approval of every service the agent depends on.',
    'Assuming that whoever can see a finding in the governance view can also fix it. Seeing a violation and changing the resource are separate permissions.',
    'Turning on Purview or Defender integration and assuming it covers every app, without checking each integration\u2019s prerequisites and scope.',
  ],
};

// Diagram 11: the model risk loop for an agent, not only its model.
export const modelRiskFlow: Flow = {
  id: 'governance-model-risk-loop',
  title: 'The model risk loop',
  caption: 'The system under review is the whole agent: model version, prompts, tools, permissions and data. A change sends it back to validation.',
  synthesis: true,
  nodes: [
    { id: 'inventory', label: 'Inventory', at: [0, 0] },
    { id: 'tier', label: 'Risk tier', at: [1, 0] },
    { id: 'validate', label: 'Validate', at: [2, 0] },
    { id: 'approve', label: 'Approve with evidence', at: [2, 1] },
    { id: 'deploy', label: 'Deploy pinned version', at: [2, 2] },
    { id: 'monitor', label: 'Monitor', at: [1, 2] },
    { id: 'change', label: 'Change triggers review', at: [0, 2] },
    { id: 'retire', label: 'Retire or migrate', at: [0, 1] },
  ],
  paths: [['inventory', 'tier', 'validate', 'approve', 'deploy', 'monitor', 'change'], ['change', 'validate'], ['change', 'retire']],
  steps: [
    { node: 'inventory', check: 'Inventory', text: 'Inventory every model, agent, prompt and tool as one system, so the governance view and the risk register describe the same thing.', refs: ['Y14', 'K6'] },
    { node: 'tier', check: 'Your risk tier', text: 'Have your risk owner classify the use case by the decisions the agent influences, the data it reads and the actions it can take without a person. Record the reasons for the tier.', refs: ['Y14'] },
    { node: 'validate', check: 'Validate', text: 'Validate on your own data with evaluators, whole conversations and simulated attacks from the AI Red Teaming Agent.', refs: ['I1', 'V12'] },
    { node: 'approve', check: 'Your approval process', text: 'Include the readiness self-assessment with test results, known limits and controls. Ask your risk owner to record the decision and any conditions for deployment.', refs: ['P5'] },
    { node: 'deploy', check: 'Pinned version', text: 'Deploy a pinned model version. Where the deployment offers an upgrade setting, choose it on purpose: a manually managed deployment stops working if its model retires first.', refs: ['L4'] },
    { node: 'monitor', check: 'Monitor', text: 'Monitor with continuous evaluation rules on completed responses and scheduled rules that replay fixed queries.', refs: ['I3'] },
    { node: 'change', check: 'Your change policy', text: 'Track retirement dates and plan migrations. Require regression tests for changes to models, prompts, tools, permissions, routing or data. Send material changes back to your validator.', refs: ['L1', 'L3'] },
    { node: 'retire', check: 'Retire', text: 'Look up the retirement date and the suggested replacement, then migrate through the evaluation and staged release before that date.', refs: ['L2', 'L3'] },
  ],
  mistakes: [
    'Approving the model and not the application around it, so a new prompt or tool goes live without review.',
    'Letting a deployment follow new default versions while the approval names a specific version.',
    'Finding the retirement date after the notice period has started, with no evaluation set ready for the replacement.',
  ],
};

// Diagram 20: a policy finding reaches the team that can fix it.
export const policyFlow: Flow = {
  id: 'governance-policy-finding',
  title: 'A policy finding reaches its owner',
  caption: 'Your firm approves exceptions. For an Azure Policy finding, the approval ticket alone leaves the policy in force. Verify the exemption on the affected resource and assignment.',
  synthesis: true,
  nodes: [
    { id: 'assignment', label: 'Policy assignment', at: [0, 0] },
    { id: 'resource', label: 'Non-compliant resource', at: [1, 0] },
    { id: 'view', label: 'Governance view', at: [2, 0] },
    { id: 'owner', label: 'Owning team', at: [2, 1] },
    { id: 'fix', label: 'Fix or exception', at: [1, 1] },
    { id: 'recheck', label: 'Re-check', at: [0, 1] },
  ],
  paths: [['assignment', 'resource', 'view', 'owner', 'fix', 'recheck']],
  steps: [
    { node: 'assignment', check: 'Policy evaluates', text: 'The two built-in model policies check approved models and eligibility requirements. Use a custom rule for the deployment type (SKU).', refs: ['Y2', 'F1', 'Y16'] },
    { node: 'resource', check: 'Finding raised', text: 'The resource is flagged non-compliant. Defender recommendations and Purview signals add to the picture.', refs: ['Y4', 'Y5', 'Y11'] },
    { node: 'owner', check: 'Route to the resource owner', text: 'Viewing a violation doesn’t necessarily give you permission to fix it. Use the affected asset and your inventory to identify the owner and confirm their access before assigning the fix.', refs: ['Y4', 'K6'] },
    { node: 'fix', check: 'Fix or approved exception', text: 'Use the Asset tab to identify the resource. Have its owner correct the setting in the service that manages it. For an approved Azure Policy exception, have an authorized administrator create an exemption for that resource and assignment. Set expiresOn and record the owner, approver and ticket in metadata.', refs: ['Y4', 'Y20'] },
    { node: 'recheck', check: 'Re-checked', text: 'Compliance is evaluated again, and the result is kept as evidence for the review pack.', refs: ['Y4'] },
  ],
  mistakes: [
    'Findings land with a platform team that can see them but can\u2019t change the resource.',
    'Exceptions with no expiry date or named owner, which quietly become permanent.',
    'Reading a new feature of an approved service as already approved.',
  ],
};

// Diagram 21: one control mapped to the artifact that proves it.
export const evidenceFlow: Flow = {
  id: 'governance-control-evidence',
  title: 'One control mapped to its evidence',
  caption: 'For each control, name where the setting lives, what proves it is in force, who keeps the proof and when it is refreshed.',
  synthesis: true,
  nodes: [
    { id: 'control', label: 'Control', at: [0, 0] },
    { id: 'setting', label: 'Setting location', at: [1, 0] },
    { id: 'proof', label: 'Export or report', at: [2, 0] },
    { id: 'keeper', label: 'Keeper', at: [2, 1] },
    { id: 'refresh', label: 'Refresh cycle', at: [1, 1] },
  ],
  paths: [['control', 'setting', 'proof', 'keeper', 'refresh'], ['refresh', 'control']],
  steps: [
    { node: 'control', check: 'Control', text: 'Name the control: no key-based access, no public network path, content checks on, your own encryption key.', refs: ['T6', 'U1', 'K3', 'C6'] },
    { node: 'setting', check: 'Setting located', text: 'Point to where each setting lives: local authentication on the resource, public network access on the resource, the guardrail configuration, the key configuration.', refs: ['T6', 'U1', 'K3', 'C6'] },
    { node: 'proof', check: 'Proof named', text: 'Keep the relevant policy report, alert, evaluation or trace. After disabling local authentication, allow for propagation and verify that a data-plane request with the old key returns HTTP 401 before accepting the change.', refs: ['T6', 'Y4', 'Y5', 'Y11', 'I1', 'Z2'] },
    { node: 'keeper', check: 'Your evidence owner', text: 'Use the readiness self-assessment to find gaps. For each control, record who keeps the proof, where it lives and how a reviewer can retrieve it.', refs: ['P5'] },
    { node: 'refresh', check: 'Your refresh schedule', text: 'Set a review interval for each control and refresh its evidence on release. Between releases, scheduled evaluation rules can score recent traces or rerun fixed queries.', refs: ['I3'] },
  ],
  mistakes: [
    'Screenshots with no date or scope offered as evidence.',
    'Evidence for the model only, not for the tools, permissions and data around it.',
  ],
};

// Diagram 22: a reviewer checks and exports the pack. Steps 2 to 4 are the firm's
// own review process; the cited pages back the evidence and the controls under it, not the routing or the sign-off.
export const reviewPackFlow: Flow = {
  id: 'governance-review-pack',
  title: 'A reviewer checks and exports the pack',
  caption: 'The pack gathers the evidence, the reviewer checks it item by item, gaps go back to owners and the firm records the decision in its own system.',
  synthesis: true,
  nodes: [
    { id: 'sources', label: 'Assemble evidence', at: [0, 0] },
    { id: 'reviewer', label: 'Review controls', at: [1, 0] },
    { id: 'gaps', label: 'Resolve gaps', at: [2, 0] },
    { id: 'record', label: 'Record decision', at: [1, 1] },
    { id: 'pack', label: 'Reopen on change', at: [0, 1] },
  ],
  paths: [['sources', 'reviewer', 'gaps', 'record', 'pack', 'sources'], ['reviewer', 'record']],
  steps: [
    { node: 'sources', check: 'Your evidence pack', text: 'Record the design, data flows, control settings, costs and known limits. Attach evaluation results, a red-team report and sample traces. Decide who will keep each item and how reviewers will access it.', refs: ['W69', 'I1', 'V12', 'Z2'] },
    { node: 'reviewer', check: 'Checked item by item', text: 'Your process: the reviewer checks each item against its control. The Well-Architected AI workload assessment can add a self-assessment and recommendations as one input.', refs: ['P5', 'W69'] },
    { node: 'gaps', check: 'Your follow-up process', text: 'Give each gap an owner and a due date. For a cost overrun, ask the person responsible for cost oversight to supply a revised estimate and evidence of the fix.', refs: ['S28'] },
    { node: 'record', check: 'Record the decision', text: 'Export the Markdown cover sheet in this browser. Have your firm record the reviewer, the decision and the version it covers in its own system of record.', refs: ['W69'] },
    { node: 'pack', check: 'Your review trigger', text: 'Evaluate the replacement model before a migration. Reopen your pack for this or another material change and replace the evidence for affected controls.', refs: ['L3'] },
  ],
  mistakes: [
    'Bringing slides instead of evidence: a reviewer can\u2019t check a summary against a control.',
    'Leaving the pack as it was after a prompt, tool or permission change, so the approval describes a system that no longer exists.',
  ],
};