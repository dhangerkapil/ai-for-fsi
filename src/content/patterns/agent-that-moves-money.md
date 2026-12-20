---
title: "Agents that move money"
pillar: agent-design
secondary: [governance-risk]
segments: [Payments, Banking]
stage: Explore
evidence: { source: C-F-25, basis: customers, count: 3 }
quote: "An agent that moves money needs more than a good prompt."
why: "Prompts cannot enforce limits, approvals or idempotency. Effects on money need controls outside the model."
worked: "The agent proposes; a person approves the exact amount and payee; a mandate limits the amount and expires; every call is authenticated and signed; a ledger entry is written before each external call so retries are safe; secrets sit in Key Vault behind managed identity; every step is traced. Test approval timeout, duplicate submit, lost acknowledgment and cancellation mid-run."
learn: [P1, D4, D6, K1]
repos: [decision-model-multi-agent-payments]
---
