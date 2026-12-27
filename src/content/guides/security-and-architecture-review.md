---
title: Get Foundry approved by security and architecture review
summary: Bring one pack with the exact capabilities, identity model, network design, encryption scope, data terms and logging plan, and get the resource approved for the deployment types and model providers you expect to use.
audience: [Architects, Security teams, Compliance teams]
pillars: [governance-risk, security-networking, identity-access]
whenYouNeedIt: Before the first build, ideally weeks before.
checks:
  - The review pack lists every capability and dependency the first use case needs.
  - The approval covers the deployment types and model providers you expect, not one model.
  - Every feature the design depends on is checked against your approval policy, with an alternative or a tracked exception for any it doesn't allow.
  - Every unapproved dependency has an approved alternative or an open decision with an owner.
traps:
  - Asking for approval one model at a time, so every new model is a new review.
  - Submitting a pack that omits dependencies like storage, database, search and container registry.
  - Treating a feature as production-ready because it works in the demo, before checking it against your approval policy.
  - Turning on API keys because Entra ID roles were not planned.
learn: [D1, D2, D4, C1, C2, C6, F3, J1, J2, Q3, Q4, Q5, Q6, D3]
stepRefs: [[C2], [D1, D2, D4, C1, C2, C6, J1, J2], [F3], [J1], [C1], [Q3, Q4, Q5, Q6]]
reviewed: "2026-12-19"
---
## Steps

1. List the exact capabilities the first use case needs (models and deployment types, projects, agents and hosted agents, evaluations, Toolbox, Foundry IQ, web grounding) and their dependencies (storage, database, search, monitoring, container registry).
2. Bring one pack that covers:

   | Topic | What to show |
   | --- | --- |
   | Identity | Entra ID with conditional access and managed identities, Foundry roles scoped to the resource or project, and the agent identity model, including acting on behalf of a user |
   | Network | The agent networking mode and private endpoints for each dependency |
   | Encryption | What customer-managed keys cover and what uses platform-managed storage |
   | Data terms | Processing location per deployment type and when abuse monitoring can lead to human review |
   | Logging | Telemetry destinations and how sensitive content in traces is restricted |

3. Ask for approval of the Foundry resource with the deployment types and model providers you expect to use, so each new model is not a new review.
4. Propose approved alternatives for unapproved dependencies where they exist. For example, send telemetry to Log Analytics through diagnostic settings.
5. Use "allowed by our approval policy and supports private networking in our regions" as the production bar, and re-check when the documentation changes.
6. Point reviewers to compliance documentation: audit reports in the Service Trust Portal, and the Azure compliance pages for the FFIEC, SEC Rule 17a-4 and 18a-6, and GLBA. These are US frameworks; the institution keeps responsibility for its own obligations.
