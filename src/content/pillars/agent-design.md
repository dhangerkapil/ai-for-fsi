---
title: "Agent design and reliability"
short: "Agent design"
order: 11
icon: bot
summary: "The simplest architecture that does the job, every kind of state named and owned, and explicit protocols for approvals, retries and cancellation. That is what holds up in production."
whyItHappens: "An agent that worked in the demo forgets the conversation in production because storing state and loading it back are separate steps. Containers scale to zero and the first request is slow. Agents that move money or change records need approvals, limits and safe retries that a prompt cannot provide."
whatWorks:
  - step: "Choose the simplest architecture"
    detail: "Start with a prompt agent and built-in tools. Use multiple agents only when justified, and compare sequential, concurrent and handoff patterns. Give every part an owner."
    learn: [P1, B1]
  - step: "Name every kind of state"
    detail: "For conversation, checkpoints, files and memory, name the owner and test persistence and hydration separately: reopen, restart and denied access. Test version changes too: running sessions stay on their original version and idle sessions move to the new one when they resume, and deleting the agent or its last version also deletes its sessions."
    learn: [B6, D5, J3]
  - step: "Design effects as explicit protocols"
    detail: "The agent proposes, a person approves the exact action, and the agent uses timeouts and retries. Our recommended pattern (not a Foundry feature): a mandate that limits and expires, one stable operation ID per approval sent with every attempt, and a ledger entry written before each external call. A ledger entry alone can't tell you whether to resubmit, because a payment can settle before its acknowledgment is lost: hold any uncertain outcome until a lookup at the provider by that operation ID confirms it, and retry only when the provider has no record. Test approval timeout, duplicate submit, cancellation, and a lost acknowledgment that must end in exactly one settlement."
    learn: [K1, P1]
  - step: "Measure cold and warm latency"
    detail: "Measure individual initialization steps, keep start-up work small, and agree the idle timeout, which trades cold starts against compute cost, with the business owner."
    learn: [J4, J3]
  - step: "Decide where agent compute runs"
    detail: "Use hosted agents, which run with a managed endpoint, a dedicated Microsoft Entra identity, session isolation, versioning and end-to-end observability, when those meet your controls; use your own container platform when specific controls must be proven there."
    learn: [B1, J3, D5]
checklist:
  - "Every store of state has an owner and a tested reopen, restart and version-change path."
  - "Agents have timeouts, maximum tool calls and maximum turns in code."
  - "Actions with external effects need approval, limits, one stable operation ID per approval, and reconciliation with the provider before any retry of an uncertain outcome."
  - "Cold-start latency is measured and the idle timeout is an agreed decision."
learn: [B1, P1, J3, J4, D5, K1]
guides: [hosted-agents-in-production, layer-controls-for-agents]
selfCheck:
  - id: simplest
    question: "Did you compare a simpler design before choosing multiple agents?"
    fix: "Record the single-agent or prompt-agent comparison and keep the simplest design that passes."
  - id: state
    question: "Is every kind of state named, owned and tested for hydration?"
    fix: "List each store and test reopen, restart and resume after a new version."
  - id: effects
    question: "Do actions with external effects require approval and safe retries?"
    fix: "Add human approval, limits, one stable operation ID per approval and a ledger entry before each external call; hold uncertain outcomes until a provider lookup by that ID confirms them, and test that a lost acknowledgment ends in one settlement."
  - id: bounded
    question: "Are agent runs bounded by timeouts and tool-call limits in code?"
    fix: "Set maximum turns, tool calls, time and spend in the agent code."
  - id: cold-start
    question: "Have you measured cold and warm latency separately?"
    fix: "Measure initialization steps and agree the warm-capacity cost with the business owner."
---
