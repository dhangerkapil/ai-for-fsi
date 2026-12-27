---
number: 3
title: "Name every kind of state and give it an owner"
part: "Design and security"
pillar: agent-design
summary: "An agent application keeps many kinds of state, not one storage box: process memory, session files, conversations, framework checkpoints, approvals and jobs, business records, and indexes and backups. Each needs an owner and its own lifecycle for retention, expiry and deletion. Test saving and loading separately: a saved record proves persistence, and only a correct next turn proves the state was loaded back. Treat an upgrade of the hosting library as a possible state migration, not a routine package bump."
watchFor:
  - "Assuming the state store snapshots memory, variables or the whole filesystem."
  - "Duplicated or lost tool messages after a session resumes."
  - "Treating stopping a session, deleting a mapping and erasing a record as the same operation."
check: "For every store in use, documented ownership and lifecycle, plus tests for reopen, restart, version compatibility, deletion and denied access."
learn: [X13, W89, X10]
post: multi-agent-production-part-1
features: ["State store"]
---
