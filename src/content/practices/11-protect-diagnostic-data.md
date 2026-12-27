---
number: 11
title: "Protect diagnostic data from its first write"
part: "Release and operations"
pillar: observability-operations
summary: "Tracing makes extra copies of prompts, retrieved content, tool arguments and outputs. List every place that content lands (Application Insights, OpenTelemetry collectors, governance and security copies, tool logs, exports and support packages) and give each one an owner, access rules, retention and deletion. Route sensitive content to the dedicated table and protect it, keep secrets out of prompts and traces, and test access with unique test markers before any real data arrives."
watchFor:
  - "Treating routing as protection; suppression, redaction, access limits and retention solve different problems."
  - "Assuming a routing change removes sensitive values already written to older tables."
  - "Reading zero query rows as denied access when the data may simply be missing."
check: "First-write behavior and effective access verified for every intended destination, using non-production test data."
learn: [J1, J2, F3]
post: multi-agent-production-part-2
features: ["Routing sensitive trace content to a dedicated table", "Protected tables in Azure Monitor Logs", "Microsoft Defender protection for Foundry agents"]
---
