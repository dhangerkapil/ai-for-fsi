---
title: "Which division used how many tokens, and why is partner-model cost so hard to see?"
pillar: cost-billing
secondary: [multi-model]
segments: [Cross-FSI]
stage: Pilot
evidence: { basis: customers-at-least, count: 4 }
quote: "We paused a workload because we could not put a cost control on it."
why: "Native cost views are uneven across providers: partner models bill through Azure Marketplace (Claude in Claude Consumption Units), other partner-model meters appear under the resource group rather than the Foundry resource, project-level cost allocation does not cover them, and many firms have no gateway capturing every request."
worked: "Put one inference layer (the gateway) in front of every provider so each request carries a caller, application and cost-center tag, then map tokens to price. Use Foundry cost management and Azure Cost Management tags for the features your approval policy allows, reconcile partner-model billing against token usage, and report cost per useful outcome. Base production commitments on features your approval policy allows."
learn: [H2, H3, H5]
repos: [foundry-usage-metering]
---
