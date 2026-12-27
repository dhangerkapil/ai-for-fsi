---
title: Multi-agent payments decisions with a decision model
summary: Deploy a multi-agent payments reference where the Microsoft-Decision-1 model it deploys makes calibrated decisions, policy code sets the outcome, LLMs only write the messages and people sign off on adverse actions.
repo: decision-model-multi-agent-payments
startHere: https://github.com/dhangerkapil/decision-model-multi-agent-payments#deploy-to-azure
type: Solution accelerator
level: '400'
segments: [Payments, Banking]
capabilities: [Hosted agents, Agent Framework workflows, Foundry Models, Evaluations, Observability]
pillars: [agent-design, governance-risk, evaluation-quality, multi-model]
does:
  - Covers agentic checkout mandate checks, disputes and chargebacks, merchant integrity, scams, sanctions screening and account takeover on synthetic data.
  - Runs an Agent Framework workflow graph as a hosted agent in Foundry Agent Service, with a web console on Azure Container Apps.
  - Sends adverse actions to a human review queue with a decision audit trail, and lets you calibrate thresholds on labeled history.
  - Includes batch evaluation with built-in, rubric and custom evaluators, plus OpenTelemetry tracing to Application Insights.
doesNot:
  - It is a demo reference on synthetic data, not a production system.
  - The demo console it deploys has no sign-in, so do not load real data and tear it down when you finish.
prerequisites:
  - Owner, or Contributor plus Role Based Access Control Administrator (or User Access Administrator), on the subscription. azd up grants you Cognitive Services User and the agent identity Foundry User.
  - A region that offers Microsoft-Decision-1, the GPT models and hosted agents (for example eastus2, northcentralus or swedencentral).
  - 'Models created by azd up: Microsoft-Decision-1 plus gpt-5.4-mini, gpt-5.6-luna and gpt-6-sol as writers.'
  - 'Default quota: Microsoft-Decision-1 capacity 60; writers 50, 50 and 20 thousand TPM, adjustable through azd environment variables.'
  - Azure Developer CLI 1.27.1 or later with the azure.ai.agents extension, Azure CLI, Python 3.10 or later (3.13 recommended) and git.
  - Uses hosted agents and the Microsoft-Decision-1 model, which azd up deploys. Microsoft Learn now documents Microsoft-Decision-1.1 for classification, routing, ranking, grading and binary decisions, so check which version your region offers before you deploy.
cost: Deployment incurs model-token, Container Apps, container-registry and telemetry charges. Use a dedicated disposable resource group for this sample. Only after confirming the selected azd environment, subscription, group and every dependency are disposable, run azd down --purge. It deletes the entire resource group and purges the soft-deleted Foundry resource. Never use it against a group containing shared resources.
status: current
reviewed: "2026-12-19"
sources: [B2, J3, W132, I2, G1, I3, J1]
---
