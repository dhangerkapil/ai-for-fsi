---
number: 6
title: "Own knowledge ingestion and authorization, and judge it by what each user can retrieve"
part: "Design and security"
pillar: knowledge-retrieval
summary: "Judge a knowledge subsystem by what each user can actually retrieve, not by whether it deployed or how many documents it holds. Build security filters in trusted code, configure document-level access when the source is created, carry permissions to every chunk, and plan for revocation and deletion (inherited SharePoint permission changes need an explicit refresh). Treat retrieved documents as data, not instructions. Permission to retrieve, to reason with and to disclose are separate decisions, so internal knowledge can inform an answer without being quoted."
watchFor:
  - "Using a filter string or a service credential in place of the user's own query identity."
  - "Rebuilds, restores or backups bringing back documents that were revoked or deleted."
  - "Treating a sensitivity label carried in metadata as enforcement."
check: "With test users and non-production documents, test denied users, revocation, injected documents, stale chunks, deletion and rebuilds, checking generated answers as well as search results."
learn: [M3, M4, M5]
post: multi-agent-production-part-1
features: ["Document-level access features in Azure AI Search", "Spotlighting"]
---
