---
title: Agent-assisted payments and commerce
summary: Let an agent find, compare and prepare a purchase or payment while a person keeps control of the money.
segments: [Payments, Banking]
pattern: Transactional agent
capabilities: [Hosted agents, Agent Framework workflows, Tools and MCP, Guardrails, Observability]
stages: ['3']
job: A customer or employee wants an agent to do the legwork of a purchase or payment, and the firm needs every money movement approved, limited, traceable and safe to retry.
acceptance: "The payments owner changes a fictional cart after approval. Check that execution stops and fresh approval is required, even if the new total is identical. Retain both cart versions and the decision."
built:
  - step: Two samples, two outcomes
    detail: In the commerce sample an agent can pay inside approved limits (simulated orders, with an optional sandbox authorization that is never captured); in the decision-model sample the outcome is a decision and a message, and no payment starts.
    learn: [P1]
  - step: Approval of the exact payment, then a coded re-check
    detail: The customer approves the exact payee and amount, and your code compares the parameters about to execute with the approved ones, instead of trusting the prompt as the limit.
    learn: [W72]
  - step: A purchase ledger, claimed before the call
    detail: In the commerce sample, a purchase is claimed once and recorded as dispatching before the provider call; while its outcome is unknown (a timeout or lost acknowledgment), no further attempt runs, from a retry, a restart or a fresh consent, until a read-only lookup settles it. Your application adds provider deduplication where the provider supports it, one idempotency key bound to one approved operation, and a compensating step for a completed payment.
    learn: [W63]
  - step: Secrets and tracing
    detail: Secrets sit in Key Vault behind managed identity, and every step is traced with OpenTelemetry.
    learn: [D1, J1]
hard:
  - text: 'Recovery you can test: simulate a lost acknowledgment after dispatch and confirm that no second attempt runs, from a retry, a restart or a fresh consent, until a read-only lookup has settled the first.'
    pillar: agent-design
  - text: Testing the failure cases, including approval timeout and cancellation mid-run.
    pillar: evaluation-quality
  - text: Fraud and abuse testing, and clear accountability for every approved payment.
    pillar: governance-risk
workshops: []
samples: [decision-model-multi-agent-payments, agentic-commerce]
evidence:
  challenge: agent-that-moves-money
  basis: customers
  count: 3
---
