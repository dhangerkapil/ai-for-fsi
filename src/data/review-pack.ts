// Review pack: the evidence a firm's reviewers ask for before an agent goes live, grouped by who
// asks. Each item says what they ask, what to attach and which Learn source answers it. The structure follows the
// eight sections FSI teams use for a pack (service inventory, responsibility matrix, data handling, identity and
// networking, preventive controls, detective controls, model risk, operational assurance), regrouped by asker.
// Every control is written as requirement, configuration, evidence, owner and decision.

export type Asker = { id: string; label: string; who: string };
export type PackItem = { id: string; asker: string; ask: string; evidence: string; refs: string[] };

export const askers: Asker[] = [
  { id: 'security', label: 'Security architecture', who: 'Security architects and the cloud platform team' },
  { id: 'model-risk', label: 'Model risk', who: 'Model risk management and validation' },
  { id: 'third-party', label: 'Third-party risk', who: 'Vendor and third-party risk management' },
  { id: 'privacy', label: 'Privacy', who: 'Privacy office and data protection' },
  { id: 'resilience', label: 'Operational resilience', who: 'Operational resilience, business continuity and operations' },
];

export const statuses = ['Not started', 'Drafted', 'Ready'] as const;

export const packItems: PackItem[] = [
  // Security architecture
  { id: 'inventory', asker: 'security', ask: 'Which services does the agent depend on, and who owns each one?', evidence: 'A service inventory: the Foundry account and project, models, tools, knowledge stores, storage, the gateway and monitoring, each with its owner, region and the controls it inherits from shared infrastructure.', refs: ['W69'] },
  { id: 'identity', asker: 'security', ask: 'Who and what can call the agent, and with which permissions?', evidence: 'Role assignments scoped to the project or resource, with Entra ID for production access and local authentication turned off. List the agent\u2019s own identity separately from the caller\u2019s.', refs: ['D1', 'D2', 'T6'] },
  { id: 'network', asker: 'security', ask: 'Can traffic reach the agent, or leave it, outside the approved paths?', evidence: 'The network design: private endpoint for inbound access, the chosen virtual network option and the outbound paths to tools and data, with a diagram reviewers can trace.', refs: ['C1'] },
  { id: 'actions', asker: 'security', ask: 'What can the agent do without a person, and where does a person approve?', evidence: 'The tool list with each tool\u2019s permissions, and the actions that need approval before they run. Show the approval step working in a test run.', refs: ['W72'] },
  { id: 'detective', asker: 'security', ask: 'How would you know if the agent were attacked or misused?', evidence: 'Defender for Cloud AI threat protection coverage for the deployed models, the alert route into incident handling, and the policy violations view with the owner of each finding.', refs: ['Y5', 'Y4'] },

  // Model risk
  { id: 'scope', asker: 'model-risk', ask: 'What is the system under review, and what risk tier is it?', evidence: 'The whole agent as one inventory entry (model version, prompts, tools, permissions and data), its context of use and the tier it was given, with the reasoning.', refs: ['Y14'] },
  { id: 'validation', asker: 'model-risk', ask: 'How was the agent tested on your own data, and what were the results?', evidence: 'Evaluation results on a versioned dataset, with the evaluators used, the thresholds agreed in advance and the failures you accepted. Include whole conversations, not only single turns.', refs: ['I1', 'I2'] },
  { id: 'red-team', asker: 'model-risk', ask: 'What happens when someone tries to make it misbehave?', evidence: 'A red-team run with its attack categories and results, plus the stated limits of automated safety evaluations so the reviewer knows what it does not cover.', refs: ['V12', 'Y9'] },
  { id: 'monitoring', asker: 'model-risk', ask: 'How will you notice if quality drifts after release?', evidence: 'Continuous and scheduled evaluation rules, what each one scores and who is told when a score drops.', refs: ['I3'] },
  { id: 'change', asker: 'model-risk', ask: 'What change sends the agent back for review?', evidence: 'The change triggers (model version, prompt, tool, permission, routing or data), the regression tests each one runs, and the pinned model version with its retirement date.', refs: ['L3', 'L4'] },

  // Third-party risk
  { id: 'attestations', asker: 'third-party', ask: 'Which independent audit reports cover the services in scope?', evidence: 'The audit reports for each service in the inventory, downloaded from the Service Trust Portal. Match each report to a named service: one service\u2019s certification does not cover every component.', refs: ['Q3'] },
  { id: 'oversight', asker: 'third-party', ask: 'How do those reports support your own third-party assessment?', evidence: 'A mapping from the relevant SOC reports to your assessment questions, with the obligations the firm keeps for itself.', refs: ['Q4'] },
  { id: 'models', asker: 'third-party', ask: 'Who supplies each model, and on which terms?', evidence: 'Each model marked as sold by Azure or from a partner or community provider, with the terms that apply to it.', refs: ['N1', 'F3'] },

  // Privacy
  { id: 'data-flow', asker: 'privacy', ask: 'Where are prompts processed and where is data stored?', evidence: 'The deployment type and its processing boundary, the regions for stored state, and which features keep data. Show it per model and per feature, not once for the account.', refs: ['F3', 'F1'] },
  { id: 'dlp', asker: 'privacy', ask: 'Which protections apply to personal and confidential data in prompts and responses?', evidence: 'The Purview protections in place, with the Foundry prerequisites checked and the caller contexts where enforcement applies.', refs: ['Y6', 'Y11'] },
  { id: 'telemetry', asker: 'privacy', ask: 'Who can read prompts and responses in logs and traces?', evidence: 'Where traces go, who can read them, and how sensitive content in traces is restricted.', refs: ['Z2', 'J2'] },
  { id: 'keys', asker: 'privacy', ask: 'Who controls the encryption keys?', evidence: 'Customer-managed key support for each feature and storage configuration in use, with any feature that falls back to Microsoft-managed keys named.', refs: ['C6'] },
  { id: 'obligations', asker: 'privacy', ask: 'Which financial privacy obligations apply to the data the agent touches?', evidence: 'The privacy rules in scope for the use case, with the related compliance offering and the obligations the firm keeps.', refs: ['Q6'] },

  // Operational resilience
  { id: 'recovery', asker: 'resilience', ask: 'How do you recover if a region or a dependency fails?', evidence: 'A recovery plan for each dependency of the agent. The service does not replicate or back up agent state for you, so name who restores each store and how.', refs: ['J6'] },
  { id: 'records', asker: 'resilience', ask: 'Which records must be kept, and in what form?', evidence: 'The records the agent creates, the retention rule for each and whether it needs a time-stamped audit trail or non-rewriteable storage.', refs: ['Q5'] },
  { id: 'readiness', asker: 'resilience', ask: 'Has the workload had a production readiness review?', evidence: 'The Well-Architected AI workload assessment results, the gaps it found and the owner and date for each.', refs: ['P5'] },
  { id: 'operations', asker: 'resilience', ask: 'Who runs the agent day to day, and how do they see a failure?', evidence: 'The run book: telemetry destinations, the alerts that page someone, and the owner for cost and capacity.', refs: ['J1', 'S28'] },
];

// Sources for the method steps above the pack, keyed by step.
export const methodRefs = {
  scope: ['W69'],
  approve: ['F1', 'N1'],
  form: ['T6'],
  evidence: ['I1', 'I3'],
  owners: ['W36'],
  refresh: ['L3'],
};

export const packRefs = [...new Set([...Object.values(methodRefs).flat(), ...packItems.flatMap((i) => i.refs)])];
