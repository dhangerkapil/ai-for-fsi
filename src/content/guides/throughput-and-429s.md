---
title: Plan throughput and stop fighting 429s
summary: Classify traffic, choose a serving mix of provisioned, standard, priority, Batch and Flex, and make retries, spillover and gateway routing provable before production.
audience: [Platform engineers, Architects]
pillars: [capacity-throughput]
whenYouNeedIt: Users see throttling or latency spikes at peak, or offline jobs slow down the interactive app.
checks:
  - A load test at 1.5 to 2 times expected peak.
  - A forced-429 test that proves spillover, gateway failover and client retries each work.
  - Dashboards that show which deployment and service tier served each request.
traps:
  - Retry storms without a cap on attempts, or retries that ignore retry-after-ms.
  - One deployment shared between batch jobs and chat.
  - Sizing from average traffic instead of peak, or from the wrong deployment type's quota.
  - Expecting spillover to move traffic to another resource or region. It doesn't; that is the gateway's job.
learn: [G1, G2, G3, G4, G5, G6, E3, F5]
repos: [batch-web-iq-search-optimization]
reviewed: "2026-12-18"
---
## Steps

1. Classify traffic: interactive and latency-critical, interactive with tolerance, and offline (evaluation, enrichment, backfills).
2. Size each class in tokens per minute at peak, not average. Quota is allocated per subscription, region, model and deployment type, so size against the deployment type you will actually use.
3. Choose a serving mix: provisioned throughput for the steady base, a standard deployment as spillover for bursts, priority processing where latency matters, Batch for offline work, and Flex (preview) for latency-tolerant requests.
4. Spillover is a setting on a provisioned deployment, and its target must be a standard deployment in the same Foundry resource. Read the response headers to see when spillover handled a request.
5. Priority processing works only on Global Standard or US Data Zone Standard deployments of a supported model. EU Data Zone Standard and Regional Standard deployments are currently ineligible, so an EU-residency design can't plan on it. It uses the same quota as standard processing, and the service can route some priority requests to standard processing during rapid ramps or peaks. Check the priority processing page for current model and region availability.
6. Keep offline work on its own deployment so it can't starve interactive traffic.
7. Route between resources and regions in the gateway. That is a separate decision from spillover, with its own health checks and data residency review.
8. In clients, on a 429 honor `retry-after-ms` when the response has it. Otherwise retry 408, 429 and 5xx with bounded exponential backoff and jitter, and cap attempts.
9. Record tokens, 429 rate, latency and the service tier that processed each request, per deployment.
10. Deploy provisioned capacity before you buy a reservation: a reservation is a billing discount, not reserved capacity.
