---
title: Employee (HR) colleague assistant
summary: Answer employee questions on policies, benefits, leave and requests, and complete simple tasks as the signed-in employee, starting from the firm's own app.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Knowledge assistant
capabilities: [Hosted agents, Tools and MCP, Foundry IQ, Evaluations]
stages: ['3']
job: An employee needs a correct answer about a policy or benefit, or a simple request completed, without opening a ticket or searching several intranet sites.
acceptance: "The HR data owner asks two test users with different permissions the same restricted policy question. Confirm that the restricted passage and its citation appear only for the authorized user."
built:
  - step: A direct runtime client first, other channels once verified
    detail: The path to test first is the firm's own app (web or intranet) as a direct runtime client. It signs the employee in with Microsoft Entra ID and calls the Foundry orchestrator agent with a token for the agent blueprint, on an endpoint configured with the AgentBlueprint scheme. Teams, Copilot Studio or another channel is added only after you confirm that channel supports the custom HR connection's delegation method; Azure Bot Service integrations use the Foundry audience and can't use AgentOnBehalfOfUser.
    learn: [T9, T10, T12]
  - step: Orchestrator with specialist agents
    detail: Run the routing code as a hosted agent. It sends each request to the specialist for policies, leave or service requests. Partition the application's stored context by employee and session, then test that a second employee cannot resume the first employee's request.
    learn: [P1, B1, D6]
  - step: Enterprise systems as MCP tools
    detail: The agent authenticates to the toolbox with its own identity. For the custom HR MCP server, use AgentOnBehalfOfUser. The downstream token represents both the employee and the agent acting for them. HR can deny a request even when the employee has access if the agent lacks delegated permissions. Set the exact, fully qualified scopes for that one resource on the connection. Record those permissions on the agent blueprint and complete consent before testing. Check both identities, the delegated scopes and the decision in HR authorization records. If the tool requires a separate OAuth sign-in, use an OAuth2 connection and verify that the client shows the prompt and resumes the request.
    learn: [B4, T2, T9, T12]
  - step: Test two fictional employees, same lookup and action
    detail: With the agent authorized for the action, have two fictional employees with different HR permissions run the same lookup and the same action. Expected result - each lookup returns only that employee's permitted records, the permitted action succeeds, and the action outside an employee's rights is denied by the HR system.
    learn: [T2, Z2]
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
  challenge: low-code-front-end-private-tools
  basis: customers
  count: 2
---
