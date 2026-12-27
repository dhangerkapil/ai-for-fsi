---
number: 14
title: "Rehearse recovery until an authorized user can complete the task again"
part: "Release and operations"
pillar: observability-operations
summary: "Infrastructure that is back online does not prove recovery. Set recovery point and recovery time objectives from business impact, list every dependency the task needs, and use the supported restore paths, since restoring data and reconnecting it to the service are different steps. Rehearse failover and failback in an authorized test environment first, then hand over with named owners, service-level objectives, runbooks and the residual risks that were approved. Plan how AI-generated content is disclosed: provenance coverage varies, and editing can remove it."
watchFor:
  - "A restored index that brings back documents whose access was revoked."
  - "Assuming a database's native restore reconnects everything the platform manages."
  - "Treating existing backups, or a successful launch, as proof that recovery is done."
check: "A supported recovery path, correct restored access and state, usable runbooks and an accepted operating handover."
learn: [J6, K4]
post: multi-agent-production-part-2
---
