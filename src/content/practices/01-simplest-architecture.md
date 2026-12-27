---
number: 1
title: "Choose the simplest architecture and give every part an owner"
part: "Design and security"
pillar: agent-design
summary: "Start with a direct model call, move to one agent with tools if that falls short, and use several agents only when the work clearly needs them, because each step adds handoffs, state and new ways to fail. Pick the orchestration pattern that fits the work (sequential, concurrent, group chat, handoff or magentic). Let models interpret and plan, and keep data access, approvals and business transitions in deterministic code. Give every part an owner and share one end-to-end budget for deadlines, calls, tokens, retries and fan-out."
watchFor:
  - "Adding agents because the framework makes it easy. More agents add coordination, not reliability."
  - "Treating tool discovery as permission. Neither MCP nor Toolbox grants the right to call a tool."
  - "Treating a sandbox for model-generated code as if it were a trusted API."
check: "A simpler-design comparison and an ownership matrix, with bounded termination and explicit degraded behavior."
learn: [P1, W131]
post: multi-agent-production-part-1
---
