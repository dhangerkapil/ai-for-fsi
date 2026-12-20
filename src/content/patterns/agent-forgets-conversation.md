---
title: "Our hosted agent worked in the demo and forgot the conversation in production"
pillar: agent-design
secondary: [observability-operations]
segments: [Insurance]
stage: Pilot
evidence: { source: C-F-1, basis: customers, count: 1 }
quote: "The workflow ran fine, but when a user came back the agent had no idea what was said before."
why: "Storing conversation state and loading it back into the agent (hydration) are separate steps. A workflow wrapped as an agent can persist every turn and still start each run without them."
worked: "Test persistence and hydration separately: reopen a conversation, restart the container, deploy a new version and resume an old session, and check what the agent actually receives on each turn. Name the owner of every store (conversation, checkpoints, files, memory)."
learn: [B1, B6, J3, D5]
repos: [microsoft-iq-durable-harness-foundry, agentic-ai-immersion]
---
