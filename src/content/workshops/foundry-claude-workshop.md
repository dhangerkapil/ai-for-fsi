---
title: Claude on Microsoft Foundry for financial services
tagline: Build banking and insurance AI systems with Anthropic Claude models on Microsoft Foundry, using keyless Entra ID sign-in and synthetic data.
repo: foundry-claude-workshop
startHere: https://github.com/dhangerkapil/foundry-claude-workshop#start-here
audience: [Developers, Architects, AI leads, Risk and compliance, FinOps]
level: Mixed
duration: About 38.5 hours of hands-on time plus 30 minutes of setup, delivered as sessions of 3 to 6 hours
format: [In person, Self-paced, Hands-on]
moduleCount: 62
tracks:
  - title: 00 Setup and preflight
    duration: 30 min
    build: A keyless Entra ID environment, a locked Python environment and a passing preflight report covering identity, roles, deployments, quota headroom and one smoke call.
  - title: Phase 1 Ground yourself
    duration: About 80 min
    modules: 5
    build: A hosting and capacity probe, a first Entra-authenticated Claude call, token counting, failure modes and an improved complaint-triage prompt.
  - title: Phase 2 Control the output
    duration: About 3 h
    modules: 8
    build: Prompt contracts and cache ordering for 10-K risk analysis, long-context retrieval, regression cases, and validated JSON and batch KYC extraction.
  - title: Phase 3 Feed it real documents
    duration: About 3.3 h
    modules: 8
    build: Vision and PDF inputs for claim documents, native citations and search result blocks, adaptive thinking, streaming, measured prompt caching and token limits.
  - title: Phase 4 Give it tools and test it
    duration: About 3.4 h
    modules: 8
    build: Card-fraud triage tool loops with parallel calls and a human approval gate, plus prompt-injection, PII redaction, grounding evaluation and refusal handling tests.
  - title: Phase 5 Build agents
    duration: About 3.8 h
    modules: 7
    build: Claude Agent SDK agents with MCP tools, permissions, hooks and subagents; Claude prompt agents in Foundry Agent Service with Toolbox and skills; a hosted Claude agent on a managed identity.
  - title: Phase 6 Claude advanced
    duration: About 45 min
    modules: 1
    build: A long-running credit-memo run with compaction, task budgets, server-held threads and per-message effort under a cost ceiling.
  - title: Phase 7 Tools, MCP and skills
    duration: About 2.5 h
    modules: 3
    build: A Foundry Toolbox for Claude, Foundry Skills served over MCP, and a read-only banking MCP server with an approval policy.
  - title: Phase 8 Knowledge and IQ
    duration: About 3.5 h
    modules: 4
    build: Foundry IQ evidence turned into Claude citations, permission-aware retrieval with document ACLs, loan and KYC intake with Content Understanding confidence gates, and a local Web IQ provenance exercise.
  - title: Phase 9 Agent Framework and workflows
    duration: About 4.2 h
    modules: 4
    build: Microsoft Agent Framework agents on Claude, an AML-alert-to-SAR workflow with checkpoints and analyst approval, a skills harness research assistant and A2A KYC orchestration.
  - title: Phase 10 Hosted and voice agents
    duration: About 3.8 h
    modules: 4
    build: A hosted Claude payment reviewer, a scheduled payment-exception sweep with human review, a durable AML case agent with memory and a Claude voice hotline with step-up.
  - title: Phase 11 Evaluate, observe and improve
    duration: About 3.8 h
    modules: 4
    build: Claude tracing and Agent Insights, cloud evaluations with a GPT judge, red teaming of a complaint agent, and a release gate with optimizer candidates and a held-out set.
  - title: Phase 12 Secure and govern
    duration: About 2.2 h
    modules: 3
    build: Payment maker-checker policy as code outside the model, agent identity and approved-model governance with Azure Policy, and an AI gateway in front of Claude.
  - title: Phase 13 Operate and cost
    duration: About 1.5 h
    modules: 2
    build: Model router and cost-per-case estimates, plus quota, resilience and fallback tests.
  - title: Phase 14 Capstone, front door to examiner
    duration: About 1.5 h
    modules: 1
    build: One fictional customer taken from onboarding to an examiner evidence pack and a board export, reusing earlier labs.
