---
title: "We use provisioned, priority, pay-as-you-go and several regions at once"
pillar: capacity-throughput
secondary: [cost-billing]
segments: [Cross-FSI]
stage: Production
evidence: { source: C-RA-4, basis: qualitative }
quote: "Our serving layer is a mix of provisioned throughput, priority processing, pay-as-you-go spillover and more than one region."
why: "Price, latency and capacity differ by deployment type and region, so production estates combine them."
worked: "Design routing for the mix from day one: provisioned throughput for steady load, spillover to standard for bursts, priority processing for latency-critical paths, Batch for offline work, and at least two regions. Put the routing policy in the gateway and keep per-deployment metrics. Plan capacity per subscription and region, since each pair has its own quota."
learn: [G2, G3, G5, G4, G1, E3]
repos: [batch-web-iq-search-optimization]
---
