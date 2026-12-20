---
title: We moved fast and now have to go back and fix the foundation
pillar: poc-to-production
secondary: [capacity-throughput, cost-billing]
segments: [Cross-FSI]
stage: Production
evidence: { source: C-RA-1, basis: qualitative }
quote: We ran through pilots without securing how we serve models. Now we need chargeback, failover, spillover and a gateway before we can scale.
why: In the FSI teams we work with, most production AI is still model consumption (chat, retrieval, document processing), not agents. Teams skip the serving foundation to get a demo out, then hit it at scale.
worked: "A staged path. Stage 1: serve models well (gateway front door, private endpoints, managed identity, spillover from provisioned to standard deployments in the same resource, gateway routing across regions, usage attribution and chargeback). Stage 2: ground in your knowledge. Stage 3: build agents. Don't start stage 3 until stage 1 holds."
learn: [E1, G3]
repos: [foundry-usage-metering, agentic-ai-immersion]
---
