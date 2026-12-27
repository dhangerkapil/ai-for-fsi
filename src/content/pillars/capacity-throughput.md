---
title: "Capacity, quota and throughput"
short: "Capacity & throughput"
order: 4
icon: gauge
summary: "Production estates mix provisioned throughput, standard spillover, priority processing, Batch and more than one region. Design the routing for that mix from day one."
whyItHappens: "Quota is set per subscription, region and model, and a reservation is a billing discount rather than reserved capacity. Offline work that shares a deployment with interactive traffic competes with it, and retries without limits turn a short throttle into a storm of 429s."
whatWorks:
  - step: "Size the base, then plan for bursts"
    detail: "Use provisioned throughput for steady load. For bursts, configure spillover to an active Standard (pay-as-you-go) deployment of the same model and version in the same Foundry resource. Check the response status as well as the spillover headers. The headers appear even if the target fails."
    learn: [G2, G3]
  - step: "Deploy first, then reserve"
    detail: "Create the provisioned deployment and confirm it runs in the region you need before you buy the reservation to match it."
    learn: [G2]
  - step: "Separate offline from interactive"
    detail: "Give Batch and offline work its own deployment and quota. Batch uses a 24-hour completion window and its own enqueued-token quota, and each input file can hold up to 100,000 requests and up to 200 MB, or 1 GB when you bring your own storage. Our advice: split a very large job into several files so each one fits these limits and the enqueued-token quota you have free. Check the model version and region before using Flex on a Global Standard deployment. Allow for delays and temporary unavailability."
    learn: [G4, G6]
  - step: "Retry with discipline"
    detail: "Honor retry-after-ms when present, otherwise use exponential backoff with jitter, and cap retries. Route latency-critical paths to priority processing on a supported model in a Global Standard or US Data Zone Standard deployment; Regional Standard and EU Data Zone Standard deployments aren't eligible."
    learn: [G1, G5]
  - step: "Put the routing policy in the gateway"
    detail: "Route across deployment types and regions in one place and emit token metrics with a dimension for each backend deployment so you can see where capacity is short."
    learn: [E3, E1]
checklist:
  - "Quota is planned per subscription, region and model for each environment."
  - "Each spillover target is an active Standard deployment in the same resource and matches the provisioned model and version."
  - "Batch and offline jobs use their own deployment and quota."
  - "Clients honor retry-after and cap retries with backoff and jitter."
  - "Routing across deployment types and regions is in the gateway, with token metrics per backend deployment."
learn: [G1, G2, G3, G4, G5, E3]
guides: [throughput-and-429s, genai-gateway]
selfCheck:
  - id: quota-plan
    question: "Is quota planned per subscription, region and model?"
    fix: "Build a quota plan per environment and request increases with business context early."
  - id: spillover
    question: "Do provisioned deployments spill over to standard capacity on 429s?"
    fix: "For spillover, select an active Standard (pay-as-you-go) deployment of the same model and version as the provisioned deployment in the same Foundry resource."
  - id: offline-separate
    question: "Is offline and Batch work isolated from interactive traffic?"
    fix: "Give offline work its own deployment and quota and split jobs to fit enqueued-token limits."
  - id: retries
    question: "Do all clients honor retry-after and cap their retries?"
    fix: "Add backoff with jitter, honor retry-after-ms and set a retry cap in every client."
  - id: reservation-order
    question: "Did you confirm deployed capacity before buying a reservation?"
    fix: "Deploy and verify the provisioned capacity in-region first, then buy the matching reservation."
---
