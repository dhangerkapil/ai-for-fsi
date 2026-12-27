import type { Flow } from '../../lib/flow';

// Diagram 3: one request through the security layers.
export const securityRequest: Flow = {
  id: 'security-request',
  title: 'One request through the security layers',
  caption: 'One request from sign-in to trace. Each layer is a separate control, and none replaces another.',
  synthesis: true,
  nodes: [
    { id: 'user', label: 'Customer or employee', at: [0, 0] },
    { id: 'app', label: 'Your app', at: [0, 1] },
    { id: 'identity', label: 'Identity: Entra ID', group: 'edge', at: [0, 2] },
    { id: 'network', label: 'Private endpoint', group: 'edge', at: [1, 2] },
    { id: 'input', label: 'Input guardrails', group: 'foundry', at: [1, 3] },
    { id: 'model', label: 'Model or agent', group: 'foundry', at: [1, 4] },
    { id: 'tool', label: 'Tool permission', group: 'foundry', at: [2, 4] },
    { id: 'output', label: 'Output guardrails', group: 'foundry', at: [1, 5] },
    { id: 'data', label: 'Data at rest', at: [0, 5] },
    { id: 'trace', label: 'Trace', at: [2, 5] },
  ],
  groups: [
    { id: 'edge', label: 'Who and where from' },
    { id: 'foundry', label: 'Inside Foundry' },
  ],
  paths: [['user', 'app', 'identity', 'network', 'input', 'model', 'output'], ['model', 'tool'], ['output', 'data'], ['output', 'trace']],
  steps: [
    { node: 'identity', check: 'Identity: Entra ID, no keys', text: 'The user signs in with Microsoft Entra ID and Conditional Access applies. With keys disabled, every call can be traced to an identity.', refs: ['D1', 'T6', 'T8'] },
    { node: 'network', check: 'Private endpoint', text: 'The app reaches Foundry over a private endpoint. With public network access disabled, other paths are refused.', refs: ['U1', 'U5'] },
    { node: 'input', check: 'Input checks', text: 'A guardrail checks the user input, for example Prompt Shields for prompt attacks.', refs: ['K3', 'V2'] },
    { node: 'model', check: 'Model or agent', text: 'The model or agent processes the request.', refs: ['B1', 'F1'] },
    { node: 'tool', check: 'Tool permission checks', text: 'Each tool call is authorized separately: management rights don\u2019t grant runtime access, and the tool authorizes under its own policies. Tool call and tool response checks apply to agents.', refs: ['T1', 'T9', 'K2'] },
    { node: 'output', check: 'Output checks', text: 'Check the configured output controls, including the filter for personal data, before displaying a response.', refs: ['K3', 'V3'] },
    { node: 'data', check: 'Data at rest', text: 'In the standard setup, Cosmos DB holds conversation history, Storage holds uploads and Foundry IQ holds vector stores. Foundry encrypts persisted data. Check customer-managed key support separately for each resource and region.', refs: ['C2', 'C6'] },
    { node: 'trace', check: 'Trace', text: 'The trace records each span. Sensitive content in traces needs its own access control.', refs: ['Z2', 'J2'] },
  ],
  mistakes: [
    'Treating the private endpoint as the security model. Identity, gateway policy, tool authorization and data permissions are separate controls.',
    'Testing only a permitted tool call. Repeat with an account that lacks the target permission and confirm the call fails before any change.',
    'Assuming guardrails cover any tool: tool call and response controls have no effect on tools they don\u2019t support.',
  ],
};

