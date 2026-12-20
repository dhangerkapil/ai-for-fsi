---
title: The model-serving foundation with chargeback
summary: Give every team governed access to many models through one front door, with limits, failover and a bill each business unit trusts.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Platform foundation
capabilities: [AI gateway, Foundry Models, Observability]
stages: ['1']
job: A platform team needs every application to reach approved models through one governed front door, with per-team limits, failover and usage that can be charged back.
built:
  - step: A GenAI gateway front door
    detail: API Management AI gateway, or the firm's own gateway, in front of Foundry deployments across deployment types and regions.
    learn: [E1, E3, E4, F1]
  - step: Token limits per client
    detail: Each calling application gets its own token limit at the gateway.
    learn: [E2]
  - step: Spillover and priority processing
    detail: Provisioned deployments spill over to standard ones, and priority processing serves latency-sensitive traffic.
    learn: [G3, G5]
  - step: Usage records joined to prices
    detail: Request-level usage records are joined to prices and reconciled to Cost Management.
    learn: [H2, H3]
hard:
  - text: Working with a gateway the firm already runs, which may not be Azure's.
    pillar: security-networking
  - text: Mixing provisioned, priority and pay-as-you-go deployments across several regions.
    pillar: capacity-throughput
  - text: Cost per team or per agent, not only per resource, and reconciled to the invoice.
    pillar: cost-billing
workshops: []
samples: [foundry-usage-metering]
evidence:
  source: C-F-9
  basis: customers
  count: 5
---
