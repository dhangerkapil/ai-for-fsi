---
title: Employee benefits benchmarking and plan analysis
summary: Compare plan designs, costs and provisions across employers and markets, and draft a benchmark summary that an analyst finishes and signs off.
segments: [Insurance, Wealth & Asset Management]
pattern: Multi-agent workflow
capabilities: [Hosted agents, Agent Framework workflows, Tools and MCP, Foundry Models, Observability]
stages: ['2', '3']
job: An analyst needs a like-for-like comparison of benefit plans from documents in many formats, with every number traceable to its source, so the first draft of a benchmark takes hours instead of days.
acceptance: "The benefits analyst runs both paths against the same fictional plans. Check each limit and exclusion against the supplied plan data. Record any omitted topic or comparison that changes with the path."
built:
  - step: Two hosted agents, two workflows
    detail: The sample runs the same problem two ways, a structured pipeline on the Invocations protocol and a conversational analyst on the Responses protocol, so you can compare them.
    learn: [B1]
  - step: 'Path A: nine topic reviews in parallel, one JSON report'
    detail: One request is sliced into nine benefit topics that are reviewed in parallel, with tool use coded in the pipeline; schema and quality checks validate the output before one JSON benchmarking report is returned. This is the repeatable path.
    learn: [W131, P1]
  - step: 'Path B: an analyst with skills and tools'
    detail: The methodology and regulatory guidance sit in the agent's instructions as skills, and the model calls web search and code interpreter through the Foundry toolbox, answering with its tables and code.
    learn: [B4]
  - step: 'Your addition: extraction from plan documents'
    detail: The sample uses synthetic structured data. To benchmark from real plan documents, add structured extraction with a fixed schema per document type, keeping the source document and page beside each value.
    learn: [M6]
  - step: Analyst sign-off before anything leaves the firm
    detail: 'Your process: a benefits analyst reviews and signs off before results go to a client; a workflow can pause for that decision.'
    learn: [W132]
hard:
  - text: Data lineage for every number in the benchmark, back to the document and page it came from.
    pillar: governance-risk
  - text: Consistent extraction across document formats, measured per field rather than as one average.
    pillar: evaluation-quality
  - text: Keeping each client's data separate per engagement, in storage, indexes and agent context.
    pillar: identity-access
  - text: Logging and tracing that never capture personal data from plan documents.
    pillar: observability-operations
workshops: [agentic-ai-immersion]
samples: [benefits-intelligence-agents]
evidence:
  challenge: legal-holds-for-ai
  basis: customers
  count: 2
---
