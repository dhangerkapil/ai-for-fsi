---
title: "Which division used how many tokens, and why is partner-model cost so hard to see?"
pillar: cost-billing
secondary: [multi-model]
segments: [Cross-FSI]
stage: Pilot
evidence: { source: C-RA-9, basis: customers-at-least, count: 4 }
quote: "We paused a workload because we could not put a cost control on it."
why: "Native cost views are uneven across providers, partner-model billing does not show tokens directly, and many firms have no gateway capturing every request."
worked: "Put one inference layer (the gateway) in front of every provider so each request carries a caller, application and cost-center tag, then map tokens to price. Use Foundry cost management and Azure Cost Management tags for what is GA, reconcile partner-model billing against token usage, and report cost per useful outcome. Use GA features for production commitments."
learn: [H2, H3, H5]
repos: [foundry-usage-metering]
---
