---
title: "We can see cost per project and agent, but not per team or application"
pillar: cost-billing
secondary: []
segments: [Cross-FSI]
stage: Pilot
evidence: { basis: customers, count: 5 }
quote: "Finance wants chargeback by line of business, and our bill stops at the deployment."
why: "Native cost views attribute spend by subscription, resource, project, deployment, meter and tag. Shared deployments serve many applications, so per-application or per-agent cost has to be allocated from usage data."
worked: "Record caller, application, agent, cost center, model, input and output tokens and a request ID in the app or gateway. Keep prompt text out. Diagnostic logs don't supply business attributes such as cost center. Join the usage to prices, then reconcile to the closed period in Azure Cost Management. Show the unallocated balance and cost per useful outcome alongside cost per token."
learn: [H2, H3, E1, Z9, S47, S48]
repos: [foundry-usage-metering]
---
