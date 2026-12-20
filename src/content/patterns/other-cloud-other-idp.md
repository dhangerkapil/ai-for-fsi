---
title: "Our agents run on another cloud and our identity provider is not Entra"
pillar: identity-access
secondary: [multi-model]
segments: [Payments, Banking]
stage: Explore
evidence: { source: C-F-20, basis: customers, count: 3 }
quote: "We want the models, guardrails and evaluation, but our control plane, gateway and identity stay ours."
why: "Large firms standardized on their own control plane, gateway and identity provider long before generative AI, and they will not replace them for one platform."
worked: "Position Foundry as the model, guardrail and evaluation layer that works with the existing control plane. Federate workload identities from the existing identity provider or Kubernetes into Microsoft Entra ID, separate policy decision points from enforcement points, put the existing gateway in front of Foundry, and measure the latency each hop adds."
learn: [D1, E3, A4]
repos: []
---
