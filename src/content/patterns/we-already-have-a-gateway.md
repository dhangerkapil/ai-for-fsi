---
title: "We already have an AI gateway, and it is not Azure's"
pillar: security-networking
secondary: [cost-billing, multi-model]
segments: [Cross-FSI]
stage: Pilot
evidence: { source: C-RA-2, basis: customers-at-least, count: 6 }
quote: "Our enterprise gateway is already in place. Please do not make us replace it to use Foundry."
why: "Most FSI firms standardized on an enterprise API gateway before generative AI; a minority use Azure API Management as their AI gateway."
worked: "Treat the gateway as a pattern, not a product: one endpoint in front of many models, authentication, token and rate limits, load balancing and failover across deployments, semantic caching where it fits, request logging and usage attribution. Call it a GenAI gateway in diagrams. When the choice is Azure API Management, use its AI gateway policies. Check private networking and regional redundancy of any gateway before production."
learn: [E1, E3, E2, E5]
repos: [foundry-usage-metering]
---