// Diagram 4: who calls whom, with three downstream branches after the shared
// sign-in and endpoint steps. The app-only branch never continues with the user's identity.
export const identityFlow: Flow = {
  id: 'identity-calls',
  title: 'Identity: who calls whom',
  caption: 'Two shared steps, then three different downstream paths. Identify the principal at each hop before you design the audit.',
  synthesis: true,
  nodes: [
    { id: 'user', label: 'User', at: [0, 0] },
    { id: 'app', label: 'Your app', at: [0, 1] },
    { id: 'gateway', label: 'Gateway', at: [1, 1] },
    { id: 'endpoint', label: 'Agent endpoint', group: 'foundry', at: [1, 2] },
    { id: 'connection', label: 'A: Tool connection', group: 'foundry', at: [0, 3] },
    { id: 'agent', label: 'B: Agent identity', group: 'foundry', at: [1, 3] },
    { id: 'hosted', label: 'C: Hosted-agent code', group: 'foundry', at: [2, 3] },
    { id: 'tool', label: 'Tool or API', at: [1, 4] },
    { id: 'audit', label: 'Your audit design', at: [0, 5] },
    { id: 'test', label: 'Two-user test', at: [2, 5] },
  ],
  groups: [{ id: 'foundry', label: 'Microsoft Foundry' }],
  paths: [
    ['user', 'app', 'gateway', 'endpoint'],
    ['endpoint', 'connection', 'tool'],
    ['endpoint', 'agent', 'tool'],
    ['endpoint', 'hosted', 'tool'],
    ['tool', 'audit'],
    ['tool', 'test'],
  ],
  steps: [
    { node: 'user', check: 'User sign-in', text: 'The user signs in to your application with Microsoft Entra ID. Choose how to authorize the agent and each downstream call separately.', refs: ['D1', 'T11', 'T9'] },
    { node: 'endpoint', check: 'Endpoint scheme: AzureRbac or AgentBlueprint', text: 'The app, or a gateway in front of Foundry, calls the agent endpoint. The token\u2019s audience picks the scheme: AzureRbac needs a Foundry role with the agent invoke permission (least privilege is Foundry Agent Consumer); AgentBlueprint needs a token for the agent\u2019s own blueprint and no Foundry role. Calling the agent and the agent\u2019s downstream access are separate authorizations.', refs: ['T11', 'T1'] },
    { node: 'connection', check: 'Branch A · Managed delegation', text: 'For Entra on-behalf-of access, Agent Service exchanges the user token. With UserEntraToken, its audience selects Foundry or the agent identity as actor. AgentOnBehalfOfUser requires AgentBlueprint and uses the agent identity. With OAuth2, show the separate sign-in request, resume after sign-in and verify the authorizing account and OAuth client.', refs: ['T12', 'T9', 'T11'] },
    { node: 'agent', check: 'Branch B: app-only, no user context', text: 'If the app, gateway or agent calls with its own identity, the user context is gone: the tool authorizes that identity only. Scope it to the minimum and enforce per-user rules in your app before the call.', refs: ['T9', 'T1'] },
    { node: 'hosted', check: 'Branch C · Application-managed delegation', text: 'When hosted code needs direct API access and managed delegation cannot meet the need, your backend handles consent, acquires and protects the delegated token and forwards it to the agent code. The backend authenticates to Foundry separately.', refs: ['D6'] },
    { node: 'tool', check: 'Downstream authorization', text: 'The tool or API authorizes the request under its own policy, against the principal it received on that branch.', refs: ['T9'] },
    { node: 'audit', check: 'Your audit design', text: 'Enable gateway logs and inspect the Foundry trace. Have your application propagate a request ID where supported. Verify you can match the app, gateway, trace and tool records and identify the principal the tool saw.', refs: ['E1', 'Z2'] },
    { node: 'test', check: 'Two-user test passed', text: 'On every branch you use, user A must not reach user B\u2019s records through the tool. On branch B the test proves your app\u2019s own per-user checks.', refs: ['T9', 'M3'] },
  ],
  mistakes: [
    'Expecting Foundry logs to show the person who asked, when the gateway\u2019s identity made the call.',
    'Treating app-only access as if it carried the user\u2019s rights downstream, then skipping the two-user test.',
    'Mixing up the endpoint scheme and the connection type, for example choosing AgentOnBehalfOfUser while the endpoint accepts only AzureRbac.',
    'Assuming a custom header or user token passes through a tool hub to an MCP server without testing that exact path.',
    'Reusing the same privileged test account for every role. Compare results with two users whose access differs on one document.',
  ],
};

