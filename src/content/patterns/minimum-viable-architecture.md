---
title: "The landing zone is too much. We need a minimum viable architecture"
pillar: poc-to-production
secondary: [security-networking]
segments: [Cross-FSI]
stage: Explore
evidence: { basis: qualitative }
quote: "We deployed parts of the landing zone. What is the minimum we must have, and why each piece?"
why: "Full landing zones cover everything; teams need the smallest secure baseline and the reasoning behind each component."
worked: "Start with a shared model service: a gateway, managed identity, a Foundry account and private endpoint per region, monitoring with Application Insights and Azure Monitor, and usage attribution. Prove each route before adding knowledge and agents."
learn: [P2, P3, E3]
repos: [foundry-usage-metering]
---
