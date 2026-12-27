---
title: Reconcile Claude consumption units
summary: Log tokens per request, convert them to Claude Consumption Units with the published model rates, and reconcile monthly to the billed quantity while you keep planning capacity in tokens.
audience: [FinOps teams, Platform engineers]
pillars: [cost-billing, multi-model]
whenYouNeedIt: You run Claude models in Foundry and the bill doesn't match your token logs.
checks:
  - Input, output, cache-write and cache-read tokens are logged per request, per model, for every Claude caller.
  - A monthly reconciliation of converted tokens against the billed CCU quantity, with gaps explained by model and day.
  - Capacity plans for Claude deployments are written in tokens and requests per minute.
  - The privacy owner has recorded the provider’s terms for both options and the processing location for each deployment.
traps:
  - Comparing raw token counts to the bill without converting them at each model's rate, or converting cache reads and writes at the input rate.
  - Planning capacity in CCUs instead of tokens and requests per minute.
  - Assuming that hosting on Azure changes who processes the data. Review the provider’s terms separately.
learn: [H5, F6, N4, N5]
stepRefs: [[N5, N4], [H5], [H5, N4], [H5], [H5], [H5], [F6]]
reviewed: "2026-12-21"
---
## Steps

1. Before you deploy, check subscription eligibility, region support for the exact model and deployment type, and permission to subscribe to Marketplace offers. Review the offer terms.
2. Verify which billing plan the deployment uses before you convert anything. Deployments that still bill on an existing per-model plan are reconciled separately, at that plan's rates, not in CCUs.
3. Log input, output, cache-read and cache-write tokens per request and per model, at the gateway or in the SDK client. Foundry provides no built-in content filtering for Claude at deployment time. Configure AI content safety during inference and record which checks run and who owns them.
4. Convert tokens to Claude Consumption Units (CCUs) the way the bill does. Price each usage type (input, output, cache write and cache read) at the published rate for that model and usage type when the call ran. Check the separate cache rates before you total the line items. Apply any contractual discount, such as an Azure Marketplace private offer. Divide the resulting amount by the fixed CCU price published on the Claude offer on Azure Marketplace. Keep the rate table versioned with effective dates so you can re-run past months. A worked calculation with fictional rates, discount and CCU price, not real ones:
   - Input: 40 million tokens × 2.00 USD per million = 80.00 USD
   - Output: 8 million tokens × 10.00 USD per million = 80.00 USD
   - Cache write: 5 million tokens × 2.50 USD per million = 12.50 USD
   - Cache read: 20 million tokens × 0.20 USD per million = 4.00 USD
   - Subtotal 176.50 USD, less a 10% contractual discount = 158.85 USD
   - 158.85 USD ÷ 0.05 USD per CCU = 3,177 CCU, metered hourly and invoiced monthly as one line: 3,177 CCU × 0.05 USD = 158.85 USD before tax
5. Reconcile every month against the billed CCU quantity in Azure Cost Management. Investigate gaps by model and by day; a gap on one day usually points to a caller that bypassed your logging.
6. Keep capacity planning in tokens and requests per minute, as the billing page states. CCUs are a billing unit, not a capacity unit.
7. For both hosting options, the Claude provider sells and operates the model and acts as an independent data processor for prompts and outputs under its own terms. The Azure-hosted option keeps prompts and outputs on Azure; with provider-hosted processing, data can be processed outside Azure and outside the selected geography. Record which option each deployment uses.
