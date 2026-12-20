---
title: Attribute and cap AI cost
summary: Tag resources, capture usage per request, allocate cost to applications and teams, reconcile to Cost Management every month, and bound spend with quota, token limits and budget alerts.
audience: [FinOps teams, Platform engineers, Product owners]
pillars: [cost-billing, observability-operations]
whenYouNeedIt: Finance asks for chargeback, or a workload is paused because nobody can bound its cost.
checks:
  - One month of allocated cost reconciles to the invoice within a tolerance agreed with finance.
  - Every budget alert has a named owner who receives it.
  - A test proves that a client hits its gateway token limit and gets a clear error.
  - Batch and agent runs above the approval threshold can't start without approval.
traps:
  - Expecting a budget to stop spend. Budgets alert; resources keep running and consumption continues.
  - Allocating shared deployments by resource tag alone, which puts all cost on whoever owns the resource.
  - Capturing prompt text in usage logs when tokens and correlation IDs are enough.
  - Reporting only cost per token, which says nothing about whether the spend was worth it.
learn: [H1, H2, H3, H4, E2, G1]
repos: [foundry-usage-metering]
reviewed: "2026-12-19"
---
## Steps

1. Tag Foundry resources and deployments with owner, application and cost center. In Azure Cost Management, group and filter by meter, resource and tag.
2. Estimate before you build. Use the Foundry pricing page and the signed-in pricing calculator for rates that match your agreement.
3. For shared deployments, tags are not enough. Capture usage per request at the gateway, or through diagnostic settings into Log Analytics: caller, application, model, deployment, input and output tokens and a correlation ID. No prompt or response content.
4. Join that usage to prices to allocate cost per application, agent or team.
5. Reconcile the allocation to Cost Management every month. Cost Management shows what you are actually billed, so it is the reference when the two differ.
6. Bound spend with three layers:

   | Layer | Setting | What it does |
   | --- | --- | --- |
   | Quota | Right-sized tokens per minute on each deployment | Caps throughput per deployment, per subscription, region and model. |
   | Gateway | Token rate per minute and quota per period, per client | Returns 429 over the rate and 403 when the quota is used up. |
   | Budget | Thresholds and notifications on the scope | Alerts an owner. It does not stop consumption. |

7. For batch jobs and agent runs, compute a cost estimate before the run and require approval above a threshold you set with the budget owner.
8. Report cost per useful outcome, such as per resolved case or per processed document, not only per token. Kapil's post on multi-agent systems in production (part 2) covers this as a release practice.
