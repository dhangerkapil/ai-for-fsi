---
title: Reconcile Claude consumption units
summary: Log tokens per request, convert them to Claude Consumption Units with the published model rates, and reconcile monthly to the billed quantity while you keep planning capacity in tokens.
audience: [FinOps teams, Platform engineers]
pillars: [cost-billing, multi-model]
whenYouNeedIt: You run Claude models in Foundry and the bill doesn't match your token logs.
checks:
  - Input and output tokens are logged per request, per model, for every Claude caller.
  - A monthly reconciliation of converted tokens against the billed CCU quantity, with gaps explained by model and day.
  - Capacity plans for Claude deployments are written in tokens and requests per minute.
  - The data and privacy terms for the hosting option you use are reviewed and recorded.
traps:
  - Comparing raw token counts to the bill without converting them at each model's rate.
  - Planning capacity in CCUs instead of tokens and requests per minute.
  - Assuming Claude data handling matches other models. It depends on the hosting option.
learn: [H5, F6, N4, N5]
reviewed: "2026-12-19"
---
## Steps

1. Before you deploy, check subscription eligibility, region support for the exact model and deployment type, and permission to subscribe to Marketplace offers. Review the offer terms.
2. Log input and output tokens per request and per model, at the gateway or in the SDK client.
3. Convert tokens to Claude Consumption Units (CCUs) with the model rates published on the CCU billing page. Keep the rate table versioned so you can re-run past months.
4. Reconcile every month against the billed CCU quantity in Azure Cost Management. Investigate gaps by model and by day; a gap on one day usually points to a caller that bypassed your logging.
5. Keep capacity planning in tokens and requests per minute, as the billing page states. CCUs are a billing unit, not a capacity unit.
6. Review the data and privacy terms for Claude models separately from other models. The Azure-hosted option keeps prompts and outputs on Azure; with provider-hosted processing, data can be processed outside Azure and outside the selected geography. Record which option each deployment uses.
