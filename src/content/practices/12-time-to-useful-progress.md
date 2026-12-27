---
number: 12
title: "Measure time to useful progress, not an open connection"
part: "Release and operations"
pillar: observability-operations
summary: "A connection kept alive by a heartbeat can still leave users waiting for anything useful. Define the separate clocks (submission, gateway arrival, readiness, response headers, first token, first useful progress and the verified outcome) and follow the same request across client, proxy, platform, agents, models and tools. Compare cold, warm, resumed, long-history and concurrent requests while holding other settings constant, and change one factor at a time."
watchFor:
  - "Calling every delay a cold start without measuring it."
  - "Treating the first token, or a status message, as a completed task."
  - "Moving initialization after readiness, which may just shift the wait to the first request."
check: "Defined clocks and matched-request traces comparing representative workloads without giving up quality, controls or cost."
learn: [J4, Z2]
post: multi-agent-production-part-2
---
