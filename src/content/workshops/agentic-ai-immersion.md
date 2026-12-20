---
title: Agentic AI Immersion
tagline: Build, evaluate, secure and ship AI agents for financial services on Microsoft Foundry, with the Foundry SDK and Microsoft Agent Framework.
repo: agentic-ai-immersion
startHere: https://dhangerkapil.github.io/agentic-ai-immersion/
audience: [Architects, Developers, AI leads, Risk and compliance, FinOps]
level: Mixed
duration: 1 to 4 days (33.5 hours of available modules)
format: [In person, Remote, Self-paced, Hands-on]
moduleCount: 56
tracks:
  - title: T0 · Foundations and readiness
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/foundations
    duration: 1.0 h
    modules: 2
    build: Check the Foundry sandbox, the package pins and the permissions before day one, and review zero trust readiness for AI.
  - title: T1 · Build agents and tools
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/build-agents-and-tools
    duration: 5.7 h
    modules: 8
    build: Agents with the Foundry SDK and Agent Framework, with file search, Web IQ web search, Azure AI Search and MCP tools, plus a harness agent with approval-gated tools.
  - title: T2 · Knowledge, memory and context
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/knowledge-memory-context
    duration: 4.2 h
    modules: 7
    build: Cited credit-policy answers with Foundry IQ, context providers, agent memory without stored PII, Content Understanding for KYC packets, and hybrid search over Azure SQL and Cosmos DB.
  - title: T3 · Orchestrate and connect
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/orchestrate-and-connect
    duration: 4.3 h
    modules: 6
    build: A shared compliance toolbox, agent-to-agent delegation over A2A, an insurance claims workflow, scheduled routines and Agent Framework workflows with review pauses.
  - title: T4 · Evaluate, observe and improve
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/evaluate-observe-improve
    duration: 4.3 h
    modules: 7
    build: Traces, evaluations, rubric judges, simulations, scheduled evaluations and red-team runs you can show a risk committee.
  - title: T5 · Secure and govern
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/secure-and-govern
    duration: 5.7 h
    modules: 9
    build: Guardrails and prompt shields, policy hooks for over-limit transfers, Entra agent identities, an AI gateway, tool policy, egress limits, audit forensics and Agent Framework middleware.
  - title: T6 · Ship and operate
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/ship-and-operate
    duration: 5.3 h
    modules: 11
    build: Hosted agents from code, publishing to Teams and Microsoft 365, an AgentOps pipeline with smoke gate and rollback, FinOps chargeback, sandboxed execution and durable agents.
  - title: T7 · Models and multimodal
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/models-and-multimodal
    duration: 2.5 h
    modules: 5
    build: Model router cost per ticket, calibrated decision models, a model bake-off, an opt-in reinforcement fine-tuning lab and voice intake.
  - title: T8 · Bring your own use case
    url: https://dhangerkapil.github.io/agentic-ai-immersion/docs/workshop-guide/bring-your-own-use-case
    duration: 0.5 h
    modules: 1
    build: Turn your own FSI use case into a first, then, next roadmap.
prerequisites:
  subscription: An Azure subscription where you can create or use a Microsoft Foundry resource and project. Elective modules also need Azure AI Search, Azure SQL, Cosmos DB and Application Insights; each module page lists what it requires.
  roles: [Foundry User for you and the project managed identity, Cognitive Services OpenAI User, Cognitive Services User, Storage Blob Data Contributor, Search Index Data Contributor or Reader, Search Service Contributor]
  models: ['gpt-6.1-sol for the default, light and agentic roles (the workshop defers GPT 6.2 because of a known issue)', claude-sonnet-5-5 for the Claude modules, text-embedding-3-large]
  quota: Deployment token limits matter, especially in the web search module. Each module page notes its own quota and cost considerations.
  cost: Deploying creates billable Azure resources. Running the modules creates pay-as-you-go consumption for model calls and any elective resources; the repo states no overall total.
  cleanup: Follow the troubleshooting and cleanup steps on each module page. Delete a resource group only if you created it for this workshop and have checked it holds nothing else.
  tools: [Python 3.13, Azure CLI, Git, VS Code with Jupyter, PowerShell 7, Node.js 20+ only to build the site]
getStarted:
  readiness: 'Run the readiness check (T0-01) after you clone the repo, install the hashed requirements, sign in with az login and fill in .env: pwsh -File scripts/Test-WorkshopReadiness.ps1 for live, read-only checks (add -Offline to check configuration only, or -Demo for a synthetic sample report), or open foundations/0-readiness-check.ipynb. It reports which modules your environment can run and what to fix.'
  steps:
    - 'Start the first module: T1-01 Basics and its notebook azure-ai-agents/1-basics.ipynb.'
    - New to the workshop? Run the Core modules of T0, T1 and T4 first, then pick electives by role.
    - 'If a module fails on a missing setting or role, rerun the readiness check for that module: pwsh -File scripts/Test-WorkshopReadiness.ps1 -Modules followed by the module ID.'
  preview: Many modules use preview Foundry features. Each module page shows whether it is GA or Preview, the date it was last validated and what it requires, so check the status before you plan a session around a module.
outcomes:
  - Build a tool-using agent and a multi-agent workflow with Microsoft Agent Framework on Foundry.
  - Ground agents in your own documents with Foundry IQ and Azure AI Search, with citations.
  - Evaluate, trace and red-team an agent before it reaches a risk review.
  - Apply guardrails, agent identities, gateway limits and egress controls to an agent.
  - Deploy a hosted agent with a smoke gate and rollback, and track token cost per business line.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
capabilities: [Foundry Models, Prompt agents, Hosted agents, Agent Framework workflows, Foundry IQ, Content Understanding, Tools and MCP, Web grounding, Evaluations, Observability, Guardrails, AI gateway, Fine-tuning]
pillars: [agent-design, knowledge-retrieval, evaluation-quality, governance-risk, security-networking, identity-access, observability-operations, poc-to-production, skills-enablement]
featured: true
status: current
reviewed: "2026-12-19"
commit: "a0ec42d"
---
A hands-on path from a first agent to evaluation, security and operations on Microsoft Foundry. You build agents with the Foundry SDK and Microsoft Agent Framework, ground them in documents, connect them into multi-agent workflows, then trace, evaluate, secure and deploy them. Every scenario is a fictional bank, insurer or payments team, and all data is synthetic.

It is for developers and architects who build agents, and for AI leads, risk and compliance and FinOps readers who review them. Pick modules for a 1-day, 2-day or 3-to-4-day run, or work through them self-paced.

Start with the T0-01 readiness check and the T1-01 advisor. Many modules use preview features, and each module page lists what it requires.
