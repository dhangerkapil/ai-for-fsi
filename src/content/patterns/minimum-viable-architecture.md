---
title: "The landing zone is too much. We need a minimum viable architecture"
pillar: poc-to-production
secondary: [security-networking]
segments: [Cross-FSI]
stage: Explore
evidence: { source: C-RA-16, basis: qualitative }
quote: "We deployed parts of the landing zone. What is the minimum we must have, and why each piece?"
why: "Full landing zones cover everything; teams need the smallest secure baseline and the reasoning behind each component."
worked: "Start with a minimum viable model-serving baseline: gateway front door, private endpoints, managed identity, a central model-serving resource, monitoring with Application Insights and Azure Monitor, and usage attribution. Then add knowledge and agent layers, and explain why each component is there."
learn: [P2, P3, E3]
repos: [foundry-usage-metering]
---
