---
title: "Which guardrails first, and what do they cost in latency?"
pillar: governance-risk
secondary: [evaluation-quality]
segments: [Cross-FSI]
stage: Pilot
evidence: { basis: customers, count: 3 }
quote: "Security wants every control switched on, and the product team is worried about latency and false blocks."
why: "Each control adds latency and some false positives, and nobody had measured them on real traffic, so the debate ran on opinion."
worked: "First check which models and agents a guardrail can cover at all: connected and bring-your-own models used through an AI gateway connection aren't covered, and groundedness doesn't take effect on agents. Start with a small set of high-value controls (prompt-attack detection on inputs and tool results, PII handling, harmful-content filters at your policy severity). Measure latency, cost and false-positive rate on real samples, then add more. Run looser settings in development and stricter ones in production, kept in code so the difference is reviewed. Put a web application firewall and the gateway in front if traffic must be blocked before it reaches Foundry."
learn: [K2, K3, E1]
repos: []
---
