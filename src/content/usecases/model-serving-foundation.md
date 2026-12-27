---
title: The model-serving foundation with chargeback
summary: Give every team governed access to many models through one front door, with limits, a tested fallback and a bill each business unit can reconcile.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Platform foundation
capabilities: [AI gateway, Foundry Models, Observability]
stages: ['1']
job: A platform team needs every application to reach approved models through one governed front door, with per-team limits, failover and usage that can be charged back.
acceptance: "FinOps withholds one usage record from a fictional billing period. Verify that the allocation report shows the unexplained difference separately and that the owner holds chargeback until the missing record is reconciled."
built:
  - step: A GenAI gateway front door
    detail: API Management AI gateway, or the firm's own gateway, in front of Foundry deployments across deployment types and regions.
    learn: [E1, E3, E4, F1]
  - step: Size team limits against the shared deployment
    detail: Use a distinct counter key per team. Each regional or workspace gateway in API Management counts that key separately. Split the allowance across gateways and size all teams' limits together against the shared deployment. A counter does not reserve throughput. Test two callers bursting at once and check backend responses because concurrent requests can briefly overshoot.
    learn: [E2, S10]
  - step: Optional spillover, counted separately
    detail: Spillover is optional configuration to a standard deployment of the same model and version in the same Foundry resource; if that deployment fails too, the caller gets its error, and the spillover headers appear even on failure, so attempts and successes are counted separately.
    learn: [G3]
  - step: Priority processing where it is eligible
    detail: Priority processing applies to an eligible Global Standard or US Data Zone Standard deployment, not to the provisioned one.
    learn: [G5]
  - step: Usage records joined to prices
    detail: Have the gateway owner log team, deployment, time and response usage. On direct Azure OpenAI calls, test the sample's observed match between apim-request-id and CorrelationId in Foundry diagnostics. Model Router logs a different ID, so use response usage and track the routing fee separately. FinOps investigates unmatched records and reconciles costs with Cost Management before charging teams.
    learn: [GH:foundry-usage-metering, N6, S47, H2, H3]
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
  challenge: cost-per-team
  basis: customers
  count: 5
---
