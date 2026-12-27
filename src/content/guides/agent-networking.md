---
title: Choose agent networking before the first build
summary: Decide between a Microsoft-managed and your own virtual network at account creation, give standard agent resources their own private endpoints, and test every network path from the agent runtime.
audience: [Network engineers, Platform engineers, Security teams]
pillars: [security-networking]
whenYouNeedIt: You plan any agent, toolbox or hosted agent in a private-network estate.
checks:
  - Every network path is tested from the agent runtime, in every region you deploy to.
  - DNS resolves every private endpoint to its private address from the agent's network.
  - An approved request succeeds and an unapproved request fails. Save both results with the managed rules or your own firewall logs.
  - Web grounding is either approved as internet egress or switched off.
traps:
  - Assuming a private endpoint for model calls also covers agents.
  - Creating the Foundry account first and deciding on network injection later.
  - Forgetting that a search private endpoint covers inbound traffic only; outbound access to data sources needs shared private links.
  - Treating web grounding as an internal tool when it sends queries outside the network.
learn: [C1, U2, U3, C2, C3, C4, P3, C5, B5]
stepRefs: [[C1], [C1, U2, U3], [C2], [C3], [C4], [C1, U2, U3, P3], [C5], [B5]]
reviewed: "2026-12-20"
---
## Steps

1. Separate the two needs. Model calls alone need a private endpoint. Agents need an agent networking mode as well.
2. Choose the mode before you create the Foundry account, because network injection is configured at account creation. Plan the inbound private endpoint with it.

   | Mode | Choose it when |
   | --- | --- |
   | Microsoft-managed virtual network | Security accepts isolation settings, outbound rules and test results as evidence. Microsoft manages the subnet and doesn't expose outbound traffic logs. |
   | Bring your own network | The firm requires its own traffic logs, inspection or routing. Plan the delegated subnet, routes and firewall in each region. |

3. For standard agent setup, get approval for Storage, Azure Cosmos DB for NoSQL, Foundry IQ (Azure AI Search) and Azure Key Vault for secrets. For a private design, check endpoint and DNS requirements for each dependency, including the vault. Give the identity that deploys the capability settings Storage Blob Data Contributor on the storage account and Cosmos DB Operator on the Cosmos DB account (Foundry IQ needs no caller role for that step).
4. For Foundry IQ, set up supported shared private links for private outbound access to data sources. The search private endpoint covers inbound client connections only.
5. Consider a network security perimeter for PaaS boundaries. Start in Transition mode to review logs, then move to Enforced mode, which blocks traffic outside the allowed rules.
6. Test each applicable path per region: image pull, ingress, egress, models, tools, retrieval, identity endpoints and telemetry. For ordinary egress, try one approved and one unapproved destination from the agent. With managed networking, export the isolation mode (Allow only approved outbound) and rules alongside both results. With your own network, match both results to the route and your firewall logs.
7. For hosted agents, audit egress settings with Azure Policy before you deny noncompliant changes. Check the listed regions for this policy support.
8. Treat web grounding as internet egress that needs an explicit decision. Web Search for prompt agents uses Web IQ for general search; review the terms for data that may leave the Azure compliance boundary.
