---
title: "We assumed guardrails would stop runaway tool calls"
pillar: governance-risk
secondary: [agent-design]
segments: [Payments, Banking]
stage: Pilot
evidence: { source: C-F-6, basis: customers, count: 3 }
quote: "Which guardrail is it that stops an agent looping on a tool?"
why: "Content guardrails classify inputs and outputs for risk (harmful content, prompt attacks, protected material, PII). Rate limits, quotas, timeouts and loop limits are a different control layer."
worked: "Layer the controls: content guardrails in Foundry at the documented intervention points (agent guardrails are in preview); token and request limits in the gateway; timeouts, maximum tool calls, maximum turns and spend caps in agent code; network controls at the perimeter. Write down which layer owns each risk and test each one with safe allow and block cases."
learn: [K2, K3, E1, E2]
repos: [agentic-ai-immersion]
---
