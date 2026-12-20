---
title: "Security and networking"
short: "Security & networking"
order: 1
icon: shield
summary: "Model calls need a private endpoint. Agents, tools and web grounding bring network decisions that are fixed when the resource is created, so make them before the first agent build."
whyItHappens: "Teams approve private endpoints for model consumption and assume the same design covers agents. Agents add an agent networking mode (managed virtual network or your own subnet) chosen at creation, private paths to tools and data, and egress such as web grounding. Each new path needs its own approval, DNS and firewall rules, and a missed one surfaces late as a blocked pilot."
whatWorks:
  - step: "Put a GenAI gateway in front of every model"
    detail: "One private front door for all model traffic: authentication, token limits, routing and request logging. Keep the gateway you already run if it meets these needs; Azure API Management has documented AI gateway policies if you choose it."
    learn: [E1, E3]
  - step: "Choose the agent networking mode before the first agent"
    detail: "A Microsoft-managed virtual network is simpler to approve. Bringing your own network is configured when the Foundry account is created and pairs with the standard agent setup (your own Storage, Azure Cosmos DB and Foundry IQ), each needing private endpoints and DNS zones."
    learn: [C1, C2]
  - step: "Validate every network path per region"
    detail: "Test image pull, ingress, egress, model calls, tool calls, retrieval, identity endpoints and telemetry in each region before rollout, including DNS failure and denied destinations."
    learn: [C1, C3]
  - step: "Treat web grounding as an approved egress path"
    detail: "Decide per agent whether web search is allowed, what data may appear in queries, and log every call. Review the terms for data that may leave the Azure compliance boundary."
    learn: [B5, C5]
  - step: "Use a network security perimeter in Transition mode first"
    detail: "Associate Foundry with a perimeter in Transition mode, review the access logs, then move to Enforced mode once the allowed rules are complete."
    learn: [C4]
checklist:
  - "All model traffic goes through one gateway on a private endpoint, with no public access on the Foundry resource."
  - "The agent networking mode is decided and recorded before any agent is built."
  - "Every dependency in the standard agent setup has a private endpoint and a DNS zone."
  - "A region-by-network-path test matrix has passed for each region you deploy to."
  - "Web grounding is allowed only for named agents, with query content reviewed and every call logged."
learn: [C1, C2, C3, C4, E1, B5]
guides: [agent-networking, genai-gateway, security-and-architecture-review]
selfCheck:
  - id: gateway
    question: "Do all model calls go through one gateway on a private endpoint?"
    fix: "Put a GenAI gateway in front of every deployment and disable public network access on the Foundry resource."
  - id: agent-network-mode
    question: "Have you decided the agent networking mode before building agents?"
    fix: "Choose managed virtual network or your own subnet now, since the choice is made when the resource is created."
  - id: dependencies
    question: "Do the storage, database and search dependencies have private endpoints and DNS zones?"
    fix: "List the standard agent setup dependencies and get each one approved with private endpoints and DNS."
  - id: path-tests
    question: "Have you tested every network path in every region you deploy to?"
    fix: "Build a region and path matrix (image pull, models, tools, retrieval, identity, telemetry) and run it before rollout."
  - id: egress
    question: "Is web grounding treated as a reviewed egress path with logging?"
    fix: "Allow web search per agent, review query content and the data terms, and log every call."
---
