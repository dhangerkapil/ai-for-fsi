---
title: Market and company intelligence briefs
summary: Produce a concise brief on a company, sector or risk from licensed data, internal research and the web, with every claim checked against its source.
segments: [Capital Markets, Insurance, Wealth & Asset Management]
pattern: Multi-agent workflow
capabilities: [Prompt agents, Tools and MCP, Foundry IQ, Web grounding, Evaluations]
stages: ['2', '3']
job: An analyst needs a short, current brief on a company, sector or risk, with sources for every claim, without collecting it by hand from several systems.
acceptance: "The research owner includes an outdated source in a test brief. Check that each material claim shows its source date and that stale figures are flagged against the agreed cutoff."
built:
  - step: Licensed data as tools
    detail: "Check the license before adding a provider tool. Record which fields analysts can quote and whether the brief may leave the firm."
    learn: [B4]
  - step: Internal research through Foundry IQ
    detail: "Test the same question with two analysts who have different document permissions. Verify each citation opens for its intended reader."
    learn: [M1, M2]
  - step: Public research in a separate agent
    detail: Give the web research agent only an approved public topic in a fresh conversation. Keep the original request, client names, account numbers, holdings and private tools out of its context. Test a fictional client request and inspect the search queries in the trace. If you cannot verify what left the application, keep web search disabled for that workflow.
    learn: [B5]
  - step: Writer agent and checker agent
    detail: In this design, configure two prompt agents with separate instructions. Give the writer the approved source material. Pass its draft and the same sources to the checker and require a passage for each figure. Hold the brief for the analyst if a passage is missing.
    learn: [P1, B1]
  - step: The firm's review before release
    detail: "Ask the analyst to check the as-of date and currency for each figure. Hold the brief if two sources report different periods for the same measure."
    learn: [Y19]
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
  challenge: licensed-data-and-legacy-rules
  basis: customers-at-least
  count: 4
---
