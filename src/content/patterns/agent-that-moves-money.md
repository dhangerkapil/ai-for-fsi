---
title: "Agents that move money"
pillar: agent-design
secondary: [governance-risk]
segments: [Payments, Banking]
stage: Explore
evidence: { basis: customers, count: 3 }
quote: "An agent that moves money needs more than a good prompt."
why: "Prompts cannot enforce limits, approvals or idempotency. Effects on money need controls outside the model."
worked: "The agent proposes; a person approves the exact amount and payee; a mandate limits the amount and expires; every call is authenticated and signed; each approval gets one stable operation ID that every attempt carries, and a ledger entry is written before each external call; if the acknowledgment is lost, the outcome is held as unknown until a lookup at the provider by that ID shows whether it settled, and only a confirmed no-record is retried; secrets sit in Key Vault behind managed identity; every step is traced. Test approval timeout, duplicate submit, cancellation mid-run, and a lost acknowledgment that must end in exactly one settlement."
learn: [P1, D4, D6, K1, T4, J1]
repos: [decision-model-multi-agent-payments]
---
