---
title: Put a GenAI gateway in front of Foundry
summary: Give every application one front door to your models, with Entra ID authentication, token limits per caller, failover across deployments and one usage record per request.
audience: [Platform engineers, Architects, Security teams]
pillars: [capacity-throughput, cost-billing, identity-access]
whenYouNeedIt: More than one application calls your models, you run more than one model or region, or finance needs chargeback.
checks:
  - A caller without a valid Entra ID token is denied.
  - A caller over its token rate limit gets HTTP 429, and a caller that has used up its quota period gets HTTP 403.
  - A forced backend failure fails over to the next deployment or region without client changes.
  - A usage record from the gateway can be joined to price and to a cost center.
traps:
  - Putting business logic in gateway policies, so the gateway becomes an application nobody owns.
  - Logging prompt and response text by default.
  - A single regional gateway in front of a multi-region model estate.
  - Calling Foundry from the gateway with API keys instead of a managed identity.
learn: [E1, E2, E3, E4, E5]
repos: [foundry-usage-metering]
reviewed: "2026-12-19"
---
## Steps

1. Decide which gateway you will run. Treat it as a pattern: one front door, many models.

   | Option | Choose it when |
   | --- | --- |
   | Azure API Management with its AI gateway capabilities | You want policies for token limits, load balancing and logging across models, agents and tool backends. |
   | Azure AI Gateway configured in your Foundry resources | You want to expose models to Foundry projects through the Foundry-integrated hub-and-spoke configuration. It is a separate resource type and management experience from API Management. |
   | Your existing enterprise gateway | Your firm already runs one with approved identity, network and logging, and it can enforce the same controls. |

2. Authenticate callers with Microsoft Entra ID. Have the gateway call Foundry with a managed identity, not keys.
3. Add token limits per client or product. Set a tokens-per-minute rate, a quota over a period, or both. The policy returns HTTP 429 when the rate is exceeded and HTTP 403 when the quota is used up, so clients must handle both differently.
4. Load-balance and fail over across deployments and regions. A common pattern is provisioned capacity first, then standard capacity for bursts. Keep the backend list in configuration, not in policy code.
5. Emit one usage record per request with caller, application, cost center, model, deployment, input and output tokens, latency and a correlation ID. Leave prompt text out by default.
6. Add semantic caching only for answers that are safe to reuse across callers. Never cache answers that depend on the caller's data access.
7. If you route Foundry IQ (Azure AI Search) model calls through API Management, note that knowledge-source ingestion and knowledge base retrieval through API Management are preview, need the Premium v2 tier and the 2026-11-01-preview API, and exclude some AI gateway features.
8. Check the gateway itself: private networking, and regional redundancy. Some gateway tiers are deployed in one region, so plan more than one instance for a multi-region design.
