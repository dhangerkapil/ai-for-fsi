---
title: Claude models in Foundry for engineering and analysis teams
summary: Use Claude models under the firm's Azure controls for coding assistance, document analysis and agent work.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Platform foundation
capabilities: [Foundry Models, Prompt agents, AI gateway]
stages: ['1', '3']
job: Engineering and analysis teams want Claude models, and the firm needs them under the same identity, network, billing and data controls as its other models.
built:
  - step: Claude deployments in Foundry
    detail: Deploy Claude models in a Foundry resource the platform team governs.
    learn: [N4, N5]
  - step: The model-specific endpoint
    detail: Call the endpoint the model requires, behind the same gateway as other models.
    learn: [A4]
  - step: Consumption-unit billing reconciled to usage
    detail: Reconcile Claude Consumption Units on the bill to your own token records.
    learn: [H5]
  - step: Review the data terms for the model
    detail: Review the data, privacy and security terms that apply to Claude models before approval.
    learn: [F6]
hard:
  - text: Reconciling consumption-unit billing to token counts per team.
    pillar: cost-billing
  - text: Regional availability for the models and features you need.
    pillar: data-residency
  - text: Data terms that differ per model, reviewed before each new model is approved.
    pillar: governance-risk
workshops: [foundry-claude-workshop]
samples: []
evidence:
  source: C-F-11
  basis: customers
  count: 3
---
