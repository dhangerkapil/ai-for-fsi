---
title: "Our partner-model bill does not match our token counts"
pillar: cost-billing
secondary: [multi-model]
segments: [Payments, "Capital Markets", Insurance]
stage: Pilot
evidence: { source: C-F-11, basis: customers, count: 3 }
quote: "The invoice line and our usage logs simply do not line up."
why: "Some partner models bill in their own consumption units rather than per token, so the invoice and the usage logs use different units."
worked: "Log tokens per request, convert with the published unit rules (for Claude, Claude Consumption Units at the applicable model rates) and reconcile monthly against the billed quantity. Keep the conversion in the chargeback model, not in a spreadsheet one person owns."
learn: [H5, F6, N4]
repos: [foundry-usage-metering]
---
