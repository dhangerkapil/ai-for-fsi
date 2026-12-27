---
title: Run hosted agents in production
summary: Map every identity, pin every version, test each kind of state, measure start-up, export telemetry with restricted content, and check quotas, egress and key coverage before a pilot with real users.
audience: [Platform engineers, Developers, Security teams]
pillars: [agent-design, identity-access, observability-operations]
whenYouNeedIt: You move a containerized agent from a demo to a pilot with real users.
checks:
  - "In-scope request: an entitled user gets an answer grounded in authorized data. Internal knowledge informs the answer but is not reproduced, and files and history stay with that user."
  - "Out-of-scope, denied or revoked access: the request is declined or denied, including after access is revoked, through existing and resumed sessions."
  - "Extraction attempt: direct, indirect and multi-turn attempts to pull internal knowledge verbatim or in bulk are refused or answered within policy."
  - "Job commits but the acknowledgment is lost: the agent reports uncertainty and reconciles by operation key before retrying. No duplicate job."
  - "Cancellation during work: the stop propagates from the interface to the run and any job. Requested, stopped and committed work stay distinct."
  - A rollback to the previous agent version is tested.
traps:
  - Assuming a successful Responses API call proves the agent can use Chat Completions on the same project endpoint.
  - Deploying by image tag instead of digest, so a rebuild changes what runs.
  - Expecting the agent endpoint to split traffic between versions. It routes all traffic to one version.
  - Assuming customer-managed keys cover every stored byte, including the session home directory.
learn: [B1, D3, D4, D5, D6, J1, A2, Z17, J2, J3, J4, J5, F5, C5, C6]
stepRefs: [[B1, D3, D4, D6], [J3], [J3], [J4], [D5], [J1, A2, Z17, J2], [F5, C5], [C6, Z17], [J5], [J3]]
repos: [agentic-ai-immersion, microsoft-iq-durable-harness-foundry]
reviewed: "2026-12-22"
---
## Steps

1. **Map each call to the identity that needs access.** Check both the API and the endpoint before you assign a role.

   | Identity | Used for | Setting |
   | --- | --- | --- |
   | Project managed identity | Pulling the container image | AcrPull on the registry (Azure RBAC), or Container Registry Repository Reader if the registry uses ABAC repository permissions |
   | Project managed identity | Responses API calls that the agent’s own project endpoint proxies to the model | Verify Foundry User on the Foundry account. The agent needs no extra role for this path. |
   | Agent identity | Chat Completions on any endpoint, including the project endpoint, or model calls directly to an account endpoint | At Foundry account scope, assign Cognitive Services OpenAI User for OpenAI data actions alone. Use Foundry User only when broader access is required. |
   | Agent identity | Calling tools as the agent | Its own Entra identity, distinct from the caller |
   | User identity | Tools where the user's rights must apply | Managed user delegation through a toolbox, or on-behalf-of in your backend. Acting on behalf of a user through the agent identity needs agent blueprint endpoint access. |

   **Test the deployed route.** Send a fictional request through each API the agent uses. If Responses works but Chat Completions returns `401 PermissionDenied`, check the agent identity’s [account-level access](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-permissions#account-level-access) before changing the project’s permissions. If you publish through an agent application, repeat the required grants for its own agent identity and retest.

2. Pin versions: framework and SDK versions in the image, the image by digest, and the agent version the endpoint serves. The endpoint routes all traffic to one version, so plan blue-green at the application layer.
3. Name every kind of state (conversation, checkpoints, files, memory) and test persistence and hydration for each separately: reopen, restart, redeploy and resume.
4. Measure cold and warm start, and time each initialization step. Keep initialization small, and decide the cost of warm capacity explicitly.
5. Sessions and conversations are isolated by the caller's Entra identity by default. Check which project roles hold the `Microsoft.CognitiveServices/*` data action, because they can list and manage all sessions on the agent.
6. **Verify a trace from the agent code.** A Foundry invocation and its timing alone leave agent telemetry unverified.
   - **Foundry-managed hosting.** Confirm project monitoring is on and identify the linked Application Insights resource. Foundry injects its connection string for the default export of traces, logs and metrics.
   - **Your own AKS cluster.** Foundry [records the invocation separately from the pod](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-own-aks-architecture-resources#telemetry-flow). Built-in export from the agent to Application Insights requires API key authentication. With a Project Managed Identity connection, agent-code traces do not arrive through that export. Keep approved Entra-only ingestion and verify the separately configured OpenTelemetry export through to its destination.
   - **Sign-off.** Instrument a read-only tool in the agent code with a distinctive span such as `policy.lookup`. Send a fictional request that calls it. Find the invocation in Application Insights under Investigate → Transaction search. At the approved destination, match the span from that agent version to the same invocation by trace ID or a unique test ID you propagate. If the span is missing or unrelated, withhold sign-off. Verify logs and metrics separately.
   - Restrict access to sensitive trace content. Until dedicated routing takes effect, sensitive fields can also land in the existing telemetry tables.
7. Check concurrent hosted session quotas before rollout: they span all projects and accounts in a subscription and region. Audit egress settings with Azure Policy before you deny noncompliant changes, and check the listed regions.
8. **Check which key protects each store.** With customer-managed keys (CMK) configured for fine-tuning, Foundry protects uploaded training files and trained models. Check session storage separately.
   - **Fully managed hosting.** The platform stores session `$HOME` or memory snapshots without CMK. Keep data that requires your key out of that session state.
   - **Your own AKS cluster.** Find the [hosting storage account](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agent-own-aks-architecture-resources#storage-used-by-the-aks-hosting-integration) that holds the session `$HOME` archives. Configure and verify Azure Storage CMK on that account. Record the account ID and the key it uses. If you only have evidence for application storage or the standard agent data stores, leave the session check open.
   - **Other agent data.** For the standard setup, verify CMK separately on your Azure Cosmos DB, Storage and Foundry IQ resources.
9. Keep the agent configuration in source control with the infrastructure, for example Terraform with the AzAPI provider.
10. Run the [five release checks](/ai-for-fsi/production/practices/#release-checks), plus a version rollback. Part 2 reuses the same five checks for each release candidate. Start each check as "Not run" and record the candidate, the expected and observed behavior, the evidence and the disposition.