export const networkingFlow: Flow = {
  id: 'networking-private-path',
  title: 'Networking: the private path',
  caption: 'This example uses your own subnet, hub firewall and data stores. A private endpoint does not close the public path. Disable public access on each resource, then test both paths with the same authorized identity.',
  synthesis: true,
  nodes: [
    { id: 'internet', label: 'Internet', at: [0, 0] },
    { id: 'dns', label: 'Hub: private DNS', at: [1, 0] },
    { id: 'onprem', label: 'On-premises', at: [2, 0] },
    { id: 'firewall', label: 'Hub: firewall', at: [0, 1] },
    { id: 'spoke', label: 'Spoke: app and gateway', at: [1, 1] },
    { id: 'agentsubnet', label: 'Agent subnet (delegated)', at: [0, 2] },
    { id: 'pe', label: 'Private endpoint subnet', at: [1, 2] },
    { id: 'outside', label: 'Outside client: refused', at: [2, 2] },
    { id: 'deps', label: 'Agent dependencies', at: [0, 3] },
    { id: 'foundry', label: 'Foundry: public access off', group: 'foundry', at: [1, 3] },
  ],
  groups: [{ id: 'foundry', label: 'Foundry service' }],
  paths: [
    ['onprem', 'spoke', 'dns'],
    ['spoke', 'pe', 'foundry'],
    ['foundry', 'agentsubnet', 'deps'],
    ['agentsubnet', 'firewall', 'internet'],
    ['outside', 'foundry'],
  ],
  steps: [
    { node: 'spoke', check: 'Hub and spoke', text: 'The workload spoke peers with the regional hub. The platform team\u2019s connectivity subscription provides DNS and cross-premises connectivity.', refs: ['P3'] },
    { node: 'dns', check: 'Private DNS', text: 'Private DNS zones resolve the Foundry, Azure OpenAI, Foundry IQ (Azure AI Search) and API Management names to private IP addresses. Each service suffix has its own zone.', refs: ['U5'] },
    { node: 'pe', check: 'Private endpoint', text: 'Clients and the gateway reach Foundry through a private endpoint, in a subnet separate from the agent subnet.', refs: ['U1', 'U4'] },
    { node: 'foundry', check: 'Public network access: Disabled', text: 'Close the public path: set public network access to Disabled on the Foundry resource. It is a separate setting from the private endpoint, and it controls only inbound access to the Foundry endpoint.', refs: ['U1'] },
    { node: 'agentsubnet', check: 'Your subnet, set at creation', text: 'Delegate at least a /27 to Microsoft.App/environments at account creation. Microsoft recommends /24 or larger for production. Size it before creation because you cannot resize it later. In a managed network, Microsoft handles selection and delegation.', refs: ['C1', 'U4', 'U3', 'U2'] },
    { node: 'deps', check: 'Each dependency: private, public access off', text: 'In the standard setup, agent traffic reaches your Storage, Foundry IQ and Cosmos DB through private endpoints. Turn public access off on each one separately, because the Foundry setting covers only Foundry.', refs: ['C2', 'U3', 'U1'] },
    { node: 'firewall', check: 'Your evidence for each region', text: 'For your own subnet, match allowed and denied test results to routes and firewall logs. The managed network lacks outbound traffic logging. In that case, save the isolation mode and outbound rules with both test results.', refs: ['P3', 'Z12', 'U2'] },
    { node: 'outside', check: 'Same identity: private works, outside refused', text: 'Prove isolation with one identity that holds the right role: its request succeeds over the private path, where the name resolves to the private IP, and the same request from outside the network is refused. The success is what shows the refusal came from the network, not from a missing role.', refs: ['U1', 'U3'] },
  ],
  mistakes: [
    'Missing the private DNS zone for one service, so the private endpoint exists but its name still resolves to the public address.',
    'Sizing the agent subnet too small, using address ranges it can\u2019t use, or planning to resize it later.',
    'Locking down Storage or Cosmos DB before the capability deployment identity has its roles.',
    'Testing only from a laptop on the corporate network, never from the hosted agent\u2019s own path.',
    'Testing only warm sessions: when every DNS lookup and dependency call crosses the hub, a new session after idle time can time out while warm ones work.',
    'Treating a role assignment as enough for your own Storage account while its firewall still blocks the call.',
    'Creating private endpoints but leaving public network access on, or testing isolation with an identity that has no role, so an authorization failure looks like proof of isolation.',
  ],
};

