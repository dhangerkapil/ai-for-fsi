---
title: Advisor and relationship-manager assistant
summary: Prepare an advisor for a client meeting from work context, enterprise data, research and current public information, and draft follow-ups for review.
segments: [Wealth & Asset Management, Banking]
pattern: Knowledge assistant
capabilities: [Hosted agents, Foundry IQ, Web grounding, Tools and MCP, Guardrails]
stages: ['3']
job: An advisor needs a meeting brief that pulls together recent mail and meetings, account data, house research and public news, plus draft follow-ups, without breaking supervision rules.
acceptance: "Advisory operations declines a proposed follow-up email and checks that no draft is saved. Approve the exact wording on a second attempt and retain the approval record with the resulting draft ID."
built:
  - step: A durable agent harness
    detail: A hosted agent that can sleep and resume long tasks, keeping state between steps.
    learn: [B1, J3]
  - step: Grounding across sources
    detail: Work context, enterprise data and Foundry IQ knowledge sources for internal research, plus web grounding for recent public information.
    learn: [M2, B5]
  - step: Approval before anything reaches a client
    detail: 'Drafts stay drafts until the advisor approves them: in both samples the follow-up email is drafted only after the advisor approves, through a tool call that needs approval.'
    learn: [W72]
hard:
  - text: Suitability and supervision rules for anything that could reach a client.
    pillar: governance-risk
  - text: Keeping licensed data separate from public data, and following the licensing terms for each.
    pillar: knowledge-retrieval
  - text: Record keeping for communications the agent drafts or sends.
    pillar: governance-risk
  - text: State and resume behavior, so the agent remembers earlier turns after a pause.
    pillar: agent-design
workshops: [agentic-ai-immersion]
samples: [microsoft-iq-durable-harness-foundry, investment-advisor-agent-microsoft-iq]
evidence:
  challenge: licensed-data-and-legacy-rules
  basis: customers-at-least
  count: 4
---

### Two ways to build it

Both samples build the same advisor brief from the same four sources (Work IQ, Fabric IQ, Foundry IQ and Web IQ) as a hosted agent on Microsoft Foundry. Both need compatible Microsoft 365 access and Azure resources. Compare their setup and Fabric requirements before choosing, because the deployment scripts provision different components. They differ in how the work is split and checked.

- **One agent with all four tools** ([investment-advisor-agent-microsoft-iq](https://github.com/dhangerkapil/investment-advisor-agent-microsoft-iq)). A single hosted agent on the Agent Framework harness calls all four IQ tools itself, with Web IQ behind a boundary guard. It keeps memory, asks for approval before it drafts, and still runs long research in checkpointed waves in the Foundry durable state store, resuming in another process after a crash [cite:X13].
- **A lead agent and a team of specialists** ([microsoft-iq-durable-harness-foundry](https://github.com/dhangerkapil/microsoft-iq-durable-harness-foundry)). A lead agent hands work to four specialist agents, one per IQ source, then a writer agent drafts the brief, a compliance reviewer agent checks it and a code-based number check verifies the figures. A brief that fails review gets one revision and is otherwise marked not cleared. It also runs durable meeting packs and multi-client review packs that resume after a crash.

**Choose the single agent** when the job is one advisor's question at a time, you want one model choice and one agent to evaluate, trace and explain, and an approval before drafting is the control you need.

**Choose the multi-agent sample** when supervision needs a maker-checker step: a separate reviewer and a number check in code before a brief is cleared. Also choose it when you want each data source handled by its own agent with its own trace, or when you prepare packs for many clients in one run.
