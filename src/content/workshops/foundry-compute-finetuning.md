---
title: Fine-tuning on Microsoft Foundry for financial services
tagline: Decide which steps of a financial-services workflow are worth fine-tuning in Microsoft Foundry by measuring a base model against a tuned one on the same frozen data, then pricing the choice.
repo: foundry-compute-finetuning
startHere: https://github.com/dhangerkapil/foundry-compute-finetuning#start-here
audience: [Developers, Data scientists, Architects, AI leads, Risk and compliance, FinOps]
level: Mixed
duration: 2 days plus an optional third day; a one-day cut and a two-hour executive briefing are also documented
format: [In person, Hands-on]
moduleCount: 19
tracks:
  - title: Setup and concepts
    duration: 60 to 90 min setup before the event, then 105 min of talks
    modules: 1
    build: A pinned Python environment with the workshop harness and a readiness report, then when to fine-tune and where each training type runs.
  - title: Core labs, evaluate then tune
    duration: 5 h
    modules: 4
    build: Score an untuned gpt-oss-20b on 77 banking intents, then compare tuned models for document-to-data extraction and large-taxonomy coding, with an optional offline RFT variant.
  - title: Workflow labs
    duration: 60 min per lab, two labs per track
    modules: 4
    build: Card dispute and settlement-exception intake (payments and capital markets), or complaint and insurance claims intake (banking and insurance), with model steps separated from rules and human decisions.
  - title: MAI fine-tuning and serving choices
    duration: 2 h
    modules: 2
    build: Reinforcement fine-tuning on MAI-Code-1.1-Flash for finance code repair, then per-token and per-GPU-hour billing compared with a break-even calculator.
  - title: Governance and capstone
    duration: 2 h
    modules: 1
    build: A governance and risk clinic for tuned models, then a priced decision record and a 12-week MVP plan.
  - title: Optional Day 3 preview lanes
    duration: Optional day; offline exercises 45 min each
    modules: 1
    build: Grounded FSI extraction with a Programmed Training recipe (preview), offline first and live only with approved preview access.
  - title: MAI lanes
    duration: 125 min
    modules: 3
    build: Meet the MAI models, fine-tune MAI-Code-1.1-Flash with RFT, and grade an agent hill-climb, each offline or live.
  - title: Managed Compute lanes
    duration: 155 min
    modules: 3
    build: Deploy an open model on an A100 GPU, serve LoRA adapters on two H100 GPUs, then load-test and price the serving choice.
prerequisites:
  subscription: An Azure subscription with an existing Microsoft Foundry project (setup creates no resources). The facilitator supplies the project endpoint, region, resource group and an existing comparison deployment, and pre-trains models 72 hours before the event.
  roles:
    - Foundry Owner, or Foundry User plus Foundry Account Owner, at the Foundry resource scope
    - Cognitive Services Usages Reader at the subscription scope for the quota check
    - Reader on the subscription to read GPU quota for the Managed Compute lane
  models: [An existing frontier comparison deployment, gpt-oss-20b as the default fine-tuning model, gpt-oss-120b for LoRA serving, MAI models for the MAI lanes]
  quota: Fine-tuning quota for a supported model, region and training type. Managed Compute needs at least 1 Global A100 80 GB GPU (MC-1) and at least 2 Global H100 80 GB GPUs (MC-2). Day 3 Programmed Training and RFT lanes need approved preview access.
  cost: Running the live labs creates billable Azure resources (fine-tuning jobs, model deployments and GPU compute). Offline replay paths cost nothing; the repo estimates about USD 1.5 to 3 per MC-1 run and USD 9 to 13 per MC-2 run.
  cleanup: Delete GPU deployments as soon as each lab ends, because billing runs from create to delete.
  tools: [Windows PowerShell, Python 3.12 or later, Git, Azure CLI, JupyterLab pinned in setup/requirements.txt, Node.js only to build the site]
getStarted:
  readiness: 'Complete Module 0 (setup and readiness, 60 to 90 minutes, before the event) in PowerShell: create the Python environment, install setup/requirements.txt and the harness, fill in .env with the project details your facilitator gives you, sign in with az login, then run setup/check_env.py for a readiness report.'
  steps:
    - Then read M1 When to fine-tune, and run the labs in agenda order, starting with Lab 0, which scores an untuned model on 77 banking intents.
    - Most labs replay saved results offline, so you can follow them without waiting for training. Live runs need the quota listed above.
  preview: The optional Day 3 lanes, including Programmed Training and reinforcement fine-tuning, use preview features and run live only with approved preview access.
outcomes:
  - Measure a base model against a tuned model on the same frozen data before deciding to fine-tune.
  - Choose between SFT, RFT and DPO, and between serverless, Developer and Managed Compute deployments.
  - Separate model steps from rules and human decisions in an intake workflow.
  - Write a priced decision record with costs, thresholds and a 12-week MVP plan.
segments: [Banking, Payments, Capital Markets, Insurance]
capabilities: [Fine-tuning, Foundry Models, Evaluations, Hosted agents, Observability]
pillars: [model-lifecycle, evaluation-quality, cost-billing, capacity-throughput, data-residency, skills-enablement]
featured: true
status: current
reviewed: "2026-12-19"
commit: "b97d7e02"
---
An evidence-first fine-tuning workshop on Microsoft Foundry. You score an untuned model, compare it with a tuned one on the same frozen data, put tuned models into intake workflows and price the training and serving choice in a decision record. Examples cover banking intents, card disputes, settlement exceptions, complaints and insurance claims.

It is for developers, data scientists and architects who build with models, and for AI leads, risk and compliance and FinOps readers who decide whether tuning is worth it. Participants choose an Observer, Builder or Engineer path. Models are pre-trained before the event, and most notebooks replay saved results offline, so nobody waits for training in the room.
