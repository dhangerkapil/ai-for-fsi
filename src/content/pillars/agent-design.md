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
    detail: "For conversation, checkpoints, files and memory, name the owner and test persistence and hydration separately: reopen, restart, new version, deletion and denied access."
    learn: [B6, D5, R1]
  - step: "Design effects as explicit protocols"
    detail: "The agent proposes, a person approves the exact action, a mandate limits and expires, and a ledger entry is written before each external call so retries are safe. Test approval timeout, duplicate submit, lost acknowledgment and cancellation."
    learn: [P1, K1, D4]
  - step: "Measure cold and warm latency"
    detail: "Measure individual initialization steps, keep start-up work small and decide the cost of warm capacity with the business owner."
    learn: [J4, J3]
  - step: "Decide where agent compute runs"
    detail: "Use hosted agents when their identity, isolation, versioning and tracing meet your controls; use your own container platform when specific controls must be proven there."
    learn: [J3, D5]
checklist:
  - "Every store of state has an owner and a tested reopen, restart and version-change path."
  - "Agents have timeouts, maximum tool calls and maximum turns in code."
  - "Actions with external effects need approval, limits and idempotent retries."
  - "Cold-start latency is measured and the warm-capacity cost is an agreed decision."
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
    fix: "Add human approval, limits and a ledger entry before each external call."
  - id: bounded
    question: "Are agent runs bounded by timeouts and tool-call limits in code?"
    fix: "Set maximum turns, tool calls, time and spend in the agent code."
  - id: cold-start
    question: "Have you measured cold and warm latency separately?"
    fix: "Measure initialization steps and agree the warm-capacity cost with the business owner."
---