prerequisites:
  subscription: Before provisioning, check Microsoft’s Claude requirements to confirm that Anthropic offers Claude for purchase in your Azure billing account’s country or region. Use a paid Azure subscription with an active pay-as-you-go billing method. Free trial, student, credit-only and CSP subscriptions are ineligible. Use Lab 00 as your workshop checklist. Accept the Azure Marketplace terms for the Anthropic offer when you first deploy Claude.
  roles:
    - Learners need at least Cognitive Services User on the Foundry resource
  models:
    - Verify that each Claude role in config/models.yaml points to a live deployment on your Foundry resource (the example maps opus to Opus 5.5, sonnet to Sonnet 5.5 and small to Haiku 5.5)
    - A GPT judge deployment for the evaluation notebooks
    - An embeddings deployment for the RAG labs
  quota: Claude limits are requests, input tokens and output tokens per minute. Pay-as-you-go default quota is often too small for a class, so run preflight with --class-size before the session.
  cost: Plan for Azure usage charges throughout the workshop. In Phase 5, notebooks 34 to 36 can leave prompt agents, toolboxes and hosted agents in Foundry. Notebook 35 uses provisioned Azure AI Search capacity, billed hourly per Search Unit even when idle. For hosted agents, you pay for allocated CPU and memory while the sandbox runs, including idle time until it suspends or stops. Include Phase 7 toolboxes and Phase 8 Search objects in the cleanup inventory.
  cleanup: After the session, the facilitator inventories what the later labs left registered (prompt agents and hosted-agent versions) and follows the repo's cleanup guide, whose policy governs any manual removal; whoever provisioned the environment tears it down, and purges the deleted workshop account as directed in the cleanup guide.
  tools: [Python 3.13 (3.11 to 3.14 supported), uv 0.13.13, Azure CLI 2.60 or later, azd with the Foundry extension for hosted labs, VS Code with Jupyter, Dev container provided]
getStarted:
  readiness: Prepare for preflight in the workshop repository. Open the dev container, or install the dependencies locally with uv sync --locked --python 3.13 --all-extras. For local setup, follow Lab 00 to check the environment and activate .venv. Select .venv as the VS Code interpreter and notebook kernel.
  steps:
    - In either environment, copy .env.example to .env and config/models.example.yaml to config/models.yaml. Edit both files for your Azure resources and model deployments, then sign in with az login.
    - Preflight makes a billable Claude smoke call by default. Repeating it can incur another charge. Run python -m fsi_workshop.cli preflight. For a class, append --class-size followed by the number of learners to check quota headroom for the group.
    - Check identity, roles, deployments, quota and package versions in the report. Follow the suggested fixes. Only when preflight is green should you open notebook 01 to check where Claude is hosted.
    - Work through Phase 1 in order, starting with the first Entra-authenticated Claude call.
  access: Some Claude features used in later phases exist only on Anthropic's hosted service, and some Foundry features need access or regions you should confirm first. The repo notes these limits where they apply.
outcomes:
  - Call Claude on Foundry with keyless Entra ID sign-in and control its output with prompt contracts and validated JSON.
  - Ground Claude answers in documents with citations, Foundry IQ and permission-aware retrieval.
  - Build Claude agents with the Claude Agent SDK, Foundry Agent Service and Microsoft Agent Framework, with human approval gates.
  - Trace, evaluate and red-team a Claude agent and put a release gate in front of it.
  - Govern Claude with Azure Policy, agent identity and an AI gateway, and estimate cost per case.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
capabilities: [Foundry Models, Prompt agents, Hosted agents, Agent Framework workflows, Foundry IQ, Content Understanding, Tools and MCP, Evaluations, Observability, Guardrails, AI gateway]
pillars: [multi-model, agent-design, knowledge-retrieval, evaluation-quality, governance-risk, identity-access, capacity-throughput, cost-billing, skills-enablement]
featured: true
status: current
reviewed: "2026-12-19"
commit: "649e615"
---
In this hands-on workshop, you build with Anthropic Claude models in Microsoft Foundry. After setup, you progress from an Entra-authenticated Claude call to tool-using agents, grounded answers with citations, multi-agent workflows, evaluation, governance and cost control. Scenarios include complaint triage, KYC onboarding, claim document review, card-fraud triage, AML alerts and payment exceptions, all on synthetic data with fictional names.

It is for developers and architects building with Claude, and for AI leads, risk and compliance and FinOps readers who need to know what Claude on Azure supports today. Run it self-paced or as facilitated sessions of 3 to 6 hours each.

Set up the environment, configure both files and sign in to Azure. The preflight check makes a billable model call by default. Wait for a green report before starting notebook 01.
