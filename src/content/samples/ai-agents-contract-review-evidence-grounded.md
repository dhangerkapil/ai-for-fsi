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
  - None for the local demo beyond Python 3.11, Node.js 20 with npm, PowerShell 7 or Bash, and about 2 GB of disk.
  - For Azure, an existing Microsoft Foundry project and Azure AI Search service, plus permission to create Container Apps, Azure SQL, Storage, Functions, managed identities, role assignments and Entra app registrations.
  - 'Checked-in model defaults: gpt-5.6-sol for chat, text-embedding-3-large (3,072 dimensions) for embeddings and gpt-5.4 as the Foundry IQ planner; replace them with your deployment names.'
  - The repo does not state quota needs.
cost: The local demo is free. Deploying to Azure creates billable Azure resources (Container Apps, Azure SQL, Functions, Storage, Azure AI Search and model tokens); the repo states no cost estimate, so delete the resource group when you finish.
status: current
reviewed: "2026-12-19"
---
