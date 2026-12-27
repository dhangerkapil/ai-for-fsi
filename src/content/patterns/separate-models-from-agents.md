---
title: "Should agents live in the same Foundry resource as our models?"
pillar: governance-risk
secondary: [security-networking]
segments: [Banking, "Capital Markets", Insurance]
stage: Pilot
evidence: { basis: qualitative }
quote: "Central IT owns model access and the business units build agents. So who owns which resource?"
why: "Model serving and agent building have different owners, approvals and blast radius."
worked: "Let central IT run a shared model service behind the gateway, with a Foundry account and private endpoint per region. Business units own the agents in separate resources. For a prompt agent using a connected or bring-your-own model through an AI gateway connection, don't count on agent guardrails. Central IT configures input and output checks on each supported model deployment and uses gateway or application checks for other models. The business unit checks proposed actions in code and runs Prompt Shields document checks on tool results. Model controls cannot replace agent tool checks. Record who supplies each missing control in the review pack."
learn: [E4, E3, K2, U12, V2, D2, P3]
repos: []
---
