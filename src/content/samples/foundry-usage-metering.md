---
title: Foundry usage metering
summary: Measure token usage and cost for Microsoft Foundry across model publishers, meter each request behind your own gateway, and audit the bill every day.
repo: foundry-usage-metering
startHere: https://github.com/dhangerkapil/foundry-usage-metering
type: Tool
level: '300'
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
capabilities: [AI gateway, Observability, Foundry Models]
pillars: [cost-billing, observability-operations]
does:
  - Shows which Azure surface to use for pricing, usage and cost, and how they differ in freshness and grain.
  - Records a request ID at your gateway and joins it to Foundry diagnostic logs to total usage by user, model or project.
doesNot:
  - It does not enforce budgets or block requests; it measures and reconciles.
prerequisites:
  - Owner, or Contributor plus Role Based Access Control Administrator, on the subscription you deploy to and on each subscription with Foundry resources you audit. The deployment form checks your roles only on the subscription you deploy to.
  - Foundry resources in the Microsoft Entra tenant you deploy from. On an Enterprise Agreement, account owners must be allowed to view charges.
  - For the per-request audit of Azure OpenAI and the other models billed in tokens, Foundry diagnostic logs sent to a Log Analytics workspace. The Claude (CCU) audit does not need them.
  - Re-measure in your own tenant before you rely on any figure. The Deploy to Azure button deploys the latest main branch.
cost: Deploying the billing audit creates billable Azure resources (Log Analytics, Azure Automation and dashboards).
status: current
reviewed: "2026-12-18"
---
