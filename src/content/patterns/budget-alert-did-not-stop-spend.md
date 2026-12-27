---
title: "A budget alert did not stop the spend"
pillar: cost-billing
secondary: [capacity-throughput]
segments: [Payments, Insurance]
stage: Pilot
evidence: { basis: customers, count: 3 }
quote: "We had a budget set and still overran over a weekend."
why: "Azure budgets alert; they do not cut off model traffic. Quota and rate limits cap throughput, not money. Only a Foundry cost control blocks requests on spend, and only for the models and charges it counts."
worked: "Combine four controls: per-deployment quota sized to the use case; a token limit per client at the gateway (the API Management token-limit policy returns 429 on the rate limit and 403 when a quota period is used up); a Foundry cost control, a spending or token budget that blocks new requests with 429 and x-ms-budget-cause set to budget_exceeded (a streamed agent response gets HTTP 200 with an error event in the stream instead); and budget alerts that page an owner. A project's cost control counts chat completions requests without blocking them, so block those with a cost control on the Foundry resource. The cost control covers GPT and OpenAI o-series models only, not Claude; doesn't count provisioned deployments, tool charges or hosted-agent compute; has no per-user budgets; takes up to 15 minutes to apply; and lets a request run if it can't be checked in time, so keep the gateway limits and alerts. For batch or agent runs, estimate cost before the run and require approval above a set amount."
learn: [H4, E2, G1, S8, S13]
repos: [foundry-usage-metering, batch-web-iq-search-optimization]
---
