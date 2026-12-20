---
number: 8
title: "Release the exact version you tested"
part: "Release and operations"
pillar: poc-to-production
summary: "Keep deployment and promotion separate so no user reaches a version before it has passed. Hosted-agent endpoints route to the latest version by default, so pin the serving version before you create the candidate, test that exact candidate, and promote it only after approval. One blue-green design kept the active version in Azure App Configuration and changed it only after the new version validated. The endpoint serves one version at 100% and existing sessions stay on their version, so plan session draining. Pin artifacts, keep a signed SBOM, and track model retirement."
watchFor:
  - "Expecting the version selector to split traffic or move existing sessions."
  - "Assuming rollback repairs state the candidate already wrote."
  - "Promoting on an active label, a mutable image tag or a merged change."
check: "One immutable evidence package, a demonstrated promotion and recovery, and tests of both old and new sessions."
learn: [J3, L3, L1]
post: multi-agent-production-part-2
---
