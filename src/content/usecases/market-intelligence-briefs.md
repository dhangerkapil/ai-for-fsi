---
title: Market and company intelligence briefs
summary: Produce a concise brief on a company, sector or risk from licensed data, internal research and the web, with every claim checked against its source.
segments: [Capital Markets, Insurance, Wealth & Asset Management]
pattern: Multi-agent workflow
capabilities: [Prompt agents, Tools and MCP, Foundry IQ, Web grounding, Evaluations]
stages: ['2', '3']
job: An analyst needs a short, current brief on a company, sector or risk, with sources for every claim, without collecting it by hand from several systems.
built:
  - step: Licensed data as tools
    detail: Licensed data comes through the provider's APIs exposed as tools, never by scraping.
    learn: [B4]
  - step: Internal research through Foundry IQ
    detail: House research is indexed as knowledge sources the agent can cite.
    learn: [M1, M2]
  - step: Web grounding for recent public news
    detail: Web grounding adds recent public information, kept separate from licensed and internal sources.
    learn: [B5]
  - step: Writer agent and checker agent
    detail: A writer agent drafts the brief and a checker agent verifies every claim against its source.
    learn: [P1, I2]
hard:
  - text: Licensing terms for data and for outputs built from it.
    pillar: governance-risk
  - text: Recency and citation quality across licensed, internal and public sources.
    pillar: knowledge-retrieval
  - text: Egress review for web grounding, including what leaves in each search query.
    pillar: security-networking
workshops: []
samples: []
evidence:
  source: C-RA-21
  basis: customers-at-least
  count: 4
---
