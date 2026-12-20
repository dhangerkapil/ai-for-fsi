---
title: "We can see cost per resource, but not per agent or per team"
pillar: cost-billing
secondary: []
segments: [Cross-FSI]
stage: Pilot
evidence: { source: C-F-9, basis: customers, count: 5 }
quote: "Finance wants chargeback by line of business, and our bill stops at the deployment."
why: "Native cost views attribute spend by subscription, resource, project, deployment, meter and tag. Shared deployments serve many applications, so per-application or per-agent cost has to be allocated from usage data."
worked: "Capture usage per request (caller, application, agent, cost center, model, input and output tokens, correlation ID, no prompt text) at the gateway or through diagnostic settings into Log Analytics. Join it to prices, then reconcile to Azure Cost Management, which shows what you are actually billed. Report cost per useful outcome next to cost per token."
learn: [H2, H3, E1]
repos: [foundry-usage-metering]
---
