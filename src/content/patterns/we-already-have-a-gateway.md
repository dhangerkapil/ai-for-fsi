---
title: "We already have an AI gateway, and it is not Azure's"
pillar: security-networking
secondary: [cost-billing, multi-model]
segments: [Cross-FSI]
stage: Pilot
evidence: { basis: customers-at-least, count: 6 }
quote: "Our enterprise gateway is already in place. Please do not make us replace it to use Foundry."
why: "An existing enterprise API gateway can remain the front door, but the platform team must check which model-specific controls it can enforce."
worked: "Ask the platform team to mark which controls the existing gateway enforces for each model. Test authentication, token limits, failover, request logging and cost attribution. Record any gap and name the application owner who will close it. If you use Azure API Management, check its AI gateway policies. Verify private connectivity and regional redundancy before production."
learn: [E1, E3, E2, E5, E4]
repos: [foundry-usage-metering]
---
