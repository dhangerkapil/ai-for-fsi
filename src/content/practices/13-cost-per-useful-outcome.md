---
number: 13
title: "Measure cost per useful outcome"
part: "Release and operations"
pillar: cost-billing
summary: "The cheapest token is not always the cheapest finished task. Add up every attempt (successful, failed, cancelled and retried) plus shared and idle costs, and divide by the number of unique outcomes you verified as useful. Keep estimates, rates and actual charges apart, and budget the evaluation and optimization work too, since judge calls, red-team runs and test executions all consume resources. Enforce limits when admitting work, because budget alerts on their own do not stop consumption."
watchFor:
  - "Relying on budget alerts to stop spending."
  - "A smaller model or lower reasoning effort that cuts one charge but adds retries, failures or manual rework."
  - "Reporting a ratio when there are zero verified outcomes; report the spend and zero outcomes instead."
check: "Meter units, workload assumptions, retry and idle behavior and cost owners recorded, with estimates reconciled against actual usage before scaling."
learn: [H2, H4]
post: multi-agent-production-part-2
---
