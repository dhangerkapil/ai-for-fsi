---
title: Foundry usage metering
summary: Test the request ID match for direct Azure OpenAI calls. For Model Router, use token counts from the response. Reconcile gateway usage with the bill.
repo: foundry-usage-metering
startHere: https://github.com/dhangerkapil/foundry-usage-metering
type: Tool
level: '300'
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
capabilities: [AI gateway, Observability, Foundry Models]
pillars: [cost-billing, observability-operations]
does:
  - Shows which Azure surface to use for pricing, usage and cost, and how they differ in freshness and grain.
  - Shows how to test whether the apim-request-id response header matches CorrelationId in Foundry diagnostic logs. The sample observed this match for direct Azure OpenAI calls. Retest it on your deployment.
  - Uses response usage for Model Router because the served model gets a different log ID. Record the model that answered and account for the routing fee separately.
doesNot:
  - It cannot match every error to a log row. The sample found no rows for a 401 with an invalid token or a 404 for an unknown deployment. Keep unmatched errors separate for investigation.
  - It measures usage and reconciles costs without enforcing budgets or blocking requests.
prerequisites:
  - Owner, or Contributor plus Role Based Access Control Administrator, on the subscription you deploy to and on each subscription with Foundry resources you audit. The deployment form checks your roles only on the subscription you deploy to.
  - Foundry resources in the Microsoft Entra tenant you deploy from. On an Enterprise Agreement, account owners must be allowed to view charges.
  - For the per-request audit of Azure OpenAI and the other models billed in tokens, Foundry diagnostic logs sent to a Log Analytics workspace. The Claude (CCU) audit does not need them.
  - Re-measure in your own tenant before you rely on any figure. The Deploy to Azure button deploys the latest main branch.
cost: The billing audit can create or reuse a Log Analytics workspace and Azure Automation account. Estimate log ingestion, retention and query charges and Automation usage for the selected configuration. Workbook and Grafana dashboard deployment options vary. Check their current pricing before deploying.
status: current
reviewed: "2026-12-21"
sources: [H3, S22, Z9, S47, N6, H5]
---
