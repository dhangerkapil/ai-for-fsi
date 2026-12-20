---
title: "A budget alert did not stop the spend"
pillar: cost-billing
secondary: [capacity-throughput]
segments: [Payments, Insurance]
stage: Pilot
evidence: { source: C-F-10, basis: customers, count: 3 }
quote: "We had a budget set and still overran over a weekend."
why: "Azure budgets alert; they do not cut off model traffic. Quota and rate limits cap throughput, not money."
worked: "Combine three controls: per-deployment quota sized to the use case; a token limit per client at the gateway (the API Management token-limit policy returns 429 on the rate limit and 403 when a quota period is used up); and budget alerts that page an owner. For batch or agent runs, estimate cost before the run and require approval above a set amount."
learn: [H4, E2, G1]
repos: [foundry-usage-metering, batch-web-iq-search-optimization]
---
