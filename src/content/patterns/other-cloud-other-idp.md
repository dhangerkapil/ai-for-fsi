---
title: "Our agents run on another cloud and our identity provider is not Entra"
pillar: identity-access
secondary: [multi-model]
segments: [Payments, Banking]
stage: Explore
evidence: { basis: customers, count: 3 }
quote: "We want the models, guardrails and evaluation, but our control plane, gateway and identity stay ours."
why: "Large firms standardized on their own control plane, gateway and identity provider long before generative AI, and they will not replace them for one platform."
worked: "Use Foundry as the model, guardrail and evaluation layer that works with the existing control plane. For each workload, the identity team adds a federated credential to a user-assigned managed identity or app registration in Microsoft Entra ID that trusts the existing identity provider's or Kubernetes cluster's tokens, so the workload gets Entra tokens without a stored secret; Microsoft Learn documents this for Kubernetes on other clouds or on-premises, AWS, Google Cloud and SPIFFE. Then put the existing gateway in front of Foundry and measure the latency each hop adds. Our recommendation, not a documented Microsoft pattern: keep policy decisions in the firm's own engine and enforcement at the gateway, so neither depends on Foundry."
learn: [D7, D1, E3, A4, K2, I1]
repos: []
---