// Diagram 6: where prompts are processed and where data is stored.
export const dataFlow: Flow = {
  id: 'data-processing-storage',
  title: 'Data: where it is processed and where it is stored',
  caption: 'Processing location follows the deployment type; storage follows your geography and your own resources. Partner models are a separate decision.',
  synthesis: true,
  nodes: [
    { id: 'rest', label: 'At rest: your geography', group: 'azure', at: [1, 0] },
    { id: 'standard', label: 'Standard: geography', group: 'azure', at: [0, 1] },
    { id: 'zone', label: 'Data Zone: in the zone', group: 'azure', at: [1, 1] },
    { id: 'global', label: 'Global: any geography', group: 'azure', at: [2, 1] },
    { id: 'training', label: 'No base-model training', group: 'azure', at: [1, 2] },
    { id: 'partner', label: 'Partner model hosting', at: [2, 3] },
    { id: 'stores', label: 'Agent data: your stores', at: [0, 3] },
    { id: 'keys', label: 'Your key, per resource', at: [1, 3] },
  ],
  groups: [{ id: 'azure', label: 'Models sold by Azure' }],
  paths: [['rest', 'standard'], ['rest', 'zone'], ['rest', 'global'], ['zone', 'training'], ['training', 'partner'], ['training', 'stores', 'keys']],
  steps: [
    { node: 'rest', check: 'At rest: your geography', text: 'For models sold by Azure, data stored at rest, such as uploaded files, stays in your designated geography for every deployment type.', refs: ['F1', 'F3'] },
    { node: 'standard', check: 'Standard: within the geography', text: 'Standard and regional provisioned deployments process prompts and responses in your geography, and may move them between regions inside it.', refs: ['F1', 'F3'] },
    { node: 'zone', check: 'Data Zone: within the zone', text: 'Data Zone deployments keep processing inside the chosen data zone, such as the US or the EU.', refs: ['F1', 'F3'] },
    { node: 'global', check: 'Global: where the model runs', text: 'Global deployments may process prompts and responses in any geography where the model is deployed. Data at rest still stays in your geography.', refs: ['F1', 'F3'] },
    { node: 'training', check: 'No base-model training', text: 'For models sold by Azure, prompts and completions are not used to train or improve the base models.', refs: ['F3'] },
    { node: 'partner', check: 'Partner model: hosting and processor approved first', text: 'For both Claude hosting options, the provider is the seller, operator and independent data processor for prompts and outputs under its own terms. Choose the location at deployment. Hosted on Azure keeps them on Azure. Provider-hosted processing can occur outside Azure and your selected geography.', refs: ['F6', 'N4'] },
    { node: 'stores', check: 'Agent data, store by store', text: 'In the standard agent setup, conversation history and agent metadata live in your Cosmos DB, uploaded files in your Storage account and vector stores in your Foundry IQ (Azure AI Search) resource. The basic setup uses Microsoft-managed resources.', refs: ['C2'] },
    { node: 'keys', check: 'Your key, per resource', text: 'Customer-managed keys on Foundry are configured in Key Vault or Managed HSM, and each dependency (Cosmos DB, Storage, Foundry IQ) has its own key setting. Check coverage feature by feature.', refs: ['C6', 'X3'] },
  ],
  mistakes: [
    'Reading "the resource is in our region" as "processing happens in our region". The deployment type decides processing location.',
    'Assuming one customer-managed key on the Foundry resource also covers agent dependencies and hosted compute.',
    'Applying the models-sold-by-Azure terms to a partner model, or choosing the Claude hosting option after data was already sent.',
  ],
};

