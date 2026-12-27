---
number: 7
title: "Build a control-coverage matrix for every boundary"
part: "Design and security"
pillar: security-networking
summary: "List every boundary (input, retrieved content and tool output, handoffs, tool calls, generated code, output and network) and record which control applies and what evidence shows it works. Know the configuration traps: with no guardrail policy there is no hosted content-safety guardrail, an invalid policy reference can look active without filtering, payloads over the size limits can skip screening, and a streamed response can end in a content-filter error after HTTP 200. Guardrails don't cover connected or bring-your-own models used through an AI gateway connection, and groundedness applies to model calls, not agents. Use Prompt Shields, PII filtering, groundedness and Task Adherence for their different risks, enforce their signals, and red-team the exact agent version you plan to release."
watchFor:
  - "Replacing several controls with one product that seems to cover them all."
  - "Assuming content controls grant or limit authority to retrieve data or call tools."
  - "Reading a clean scan as proof for paths, tools or regions it did not test."
check: "Safe allow and block tests for invalid policies, selectors, payload limits, partial streams, errors and unsupported paths, with effective settings and remaining gaps recorded."
learn: [K2, K3]
post: multi-agent-production-part-1
features: ["Tool call and tool response intervention points", "Task Adherence", "Microsoft Defender protection for Foundry agents"]
---
