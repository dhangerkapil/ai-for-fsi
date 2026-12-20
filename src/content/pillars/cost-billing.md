---
title: "Cost visibility and billing"
short: "Cost & billing"
order: 5
icon: receipt
summary: "Finance wants cost per team, agent and outcome. Native views stop at the resource and deployment, so capture usage per request, cap it, and reconcile it to the bill."
whyItHappens: "Shared deployments serve many applications, so per-application cost has to be allocated from usage data. Budgets alert but do not stop traffic, and quotas cap throughput rather than spend. Some partner models bill in their own consumption units, so the invoice and the token logs use different units."
whatWorks:
  - step: "Capture usage per request"
    detail: "At the gateway or through diagnostic settings, log caller, application, agent, cost center, model, input and output tokens and a correlation ID (no prompt text) into Log Analytics."
    learn: [E1, H2]
  - step: "Reconcile to Azure Cost Management"
    detail: "Join usage to prices, then reconcile the allocation to Cost Management grouped by meter, resource and tag, which reflects what you are actually billed."
    learn: [H3]
  - step: "Cap spend with three layers"
    detail: "Per-deployment quota sized to the use case; a gateway token limit per client (429 on the rate limit, 403 when a quota period is used up); and budget alerts that page an owner. Budgets alone leave resources running."
    learn: [E2, H4, G1]
  - step: "Reconcile partner-model units"
    detail: "For Claude, log tokens per request, convert to Claude Consumption Units with the applicable model rates and reconcile monthly against the billed quantity."
    learn: [H5, N4]
  - step: "Report cost per useful outcome"
    detail: "Show cost per resolved case or processed document next to cost per token, and estimate batch or agent run cost before it starts with an approval above a set amount."
    learn: [R5, H2]
checklist:
  - "Every request is logged with caller, application, cost center, model and token counts."
  - "The allocation reconciles to Azure Cost Management each month."
  - "Gateway token limits per client and budget alerts with a named owner are in place."
  - "Partner-model billing units are reconciled against token logs in the chargeback model."
  - "Cost per useful outcome is reported to the business owner."
learn: [H2, H3, H4, H5, E2, R5]
guides: [attribute-and-cap-cost, claude-consumption-units]
selfCheck:
  - id: per-request
    question: "Can you attribute model cost to a team, application or agent?"
    fix: "Log usage per request with caller and cost-center tags at the gateway or through diagnostic settings."
  - id: reconcile
    question: "Does your allocation reconcile with Azure Cost Management?"
    fix: "Join usage to prices and reconcile monthly against Cost Management grouped by meter and tag."
  - id: caps
    question: "Is there a control that limits spend, not just an alert?"
    fix: "Add a gateway token limit per client and size deployment quota to the use case."
  - id: partner-units
    question: "Do partner-model invoices reconcile with your token counts?"
    fix: "Convert tokens with the published unit rules and reconcile against the billed quantity monthly."
  - id: outcome-cost
    question: "Do you report cost per useful outcome?"
    fix: "Define the outcome unit with the business owner and report it next to cost per token."
---