// Diagram 7: the four guardrail intervention points.
export const guardrailsFlow: Flow = {
  id: 'guardrails-intervention-points',
  title: 'Guardrails: the four intervention points',
  caption: 'Guardrails check content at four points in an agent run. They don\u2019t rate-limit, time out or approve actions: those are other controls.',
  synthesis: true,
  nodes: [
    { id: 'user', label: 'User', at: [0, 0] },
    { id: 'input', label: 'Guardrail: user input', at: [1, 0] },
    { id: 'agent', label: 'Agent', at: [1, 1] },
    { id: 'call', label: 'Guardrail: tool call', at: [2, 1] },
    { id: 'tool', label: 'Tool', at: [2, 2] },
    { id: 'response', label: 'Guardrail: tool response', at: [1, 2] },
    { id: 'output', label: 'Guardrail: output', at: [0, 2] },
    { id: 'app', label: 'App: handle a block', at: [0, 3] },
    { id: 'latency', label: 'Latency budget', at: [1, 3] },
  ],
  paths: [['user', 'input', 'agent', 'call', 'tool', 'response', 'agent'], ['agent', 'output', 'app'], ['output', 'latency']],
  steps: [
    { node: 'input', check: 'User input', text: 'Check user input for harm categories and prompt attacks (Prompt Shields). If you use an Azure OpenAI model prompt blocklist, verify a blocked test term on that model.', refs: ['K3', 'V1', 'V2', 'V16'] },
    { node: 'call', check: 'Tool call', text: 'For a supported tool, configure Hate at High with Annotate and block on Tool call. Verify a permitted call runs and a prohibited proposal is blocked before execution. Validate allowed argument values in your code.', refs: ['K3', 'K2'] },
    { node: 'response', check: 'Tool response', text: 'For a supported tool, configure the indirect attack check at Tool response. Verify it blocks a hidden instruction in a returned document before the agent uses it.', refs: ['K3', 'V2'] },
    { node: 'output', check: 'Output', text: 'Check which controls apply to the final answer, including harmful content, protected material and personal data.', refs: ['K3', 'V3', 'V4'] },
    { node: 'app', check: 'Agent action', text: 'For agents, the supported action is Annotate and block. Only models also support Annotate alone. Your application decides what message to show and when to refer a case for human review, including a task adherence alert.', refs: ['V6', 'K2'] },
    { node: 'latency', check: 'Latency budget', text: 'Each intervention point adds latency, roughly 50 to 100 ms by the documented estimate, depending on content length and how many controls run. In an agent, checks repeat for every tool call and turn.', refs: ['K3'] },
  ],
  mistakes: [
    'Turning on every control at every point, then finding a long agent run tens of seconds slower because checks repeat per tool call and turn.',
    'Blocking a request without recording which control fired at which point, so nobody can tune it.',
    'Letting the PII filter block identifiers the business process needs, instead of tuning the categories.',
    'Expecting tool call and tool response checks to cover a custom MCP server that is not on the supported list.',
  ],
};

// Diagram 8: an agent action with human approval of the exact arguments.
export const toolsFlow: Flow = {
  id: 'tools-human-approval',
  title: 'Tools and actions: a person approves the exact action',
  caption: 'The model proposes, a person approves the exact arguments, and your code decides. Nodes are marked by who provides them: the framework, a guardrail, or your application (App).',
  synthesis: true,
  nodes: [
    { id: 'user', label: 'Customer or employee', at: [0, 0] },
    { id: 'agent', label: 'Agent proposes a call', at: [1, 0] },
    { id: 'check', label: 'Guardrail: tool call check', at: [2, 0] },
    { id: 'request', label: 'Framework: approval', at: [2, 1] },
    { id: 'approver', label: 'Approver: exact action', at: [1, 1] },
    { id: 'gate', label: 'App: coded policy gate', at: [0, 2] },
    { id: 'system', label: 'System of record, scoped', at: [1, 2] },
    { id: 'ledger', label: 'App: ledger and audit', at: [2, 2] },
  ],
  paths: [['user', 'agent', 'check', 'request', 'approver', 'gate', 'system', 'ledger']],
  steps: [
    { node: 'agent', check: 'Proposed call and arguments', text: 'The agent proposes a call to a tool that requires approval, with its exact arguments: payee, amount, account.', refs: ['W72'] },
    { node: 'check', check: 'Automated tool-call check', text: 'For supported tools, the guardrail screens the proposed call for risky content. It doesn\u2019t approve the action.', refs: ['K3'] },
    { node: 'request', check: 'Exact arguments shown', text: 'Instead of running the tool, the run returns an approval request with the function name and arguments. Your app shows those exact arguments to a person.', refs: ['W72'] },
    { node: 'approver', check: 'Approval matched in session', text: 'The person approves or denies. By default, an approval response authorizes only a matching pending call in the same agent session.', refs: ['W72'] },
    { node: 'gate', check: 'Your application gate', text: 'Before invoking the tool, have your application compare the proposed arguments with those approved and recheck policy and limits. Stop on a mismatch and request a new decision.', refs: ['W72', 'P1'] },
    { node: 'system', check: 'Scoped execution', text: 'The tool calls the system of record with the narrowest rights, as the user where the tool supports delegation.', refs: ['T9', 'T1'] },
    { node: 'ledger', check: 'Audit record', text: 'Your app writes a durable record linking the request, the approval, the executed parameters and the trace ID. Traces give spans, not an approval ledger.', refs: ['Z2'] },
  ],
  mistakes: [
    'Approving a summary of the action instead of the exact arguments that run.',
    'Treating the system prompt as the boundary. The reliable boundary is code that checks limits before execution.',
    'Citing the guardrail\u2019s tool call check as the approval. It screens content; it doesn\u2019t record a person\u2019s decision.',
    'Letting an earlier approval carry over to a new call, through standing approvals or a reused session.',
  ],
};

