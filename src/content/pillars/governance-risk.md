---
title: "Governance, risk and compliance"
short: "Governance & risk"
order: 7
icon: scale
summary: "No single control covers everything. Content guardrails, gateway limits, code limits and network controls each own different risks, and retention is an architecture property, not a contract clause."
whyItHappens: "Teams expect content guardrails to rate-limit runaway tool calls, or protected material detection to know their own documents. They sign for no retention and then turn on features that store content. Customer-managed key coverage differs by feature, and new obligations such as labeling AI-generated content arrive without a named owner."
whatWorks:
  - step: "Build a control-coverage matrix"
    detail: "Content guardrails at the documented intervention points; token and request limits in the gateway; timeouts, maximum tool calls, turns and spend caps in agent code; network controls at the perimeter. The tool intervention points work only for supported tools."
    learn: [K2, K3, E2]
  - step: "Start with a small set of high-value controls"
    detail: "Prompt-attack detection on inputs and tool results, PII handling and harmful-content filters at your policy severity. Measure latency and false blocks on real samples, then add more. Keep the settings in code."
    learn: [K2, K3]
  - step: "Treat retention as an architecture property"
    detail: "List every feature that stores content (responses, conversations, files, traces), use stateless options where required, and decide what records you must keep for holds and discovery."
    learn: [F3, J2, Q5]
  - step: "Document what customer-managed keys cover"
    detail: "List the data, store and key for each feature. With fully managed hosting, session $HOME and memory snapshots fall outside customer-managed key coverage. On your own AKS cluster, verify Storage CMK on the hosting account for session $HOME archives separately from application storage and the standard agent data stores."
    learn: [C6, C2, Z17]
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
    fix: "Fully managed hosting stores session $HOME or memory snapshots without customer-managed keys. On your own AKS cluster, verify Storage CMK on the hosting account for session $HOME archives. Record its ID and key separately from application storage."
  - id: provenance
    question: "Is someone accountable for labeling AI-generated content?"
    fix: "Name an owner and inventory which outputs are AI-generated and where they go."
---
