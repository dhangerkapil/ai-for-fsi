---
title: "Our agent front end is low-code and our tools are private"
pillar: security-networking
secondary: [agent-design]
segments: [Payments]
stage: Pilot
evidence: { source: C-F-24, basis: customers, count: 2 }
quote: "Users reach the agent through Teams, but every tool behind it is on a private network."
why: "The path crosses a channel, an orchestrator, specialist agents, MCP tools and retrieval, and each hop has its own network and identity rules. Nobody owned the end-to-end path."
worked: "Plan the private path end to end: channel (for example Copilot Studio or Teams), orchestrator and specialist agents in Foundry, enterprise MCP servers exposed through Toolbox, grounding through Foundry IQ, and the network path from the low-code platform to private endpoints. Validate each hop before the build."
learn: [B4, M1, C1]
repos: []
---
