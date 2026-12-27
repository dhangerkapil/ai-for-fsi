---
title: "Knowledge and retrieval"
short: "Knowledge & retrieval"
order: 10
icon: library
summary: "Grounding is where permissions, freshness and proprietary content meet. Own ingestion and authorization, and keep retrieval, reasoning and disclosure as separate steps."
whyItHappens: "Teams build custom retrieval stacks before testing the native option, copy documents locally to give agents access, and forget that indexes need permission metadata and deletion handling. Proprietary content is only protected if retrieval enforces per-user access."
whatWorks:
  - step: "Start with Foundry IQ"
    detail: "A knowledge base orchestrates subqueries and semantic reranking across knowledge sources. Measure it against the requirement before building custom retrieval."
    learn: [M1, M2]
  - step: "Enforce permissions at query time"
    detail: "Pass the delegated user identity at query time for ADLS Gen2 ACLs and Blob RBAC, and ingest SharePoint permission metadata. Test inherited access after changes, allowing for propagation delays."
    learn: [M3, M4]
  - step: "Handle change and deletion from the first run"
    detail: "Treat deletion and access changes as two procedures. Deletion: configure deletion detection before the first indexer run so removed documents do not stay searchable; the soft-delete strategies don't cover one-to-many indexing, where one document becomes many search documents, so that case needs its own delete step that removes every child document. Access change: a user losing permission to a document that still exists isn't a deletion, and some site or library permission changes leave stale grants on indexed chunks until permissions are refreshed. Resynchronize permissions or reprocess the affected documents, wait for the run to finish, then test with a revoked user and with a user who keeps access."
    learn: [M5, M4]
  - step: "Keep search endpoints private"
    detail: "A search private endpoint covers inbound connections; set up shared private links separately for outbound access to data sources. Shared private links need a Dedicated service and a supported source; serverless doesn't support them, and SharePoint Online is not a supported target, so that source connection stays public."
    learn: [C3, M2]
  - step: "Use structured extraction for documents"
    detail: "Have the data owner build a human-checked golden set per document type. Weight decision-driving amounts, dates and parties, then compare candidate pipelines on accuracy, completeness, consistency, latency and cost. Record which errors require a reviewer before you choose the model."
    learn: [M6]
checklist:
  - "Retrieval enforces per-user permissions, tested with a denied user."
  - "Deletion detection is configured on every indexer, one-to-many indexes have their own delete step, and permission changes have a tested refresh procedure."
  - "Agents reach enterprise content through governed connectors, never local copies."
  - "Search has private endpoints and shared private links for data sources."
learn: [M1, M2, M3, M4, M5, M6]
guides: [evaluate-document-pipelines]
selfCheck:
  - id: native-first
    question: "Did you test Foundry IQ before building custom retrieval?"
    fix: "Run the native knowledge base against your golden questions and build custom parts only where it fails."
  - id: acl
    question: "Does retrieval return only what the user is allowed to see?"
    fix: "Enable query-time ACL or RBAC filtering and test with a denied user."
  - id: deletion
    question: "Do deleted or revoked documents disappear from search?"
    fix: "Configure deletion detection before the first indexer run and test a deleted document. Separately, after a permission change, resynchronize permissions or reprocess the affected documents, wait for completion, and test a revoked user and a user who keeps access."
  - id: no-local-copies
    question: "Do agents reach content without anyone copying it locally?"
    fix: "Expose approved stores through governed connectors or a toolbox with identity enforced."
---
