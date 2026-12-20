---
title: Employee (HR) colleague assistant
summary: Answer employee questions on policies, benefits, leave and requests, and complete simple tasks inside the tools employees already use.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Knowledge assistant
capabilities: [Prompt agents, Hosted agents, Tools and MCP, Foundry IQ, Evaluations]
stages: ['3']
job: An employee needs a correct answer about a policy or benefit, or a simple request completed, without opening a ticket or searching several intranet sites.
built:
  - step: A channel employees already use
    detail: Teams or Copilot Studio as the front end, calling a Foundry orchestrator agent.
    learn: [B1]
  - step: Orchestrator with specialist agents
    detail: An orchestrator routes each request to a specialist agent (policies, leave, requests).
    learn: [P1]
  - step: Enterprise systems as MCP tools
    detail: HR and service systems are exposed as MCP tools through Toolbox, so each tool has one owner and one set of permissions.
    learn: [B4]
  - step: Grounding with permissions
    detail: Policy content is grounded through Foundry IQ with query-time access control, and on-behalf-of access where the user's own rights must apply.
    learn: [M1, M3, M4, D6]
hard:
  - text: A private network path from the low-code channel to tools that only have private endpoints.
    pillar: security-networking
  - text: Getting every component approved for use, not only Foundry itself.
    pillar: governance-risk
  - text: Isolating each user's session in hosted agents so one employee never sees another's context.
    pillar: identity-access
  - text: Evaluation by employee cohort (region, role, language) rather than one overall score.
    pillar: evaluation-quality
workshops: [agentic-ai-immersion]
samples: []
evidence:
  source: C-F-24
  basis: customers
  count: 2
---
