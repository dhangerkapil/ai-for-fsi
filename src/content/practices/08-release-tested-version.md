---
number: 8
title: "Release the exact version you tested"
part: "Release and operations"
pillar: poc-to-production
summary: "Keep deployment and promotion separate so no user reaches a version before it has passed. Hosted-agent endpoints route to the latest version by default, so pin the serving version before you create the candidate, test that exact candidate, and promote it only after approval. One blue-green design kept the active version in Azure App Configuration and changed it only after the new version validated. The endpoint serves one version at 100%: a session that is running stays on its original version, but an idle session moves to the new version when it resumes, so plan for both. Pin artifacts, keep a signed SBOM, and track model retirement."
watchFor:
  - "Expecting the version selector to split traffic, or assuming every existing session stays on the old version: idle sessions move to the new one when they resume."
  - "Assuming rollback repairs state the candidate already wrote."
  - "Promoting on an active label, a mutable image tag or a merged change."
check: "One immutable evidence package, a demonstrated promotion and recovery, and tests of a running session, an idle session that resumes after promotion, and a new session."
learn: [J3, L3, L1]
post: multi-agent-production-part-2
---
