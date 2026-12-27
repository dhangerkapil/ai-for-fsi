---
title: Evidence-grounded contract review
summary: Check that every negotiated commitment appears correctly in the final contract, with exact paragraph or table citations, suggested wording and a human reviewer deciding every change.
repo: ai-agents-contract-review-evidence-grounded
startHere: https://github.com/dhangerkapil/ai-agents-contract-review-evidence-grounded/blob/main/QUICKSTART.md#option-a-run-locally
type: Solution accelerator
level: '300'
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
capabilities: [Foundry IQ, Foundry Models, Evaluations]
pillars: [knowledge-retrieval, evaluation-quality, governance-risk]
does:
  - Compares commitments from an RFP or proposal with the executed contract and cites the exact paragraph or table for each finding.
  - Suggests redline wording and records every reviewer decision in an audit trail.
  - Runs locally on synthetic data with no Azure resources, or deploys to Azure with Bicep (Container Apps, Azure SQL, Durable Functions, Storage).
  - The README describes adapting it to a term sheet or control matrix against an executed agreement, or an insurance quote or binder against policy wording.
doesNot:
  - It does not approve or change a contract on its own; a person decides every suggested change.
  - The demo scenario is a managed-services procurement contract, not an FSI-specific document set.
prerequisites:
  - Python 3.11, Node.js 20 with npm and about 2 GB of free space for the local demo. Use PowerShell 7 or later for Windows setup or Bash for the manual setup on macOS or Linux.
  - For Azure, an existing Microsoft Foundry project and Azure AI Search service. Bicep also requires an existing Azure Container Registry in the deployment resource group. Step 2 of the Azure quickstart creates the group and registry before the Bicep deployment.
  - Azure CLI with Bicep, sqlcmd and rights to create the application resources, managed identities, role assignments and Entra app registrations.
  - Model deployments for chat, embeddings and Foundry IQ query planning; set your own deployment names.
  - The repo does not state quota needs.
cost: The local demo makes no Azure calls. On Azure, budget for Container Apps, Azure SQL, Functions, Storage and logging, plus use of the existing registry, Foundry models and Azure AI Search. The repo gives no estimate. Before cleanup, identify the resources, identities, role assignments and Search objects this deployment added and check for other users. Retain required evidence. Remove only verified sample-owned additions. Never delete a shared resource group, Foundry project, Search service or registry.
status: current
reviewed: "2026-12-19"
sources: [M1, M2, I1]
---