// Diagram 9: an indirect prompt injection and where each control interrupts it.
export const threatsFlow: Flow = {
  id: 'threats-indirect-injection',
  title: 'Threats: where an indirect prompt injection is stopped',
  caption: 'The attack arrives in content the agent reads, not from the user. Each control interrupts a different step, and none is enough alone.',
  synthesis: true,
  nodes: [
    { id: 'doc', label: 'Planted document', at: [0, 0] },
    { id: 'retrieval', label: 'Retrieval or web tool', at: [1, 0] },
    { id: 'response', label: 'Tool response check', at: [2, 0] },
    { id: 'agent', label: 'Agent', at: [2, 1] },
    { id: 'call', label: 'Least-privilege tool call', at: [1, 1] },
    { id: 'approval', label: 'Approval, coded check', at: [0, 1] },
    { id: 'alert', label: 'Output check and alert', at: [0, 2] },
    { id: 'redteam', label: 'Red team before release', at: [1, 2] },
  ],
  paths: [['doc', 'retrieval', 'response', 'agent', 'call', 'approval', 'alert', 'redteam']],
  steps: [
    { node: 'doc', check: 'Injected content', text: 'An attacker plants instructions in a document, email or web page the agent will read. OWASP and MITRE ATLAS both list this attack.', refs: ['Y12', 'Y13'] },
    { node: 'response', check: 'Tool response check', text: 'Document attack detection is off by default. Enable Prompt Shields for supported tool responses. Test a planted instruction through each tool and record the result of the guardrail or its replacement.', refs: ['V2', 'K3'] },
    { node: 'call', check: 'Two separate checks', text: 'For supported tools, the tool call control checks the proposed call and arguments. In your design, also restrict the calling identity to the permissions the task needs.', refs: ['K3', 'T1'] },
    { node: 'approval', check: 'Your approval rule', text: 'For a consequential action, have your application show the function and arguments in the approval request. Check them again against the approved values before execution.', refs: ['W72', 'P1'] },
    { node: 'alert', check: 'Output and separate alerts', text: 'Check the output control’s action on the response. Separately, enable AI threat protection in Defender for Cloud for supported resources and have the operations owner check where the security alerts arrive.', refs: ['K3', 'Y5'] },
    { node: 'redteam', check: 'Your release checks', text: 'Use the AI Red Teaming Agent to assess safety risks. Include a document with conflicting instructions in your test set and repeat the assessment after tool, prompt or model changes.', refs: ['V12'] },
  ],
  mistakes: [
    'Testing only direct prompts typed by the user, never instructions that arrive inside retrieved documents or web pages.',
    'Giving a reading agent write tools it doesn\u2019t need, so a successful injection can act.',
  ],
};
