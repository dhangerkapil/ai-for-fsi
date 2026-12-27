---
title: "Cost visibility and billing"
short: "Cost & billing"
order: 5
icon: receipt
summary: "Finance wants cost per team, agent and outcome. Native views show cost by project, agent and model deployment, but an agent's figure covers its model calls only and nothing splits a shared deployment by team or outcome, so capture usage per request, cap it, and reconcile it to the bill."
whyItHappens: "Shared deployments serve many applications, so per-application cost has to be allocated from usage data. Azure budgets alert but do not stop traffic, and quotas cap throughput rather than spend; a Foundry cost control can block requests, but only for the models and charges it counts. Some partner models bill in their own consumption units, so the invoice and the token logs use different units."
whatWorks:
  - step: "Capture usage per request"
    detail: "At the gateway, log one record per request with caller, application, agent, cost center, model, input and output tokens and a request ID. Leave prompt text out. Map each gateway subscription to its cost center because diagnostic logs lack this business context. Test the request ID match on direct Azure OpenAI calls. For Model Router, use the model and usage from the response and track the routing fee separately. Investigate unmatched errors before allocating costs."
    learn: [E1, Z9, S47, N6]
  - step: "Reconcile to Azure Cost Management"
    detail: "Join usage to prices, then reconcile the allocation to the cost details export grouped by meter, resource and tag, for the same scope and period. Wait for the month to close, since open-month cost is an estimate that can be rerated, and settle against the issued invoice with credits, tax and excluded charges as separate adjustments."
    learn: [H3, S48, H2]
  - step: "Cap spend with four layers"
    detail: "Per-deployment quota sized to the use case; a gateway token limit per client (429 on the rate limit, 403 when a quota period is used up); a Foundry cost control that blocks requests at a threshold with 429 and x-ms-budget-cause set to budget_exceeded (a streamed agent response gets HTTP 200 with an error event in the stream instead); and budget alerts that page an owner. A project's cost control counts chat completions requests without blocking them, so block those with a cost control on the Foundry resource. The cost control covers GPT and OpenAI o-series models only, skips provisioned deployments, tool charges and hosted-agent compute, has no per-user budgets, takes up to 15 minutes to apply, and lets a request run when it can't be checked in time. Budget alerts alone leave resources running."
    learn: [E2, H4, G1, S8, S13]
  - step: "Reconcile partner-model units"
    detail: "For Claude, log tokens per request, convert to Claude Consumption Units with the applicable model rates and reconcile monthly against the billed quantity."
    learn: [H5, N4]
  - step: "Report cost per useful outcome"
    detail: "Estimate costs with the pricing calculator before you deploy. Our recommendation: show cost per resolved case or processed document next to cost per token, and require an approval when a batch or agent run is estimated above a set amount."
    learn: [H2]
checklist:
  - "Every request is logged with caller, application, cost center, model and token counts."
  - "The allocation reconciles to the closed-month export and the issued invoice."
  - "Gateway token limits per client, a Foundry cost control for the models it covers, and budget alerts with a named owner are in place."
  - "Partner-model billing units are reconciled against token logs in the chargeback model."
  - "Cost per useful outcome is reported to the business owner."
learn: [H2, H3, H4, H5, E2, R5, E1, Z9, S47, S48, S8, S13]
guides: [attribute-and-cap-cost, claude-consumption-units]
selfCheck:
  - id: per-request
    question: "Can you attribute model cost to a team, application or agent?"
    fix: "Log usage per request at the gateway, where the caller and cost center are known or mapped; use diagnostic settings for the resource's own logs and metrics."
  - id: reconcile
    question: "Does your allocation reconcile with Azure Cost Management?"
    fix: "Join usage to prices and reconcile each closed month against the cost details export grouped by meter and tag, then against the issued invoice."
  - id: caps
    question: "Is there a control that limits spend, not just an alert?"
    fix: "Add a gateway token limit per client, a Foundry cost control that blocks at a threshold for the models it covers, and deployment quota sized to the use case."
  - id: partner-units
    question: "Do partner-model invoices reconcile with your token counts?"
    fix: "Convert tokens with the published unit rules and reconcile against the billed quantity monthly."
  - id: outcome-cost
    question: "Do you report cost per useful outcome?"
    fix: "Define the outcome unit with the business owner and report it next to cost per token."
---
