---
title: "Governance, risk and compliance"
short: "Governance & risk"
order: 7
icon: scale
summary: "No single control covers everything. Content guardrails, gateway limits, code limits and network controls each own different risks, and retention is an architecture property, not a contract clause."
whyItHappens: "Teams expect content guardrails to rate-limit runaway tool calls, or protected material detection to know their own documents. They sign for no retention and then turn on features that store content. Customer-managed key coverage differs by feature, and new obligations such as labeling AI-generated content arrive without a named owner."
whatWorks:
  - step: "Build a control-coverage matrix"
    detail: "Content guardrails at the documented intervention points; token and request limits in the gateway; timeouts, maximum tool calls, turns and spend caps in agent code; network controls at the perimeter. Agent guardrails and the tool intervention points are in preview."
    learn: [K2, K3, E2]
  - step: "Start with a small set of high-value controls"
    detail: "Prompt-attack detection on inputs and tool results, PII handling and harmful-content filters at your policy severity. Measure latency and false blocks on real samples, then add more. Keep the settings in code."
    learn: [K2, K3]
  - step: "Treat retention as an architecture property"
    detail: "List every feature that stores content (responses, conversations, files, traces), use stateless options where required, and decide what records you must keep for holds and discovery."
    learn: [F3, J2, Q5]
  - step: "Document what customer-managed keys cover"
    detail: "For each feature, record what is stored, where, and whether your key covers it. Use the standard agent setup with your own resources when all stateful data must be under your keys. Fully managed hosted agents store session $HOME and memory snapshots (preview) without customer-managed keys, so keep that state out of hosted sessions or run the agent on your own compute."
    learn: [C6, C2]
  - step: "Assign an owner for AI-content provenance"
    detail: "Inventory AI-generated outputs and check which provenance features cover your model and media type. Editing or resaving content can remove provenance information."
    learn: [K4, K5]
checklist:
  - "A control-coverage matrix names the layer that owns each risk, with allow and block tests."
  - "Every feature that stores content is listed, with retention and access decided."
  - "Customer-managed key coverage is documented per feature."
  - "Governance integrations are enabled with a known scope and an owner."
  - "There is a named owner for labeling AI-generated content."
learn: [K2, K3, K6, C6, F3, K4]
guides: [layer-controls-for-agents, security-and-architecture-review]
selfCheck:
  - id: coverage-matrix
    question: "Do you have a matrix that says which control layer owns each risk?"
    fix: "Map risks to guardrails, gateway, agent code and network and test each with allow and block cases."
  - id: guardrail-latency
    question: "Have you measured guardrail latency and false blocks on real traffic?"
    fix: "Run a sample of real requests with the chosen controls and record latency and false positives."
  - id: retention
    question: "Is every feature that stores content listed with a retention decision?"
    fix: "Inventory stateful features and switch to stateless options where retention is not allowed."
  - id: cmk
    question: "Do you know exactly what your customer-managed key encrypts?"
    fix: "Document coverage per feature and use your own resources for stateful agent data where required. Hosted-agent session $HOME and memory snapshots (preview) are not covered by your key, so keep that state out of hosted sessions or run the agent on your own compute."
  - id: provenance
    question: "Is someone accountable for labeling AI-generated content?"
    fix: "Name an owner and inventory which outputs are AI-generated and where they go."
---
