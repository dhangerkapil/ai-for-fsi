---
title: Choose agent networking before the first build
summary: Decide between a Microsoft-managed and your own virtual network at account creation, give standard agent resources their own private endpoints, and test every network path from the agent runtime.
audience: [Network engineers, Platform engineers, Security teams]
pillars: [security-networking]
whenYouNeedIt: You plan any agent, toolbox or hosted agent in a private-network estate.
checks:
  - Every network path is tested from the agent runtime, in every region you deploy to.
  - DNS resolves every private endpoint to its private address from the agent's network.
  - A denied egress attempt is blocked and logged.
  - Web grounding is either approved as internet egress or switched off.
traps:
  - Assuming a private endpoint for model calls also covers agents.
  - Creating the Foundry account first and deciding on network injection later.
  - Forgetting that a search private endpoint covers inbound traffic only; outbound access to data sources needs shared private links.
  - Treating web grounding as an internal tool when it sends queries outside the network.
learn: [C1, C2, C3, C4, C5, B5]
reviewed: "2026-12-19"
---
## Steps

1. Separate the two needs. Model calls alone need a private endpoint. Agents need an agent networking mode as well.
2. Choose the mode before you create the Foundry account, because network injection is configured at account creation. Plan the inbound private endpoint with it.

   | Mode | Choose it when |
   | --- | --- |
   | Microsoft-managed virtual network | You want a simpler design to approve and don't need your own routing. |
   | Bring your own network | You need to control routing, inspection and peering in your own virtual network. |

3. With standard agent setup, provide your own Storage, Azure Cosmos DB for NoSQL and Foundry IQ (Azure AI Search). Give each its own private endpoint and DNS zone, get each approved, and check the setup identity's permissions on each resource.
4. For Foundry IQ, set up supported shared private links for private outbound access to data sources. The search private endpoint covers inbound client connections only.
5. Consider a network security perimeter for PaaS boundaries. Start in Transition mode to review logs, then move to Enforced mode, which blocks traffic outside the allowed rules.
6. List every path and test it per region: image pull, ingress, egress, models, tools, retrieval, identity endpoints and telemetry.
7. For hosted agents, audit egress settings with Azure Policy (preview) before you deny noncompliant changes. Check the listed regions for this preview.
8. Treat web grounding as internet egress that needs an explicit decision. Web Search for prompt agents is GA; review the terms for data that may leave the Azure compliance boundary.
