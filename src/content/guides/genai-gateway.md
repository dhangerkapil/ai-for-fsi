---
title: Put a GenAI gateway in front of Foundry
summary: Give every application one front door to your models, with Entra ID authentication, token limits per caller, failover across deployments and one usage record per request.
audience: [Platform engineers, Architects, Security teams]
pillars: [capacity-throughput, cost-billing, identity-access]
whenYouNeedIt: More than one application calls your models, you run more than one model or region, or finance needs chargeback.
checks:
  - A caller without a valid Entra ID token is denied.
  - On each API Management gateway, rate rejections return HTTP 429 and quota rejections return HTTP 403. The same counter key has been tested through both regions in a two-region design.
  - A forced backend failure fails over to the next deployment or region without client changes.
  - Each Search workload passes its own test. For private-only access, verify each indexer and the separate query path before sign-off.
  - A usage record from the gateway can be joined to price and to a cost center.
traps:
  - Putting business logic in gateway policies, so the gateway becomes an application nobody owns.
  - Logging prompt and response text by default.
  - A single regional gateway in front of a multi-region model estate.
  - Calling Foundry from the gateway with API keys instead of a managed identity.
learn: [E1, E2, E3, E4, E5]
stepRefs: [[E1, E4], [E1], [E2], [E3], [E1], [E1], [E5], [E1, E2]]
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
3. In API Management, set a counter key per client or product in `llm-token-limit`. Set a rate per minute, a quota per period, or both. Handle HTTP 429 for rate and HTTP 403 for quota. The same key shares a counter across policy scopes on one gateway. Each regional or workspace gateway counts separately, even in one instance. Divide the allowance among all reachable gateways, including failover routes. Requests in flight can still overshoot.
4. Load-balance and fail over across deployments and regions. A common pattern is provisioned capacity first, then standard capacity for bursts. Keep the backend list in configuration, not in policy code.
5. Emit one usage record per request with caller, application, cost center, model, deployment, input and output tokens, latency and a correlation ID. Leave prompt text out by default.
6. Add semantic caching only for answers that are safe to reuse across callers. Never cache answers that depend on the caller's data access.
7. Separate Foundry IQ (Azure AI Search) model calls from application traffic. For supported workloads use a plain API on API Management Premium v2, the only supported tier. Self-hosted and workspace gateways and AI gateway features such as token limits, semantic caching and load balancing are unsupported here. Check the workload restrictions first. Knowledge-source ingestion and knowledge base retrieval models require API version `2026-11-01-preview`.

   - **Indexing.** For private access, create a shared private link from Search to `Microsoft.ApiManagement/service` with group ID `Gateway`. Set `executionEnvironment` to `private` on your indexer. For knowledge-source ingestion, verify that the generated indexer runs privately and supports the link. Use the gateway hostname and secure the model backend connection separately. Run each indexer and verify its model call.
   - **Queries.** Search has no private route to API Management for query-time vectorization or knowledge base retrieval. Neither a gateway private endpoint nor virtual network integration changes that. For private-only access, exclude these calls from API Management. Require a supported alternative and test each query workload before sign-off. A successful indexer proves neither path.
   - **Cutover.** Disable public access on the gateway only after verifying the private routes and confirming no workload still needs public access. Repeat each test and keep a trace for each operation.
8. Check private networking and regional redundancy for the gateway itself. Some tiers require separate instances for a multi-region design. Switching backend deployments behind one gateway does not test a second gateway. In a sandbox, [test the same counter key through both regions](../../finops/control/#step-1-route-every-call-through-the-gateway) and check the gateway and policy decision for each request. For one shared pool, verify that an upstream budget check blocks the second route when the first exhausts the pool.
