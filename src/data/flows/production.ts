import type { Flow } from '../../lib/flow';

// Diagram 2: the path to production, with the evaluation gate and the feedback loop.
export const productionFlow: Flow = {
  id: 'production-path',
  title: 'The path to production',
  caption: 'An agent moves from a sandbox to production through an evaluation gate placed before the reviews, and production traces feed the next release.',
  synthesis: true,
  nodes: [
    { id: 'sandbox', label: 'Sandbox', at: [0, 0] },
    { id: 'evaluate', label: 'Evaluate (gate)', at: [1, 0] },
    { id: 'reviews', label: 'Reviews', at: [2, 0] },
    { id: 'pilot', label: 'Pilot', at: [3, 0] },
    { id: 'promote', label: 'Promote', at: [3, 1] },
    { id: 'production', label: 'Production', at: [2, 1] },
    { id: 'operate', label: 'Operate', at: [1, 1] },
    { id: 'golden', label: 'New test cases', at: [0, 1] },
  ],
  paths: [['sandbox', 'evaluate', 'reviews', 'pilot', 'promote', 'production', 'operate', 'golden', 'evaluate']],
  steps: [
    { node: 'sandbox', check: 'Your sandbox', text: 'Create a separate project and enable tracing. For your first run, use fictional data and check that the trace shows the expected calls.', refs: ['A2', 'Z15'] },
    { node: 'evaluate', check: 'Evaluation gate', text: 'Evaluate against a golden set and agreed thresholds. The gate fails the release when a threshold is missed.', refs: ['I1', 'P4'] },
    { node: 'reviews', check: 'Your review process', text: 'Bring the Well-Architected self-assessment and red-team report to your security, architecture, privacy and model-risk reviewers. Have them record what must change before a pilot.', refs: ['P5', 'V12'] },
    { node: 'pilot', check: 'Your pilot', text: 'Check the pilot environment against the approved network and identity design. Invite a small named group and assign a person to review their results before expanding access.', refs: ['P3'] },
    { node: 'promote', check: 'Same commit, each project', text: 'Promote the tested source: record the approved commit and dependency files, then package and deploy them separately into each environment\u2019s own Foundry project (development, test, production). If code or dependencies change, test again.', refs: ['Z4', 'Z5'] },
    { node: 'production', check: 'Candidate tested, rollback recorded', text: 'In production, deploy the candidate while the stable version keeps serving and test the candidate directly. Record its production version number and the stable version as the rollback target, then switch the endpoint after approval.', refs: ['Z4'] },
    { node: 'operate', check: 'Continuous evaluation', text: 'Evaluate responses as they complete. Use Monitor to track activity, duration and token use. Ask your operations owner to turn recurring failures into test cases.', refs: ['I3', 'Z3', 'Z1'] },
    { node: 'golden', check: 'Feedback loop', text: 'Production traces feed the golden set, and the next release goes through the same gate.', refs: ['I3', 'I5'] },
  ],
  mistakes: [
    'Treating the pilot as the first evaluation. The gate belongs before the reviews.',
    'Changing code or dependencies between test and production, or sharing one build artifact across projects. Promote the approved commit and package it for each project.',
    'Reusing test version numbers in production, or switching without a recorded rollback version. Production numbers its own versions, and switching back is an endpoint update, not a rebuild.',
    'No owner for operations at go-live. Hand over runbooks, the tool inventory, the evaluation and monitoring setup, a named owner and the acceptance record.',
  ],
};
