---
title: "The first request after a quiet period is slow"
pillar: agent-design
secondary: [cost-billing]
segments: [Insurance]
stage: Pilot
evidence: { source: C-F-3, basis: customers, count: 1 }
quote: "Users sit and wait on the first call every morning."
why: "Containerized agents scale down when idle, and the next request pays the start-up cost. Keeping compute warm costs money while nobody is using it."
worked: "Measure cold and warm latency separately and time each initialization step. Tune idle and scaling settings for the workload, reuse sessions where the design allows, lazy-load large clients and indexes, and agree the cost of warm capacity with the business owner instead of discovering it."
learn: [J3, J4]
repos: [microsoft-iq-durable-harness-foundry]
---
