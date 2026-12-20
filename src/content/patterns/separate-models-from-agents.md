---
title: "Should agents live in the same Foundry resource as our models?"
pillar: governance-risk
secondary: [security-networking]
segments: [Banking, "Capital Markets", Insurance]
stage: Pilot
evidence: { source: C-RA-3, basis: qualitative }
quote: "Central IT owns model access and the business units build agents. So who owns which resource?"
why: "Model serving and agent building have different owners, approvals and blast radius."
worked: "Separate them: a central model-serving Foundry resource owned by central IT or the data platform team, behind the gateway, and business-unit Foundry resources for agents that consume models through the gateway rather than deploying their own. Direct resource-to-resource connections exist, but most FSI teams still want the gateway in the middle for policy and attribution."
learn: [E4, E3, D2, P3]
repos: []
---
