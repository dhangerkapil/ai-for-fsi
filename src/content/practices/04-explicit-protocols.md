---
number: 4
title: "Design long-running work, approvals and cancellation as explicit protocols"
part: "Design and security"
pillar: agent-design
summary: "Plan for a crash, retry or stop request so the business outcome is always explainable. For a long job, save the authorized intent with a stable operation ID, use actions that are safe to repeat, keep the downstream system's receipt, and reconcile before you retry. Tie each approval to the exact action, arguments, approver, version and expiry, and enforce it in the runtime rather than trusting metadata. Cancellation starts in your application's own interface and has to reach the work that is actually running."
watchFor:
  - "Treating a successful cancel response or a saved checkpoint as proof that recovery works."
  - "Accepting a model's statement as an approval record."
  - "Assuming an operation key guarantees exactly-once execution."
check: "In a test environment, injected failures around effects, checkpoints, callbacks, approvals, disconnects and cancellation, with the business outcome and next turn's history checked."
learn: [W87, W88, W72, W90]
post: multi-agent-production-part-1
features: ["Resilient long-running execution"]
---
