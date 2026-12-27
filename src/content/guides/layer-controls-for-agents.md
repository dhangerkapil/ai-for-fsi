---
title: Layer controls for agents
summary: Map each agent risk to controls at the perimeter, gateway, Foundry guardrails, agent code, tool permissions and human approval, then prove every cell with an allow and a block test.
audience: [Security teams, Architects, Developers]
pillars: [governance-risk, agent-design]
whenYouNeedIt: Security asks what stops this agent from doing the wrong thing.
checks:
  - A safe allow test and a safe block test for every filled cell in the control matrix.
  - Measured latency and false-positive rate for each guardrail you turn on.
  - An irreversible or high-value action that waits for human approval.
  - The app owner repeats a harmless tool call with a limit of three. Keep the trace showing three calls and a controlled stop before the fourth, even when every argument passes the content check.
traps:
  - Relying on one layer, usually guardrails, for every risk.
  - Assuming tool-call and tool-response checks work for every tool. They need tool support.
  - Giving tools the agent's broad identity when the user's own rights should apply.
  - Turning on every control at once and being unable to tell which one adds latency or blocks good requests.
learn: [K1, K2, K3, E2, D6]
stepRefs: [[K2], [K2, K3], [E2], [K1], [D6], [K1], [K2]]
reviewed: "2026-12-19"
---
## Steps

1. Build a control-coverage matrix. Rows are risks, columns are layers. Fill each cell with the control you rely on, or leave it empty on purpose.

   *Our example mapping. Your matrix depends on your own risks and controls.*

   | Risk | Perimeter | Gateway | Foundry guardrails | Agent code | Tool permissions | Human approval |
   | --- | --- | --- | --- | --- | --- | --- |
   | Harmful content | | | Input and output checks | | | |
   | Prompt attack | | | Input and tool-response checks | Instruction separation | | |
   | Data leakage | Egress rules | No prompt logging | Output and PII checks | Destination allow-list | Least privilege | |
   | Runaway tool use | | Request limits | | Max tool calls and turns, timeouts | | |
   | Cost overrun | | Token limits | | Spend caps | | Approval above a threshold |
   | Unauthorized action | Network rules | Authentication | | Tool allow-list | On-behalf-of user rights | Approval for irreversible actions |

2. Foundry guardrails: map checks to the four intervention points: user input, model output, tool calls and tool responses. The two tool intervention points need support from the tool. Agents can use content safety guardrails, PII and Task Adherence, but don't support the groundedness control.
3. Gateway: authenticate callers and set token and request limits. The token policy returns 429 over the rate and 403 when a quota is used up.
4. Agent code: set timeouts, a maximum number of tool calls and turns, spend caps, and allow-lists for tools and destinations.
5. Tools: give each tool a least-privilege identity. Where the user's rights must apply, prefer managed user delegation through a toolbox; if a backend must use on-behalf-of, validate the incoming token for that API and exchange it for a delegated token scoped to the downstream service.
6. People: require approval for irreversible or high-value actions, as the Agent Service transparency note recommends for actions with unintended consequences.
7. Start with a few high-value controls, measure latency and false positives, then add more. [Practice 7](/ai-for-fsi/production/practices/#practice-7) covers the control-coverage matrix and its safe allow and block tests.
