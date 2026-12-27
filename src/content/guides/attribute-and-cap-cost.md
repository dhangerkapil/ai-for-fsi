---
title: Attribute and cap AI cost
summary: Tag resources, capture usage per request, allocate cost to applications and teams, reconcile each closed month to the invoice, and bound spend with quota, token limits, Foundry cost controls and budget alerts.
audience: [FinOps teams, Platform engineers, Product owners]
pillars: [cost-billing, observability-operations]
whenYouNeedIt: Finance asks for chargeback, or a workload is paused because nobody can bound its cost.
checks:
  - One month of allocated cost reconciles to the invoice within a tolerance agreed with finance.
  - Every budget alert has a named owner who receives it.
  - A test proves that a client hits its gateway token limit and gets a clear error.
  - Batch and agent runs above the approval threshold can't start without approval.
traps:
  - Expecting an Azure budget to stop spend. Budgets alert; resources keep running and consumption continues. A Foundry cost control can block requests based on spend, and only for the models and charges it counts.
  - Allocating a shared Foundry resource by your own resource tags alone, which puts all cost on whoever owns the resource. Use the automatic project, deployment and agent.name tags where they apply (project attribution covers models sold by Azure and excludes Marketplace and Claude models), and per-request usage records for the rest.
  - Capturing prompt text in usage logs when tokens and correlation IDs are enough.
  - Reporting only cost per token, which says nothing about whether the spend was worth it.
learn: [H1, H2, H3, H4, E2, G1, E1, Z9, S47, N6, S48, S8, S13]
stepRefs: [[H3], [H1, H2], [E1, Z9, S47, N6], [H2], [S48, H3, H2], [G1, E2, S8, S13, H4], [H4], [H2]]
repos: [foundry-usage-metering]
reviewed: "2026-12-21"
---
## Steps

1. Tag Foundry resources and deployments with owner, application and cost center. In Azure Cost Management, group and filter by meter, resource and tag.
2. Estimate before you build. Use the Foundry pricing page and the signed-in pricing calculator for rates that match your agreement.
3. For shared deployments, record caller, application, cost center, model, deployment, status, request ID and token counts at the gateway. Leave prompts and response text out. Map each app ID to a cost center because the RequestResponse and AzureOpenAIRequestUsage logs in Log Analytics lack that mapping. For direct Azure OpenAI calls, test the [metering sample](../../use-cases/#sample-foundry-usage-metering) on your deployment. It observed a match between the response header `apim-request-id` and the log's `CorrelationId`. That match can change. Model Router used a different ID, so take token counts and the served model from the response and track the routing fee separately. Keep unmatched errors separate for review.
4. Join that usage to prices to allocate cost per application, agent or team.
5. Verify that the billing period has closed before allocating costs. Azure typically closes it within 72 hours of period end, but an Enterprise Agreement period can take longer. Usage charges can still change until the fifth day after period end. Open-month estimates exclude tiered pricing and can be rerated. Wait for the issued invoice and its usage file, then use a fresh Cost Management cost details export with the same scopes and billing period as your usage records. Reconcile the allocation to the issued invoice, which is final. Record credits, taxes, support and any other excluded charges as separate adjustments.
6. Bound spend with four layers:

   | Layer | Setting | What it does |
   | --- | --- | --- |
   | Quota | Right-sized tokens per minute on each deployment | Caps throughput per deployment, per subscription, region, model and deployment type. |
   | Gateway | Token rate per minute and quota per period for each client key on each API Management gateway | Returns 429 over the rate and 403 over quota. Split the allowance across regional and workspace gateways because each counts separately. |
   | Foundry cost control | A spending or token budget on the Foundry resource or project, with an alert and a block threshold | Blocked requests return 429 with `x-ms-budget-cause: budget_exceeded`. A streamed agent response delivers the block as an error event over HTTP 200. Keep automatic retries off. Check `x-ms-budget-window-reset` against the control's schedule in UTC. If the control expires at or before the next reset, its protection ends without a new allowance. Confirm coverage with the budget owner before resuming. A project's control counts chat completions requests to the project but doesn't block them, so put the block for chat completions on the Foundry resource. Covers GPT and OpenAI o-series models only, so not Claude; doesn't count provisioned (PTU) deployments, tool charges or hosted-agent compute; has no per-user or per-group budgets. Changes take up to 15 minutes, a request runs if Foundry can't check it in time, the request that crosses the threshold can complete, and its spending total is an estimate that isn't reconciled to the bill. |
   | Budget | Azure Cost Management thresholds and notifications on the scope | Alerts an owner. It does not stop consumption. |

7. For batch jobs and agent runs, compute a cost estimate before the run and require approval above a threshold you set with the budget owner.
8. Report cost per useful outcome, such as per resolved case or per processed document, not only per token. [The production cost practice](/ai-for-fsi/production/practices/#practice-13) covers this as a release practice.
