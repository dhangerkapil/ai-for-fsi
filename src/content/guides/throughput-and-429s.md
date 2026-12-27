---
title: Plan throughput and stop fighting 429s
summary: Classify traffic, choose a serving mix of provisioned, standard, priority, Batch and Flex, and make retries, spillover and gateway routing provable before production.
audience: [Platform engineers, Architects]
pillars: [capacity-throughput]
whenYouNeedIt: Users see throttling or latency spikes at peak, or offline jobs slow down the interactive app.
checks:
  - A load test at 1.5 to 2 times expected peak.
  - A forced-429 test that records the matching model and version on both deployments and shows a successful spillover response. Test gateway failover and client retries separately.
  - Test two blocked 429 responses, one before a budget reset and one before the control expires. Both must fail immediately without retries and show the correct event and time in UTC. Test a rate-limit 429 separately for bounded backoff.
  - Dashboards that show which deployment and service tier served each request.
traps:
  - Retry storms without a cap on attempts, or retries that ignore retry-after-ms.
  - Treating a cost control block as a rate limit. A retry after the control expires can incur charges without that spending limit.
  - One deployment shared between batch jobs and chat.
  - Sizing from average traffic instead of peak, or from the wrong deployment type's quota.
  - Expecting spillover to move traffic to another resource or region. It doesn't; that is the gateway's job.
learn: [G1, G2, G3, G4, G5, G6, E3, F5, S13]
stepRefs: [[G4, G6], [G1, F5], [G2, G3, G5, G4, G6], [G3], [G5], [G4], [E3], [S13, G1], [G5], [G2]]
repos: [batch-web-iq-search-optimization]
reviewed: "2026-12-18"
---
## Steps

1. Classify traffic: interactive and latency-critical, interactive with tolerance, and offline (evaluation, enrichment, backfills).
2. Size each class in tokens per minute at peak, not average. Quota is allocated per subscription, region, model and deployment type, so size against the deployment type you will actually use.
3. Choose a serving mix: provisioned throughput for the steady base, a standard deployment as spillover for bursts, and priority processing where latency matters. For offline work, check the model version, deployment type and region before choosing Batch or Flex. If neither fits, get the cost approved on the original endpoint.
4. Before you enable spillover on a provisioned deployment, find an active Standard (pay-as-you-go) deployment in the same resource. Both deployments must use the same model and version. Select that target for spillover. In the forced-429 test, check for a successful response with the provisioned deployment name in `x-ms-spillover-from-deployment` and `429` in `x-ms-spillover-error`.
5. Priority processing works only on Global Standard or US Data Zone Standard deployments of a supported model. EU Data Zone Standard and Regional Standard deployments are currently ineligible, so an EU-residency design can't plan on it. It uses the same quota as standard processing, and the service can route some priority requests to standard processing during rapid ramps or peaks. Check the priority processing page for current model and region availability.
6. Keep offline work on its own deployment so it can't starve interactive traffic.
7. Route between resources and regions in the gateway. That is a separate decision from spillover, with its own health checks and data residency review.
8. Turn off automatic retries in the client library and inspect each 429. If it carries `x-ms-budget-cause: budget_exceeded`, fail immediately without retrying, even if a chat completion says `Retry-After: 30`. Show `x-ms-budget-window-reset` in UTC. It gives the earlier of the budget reset and the control's expiry. Check the blocking control's schedule. Label a matching time **Budget reset** only if the control continues past that reset. If the control ends first or at the same time, label its end **Control expires**. Expiry ends that protection. If you can't confirm the schedule or the times disagree, show **Reset or expiry**. Ask the budget owner to confirm coverage before resuming. For streamed agent responses, catch the block as an error event in the HTTP 200 stream and stop. For a rate-limit 429, honor `retry-after-ms` when present. Otherwise use bounded exponential backoff with jitter for transient 408, 429 and 5xx errors. Cap attempts.
9. Record tokens, 429 rate, latency and the service tier that processed each request, per deployment.
10. Deploy provisioned capacity before you buy a reservation: a reservation is a billing discount, not reserved capacity.
