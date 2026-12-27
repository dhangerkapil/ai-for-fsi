---
title: "Managed network or our own subnet? We cannot change it later"
pillar: security-networking
secondary: []
segments: [Cross-FSI]
stage: Pilot
evidence: { basis: qualitative }
quote: "Model calls only needed a private endpoint. Agents and tools brought a whole new networking decision."
why: "Model consumption needs only a private endpoint. Agents, toolboxes and hosted agents need an agent networking mode, and that choice is made when the resource is created."
worked: "Ask which proof security will accept. A managed network offers isolation settings and outbound rules, not outbound traffic logs. Test an allowed and a denied connection in each region. For your own traffic logs or inspection, bring a delegated subnet and route through your firewall. Then choose platform-managed stores or the standard setup with your own Storage, Foundry IQ, Azure Cosmos DB and Key Vault for secrets. Each dependency you bring needs approval, role assignments, private endpoints and DNS."
learn: [U2, U3, P3, C1, C2, C3]
repos: []
---
