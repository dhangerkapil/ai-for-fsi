---
title: "Managed network or our own subnet? We cannot change it later"
pillar: security-networking
secondary: []
segments: [Cross-FSI]
stage: Pilot
evidence: { source: C-RA-6, basis: qualitative }
quote: "Model calls only needed a private endpoint. Agents and tools brought a whole new networking decision."
why: "Model consumption needs only a private endpoint. Agents, toolboxes and hosted agents need an agent networking mode, and that choice is made when the resource is created."
worked: "Decide the agent networking mode before the first agent build. A managed virtual network is simpler to approve. Bringing your own subnet requires your own Storage, Foundry IQ and Azure Cosmos DB, each with its own approval, private endpoints and DNS zones. Confirm the managed network's firewall and logging meet your security team's needs, and validate every network path per region before rollout."
learn: [C1, C2, C3]
repos: []
---
