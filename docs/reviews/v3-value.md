# v3 value bar: what each page delivers

Every page, section and diagram in v3 must give the reader at least one of these: a lesson from real FSI work, a decision aid,
an ordered procedure with owners, a pitfall the documentation doesn't make obvious, or a reusable artifact. A page with no entry
here is cut or merged. Each release review checks this list.


## /finops/

The monthly worksheet divides model, infrastructure and human review spend by accepted cases. Three illustrative decisions cover retry volume, extra manual review and shared costs that cannot yet be allocated.

| Section | Delivers | Source |
| --- | --- | --- |
| The budget alert is not a cap | Lesson and a decision table with one job per control: quota caps throughput, token limits apply per key on each gateway, budgets only alert, cost controls act only for the models they support, and estimates are early warnings, not the accounting record | Pattern `budget-alert-did-not-stop-spend`; lessons from FSI teams |
| Reconciling the three numbers | Procedure: Cost Management is the system of record in the chargeback policy; isolate Azure OpenAI with a Service tier filter; compare closed months; plan month-end close around untagged charges and the 8 to 24 hour lag; show the unattributed line | Official cost-analysis guidance; lessons from FSI teams |
| Attribution per request | Record caller and cost center in the application or gateway and reconcile shared usage to the export, without logging prompt text. | Pattern `cost-per-team`; H3 |
| Commitments pitfall | Pitfall: a reservation is a billing discount, not reserved capacity | Pattern `reservation-is-not-capacity` |
| Where to act | Decision aid: 14 tasks with product location and guide | Official FinOps documentation |
| Who can see cost | Decision aid: which role each person needs | Official FinOps documentation |

## /start/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps 1 to 5, in two lanes (diagram 1) | Ordered procedure with owners: builders and platform-and-risk work in parallel from the kickoff; review intake starts at Step 1 and the formal review and pilot decision close at Step 4; a typical order, not a schedule, with no weeks or day counts | Official adoption, WAF assessment, tracing, evaluation and network isolation guidance |
| Model consumption first | Decision aid: most FSI production AI starts as model consumption, where a private endpoint is the networking decision; the agent networking mode matters only when the pilot needs agents, and it is chosen before the pilot resource exists | Official networking guidance |
| What FSI teams run into | Lessons: environment access slowed the PoC, features not approved one by one, per-service onboarding, hands-on in the team's own subscription; counts shown only when 3 or more FSI teams reported them | Patterns `environment-access-slowed-poc`, `features-not-approved`, `service-onboarding`, `hands-on-not-slides` |
| Decisions with long lead times | Decision aid: nine cards, each with Start (a step), Decide by (a milestone) and Owner (a role), plus why it bites later | Official identity, residency, networking, gateway, quota, tracing and Foundry IQ guidance (cited per card) |
| Which workshop fits? | Role, goal and format select a track or sample. The FinOps first-agent session records token usage per request and compares totals with the bill. | Workshop and sample catalog |

## /production/security/identity/

| Section | Delivers | Source |
| --- | --- | --- |
| Identity: who calls whom (diagram 4) | Decision aid: one request from sign-in to audit, with three branches for how the user reaches a tool (connection, agent identity, hosted agent) and the common mistakes at each hop | Official identity, agent endpoint, toolbox, Conditional Access and tracing guidance |
| Steps 1 to 7 | Check the token audience and endpoint scheme before granting a role. Test a listed and an unlisted blueprint app. For bot channels, check the user’s permission or tenant membership according to the scheme. For a new project, verify that the creator can assign roles and used the Foundry portal UI. Otherwise have an administrator grant Foundry User on the resource to both the user and the project managed identity. Verify both grants in IAM. | D2, D3, T10, T11 and the sources cited per step |
| Before the security review | Check data reachable through tools and knowledge separately from direct roles. Verify every caller may read attached data and isolate project files by audience. Match each delegated tool call to the Entra user and actor or to the account and client that authorized a separate OAuth connection. For a shared backend, verify the delegated user on every call and test session ownership separately from tool and document access. | T9, T11, T12, D4, D5, D6, M3 and the sources cited per step |
| Lessons from FSI teams | Lessons: map every identity before assigning roles, document roles and actions per tool identity for the review, federate existing workload identities rather than replace them; counts shown only when 3 or more FSI teams reported them | Lessons from FSI teams, anonymized |

## /production/security/networking/

| Section | Delivers | Source |
| --- | --- | --- |
| Networking: the private path | Follow the customer-owned subnet example from the hub to each store. Test egress separately from inbound access and select the evidence for the network mode. | P3, U1, U2, U3, U5, Z12 |
| Step 1: agent networking mode | Decision table: managed virtual network vs bring your own subnet, with outbound control, dependencies and the fact that neither can change later | U2, U3, P3, C2, C1 |
| Steps 2 to 4 | Size subnets for future projects and recovery. Choose zone links or hub resolution, verify capability dependencies from the agent subnet, test tool DNS separately and configure on-premises forwarding. Verify each client’s private address and connection before closing public paths. | U3, U4, C1, Z12, U10, U5, U15, P3, C3, E5, C2, U1 |
| Step 5 and Search evidence | Verify the private gateway and backend independently. Check each supported indexer with a shared private link and private execution, then prove a separate private route outside API Management for each query workload. | E5, U6 |
| Prove isolation | Test the same authorized identity inside and outside, then test a cold session. Have the platform admin verify the project managed identity’s pull role against the registry permission mode and retain the assignment and deployment log. Verify the regional identity hosts plus the managed identity rules and check outbound network security group rules. For each region keep the managed isolation mode, rules and connectivity outcomes, or your own subnet delegation, routes and firewall allow and deny records. Choose your own network if traffic logs are mandatory. | U1, U2, U3, U16, D3, P3, Z12 |
| Lessons from FSI teams | Lessons: decide the agent networking mode before the first agent build, plan the low-code-to-private-tools path end to end, treat web grounding as approved egress | Lessons from FSI teams, anonymized |

## /

| Section | Delivers | Source |
| --- | --- | --- |
| Hero and stack diagram | Decision aid: the platform as layers (security and governance frame, gateway, agents, knowledge and tools, models, evaluation and observability), with one request passing identity, guardrail, permission and trace checkpoints | Official Foundry architecture guidance |
| Goal cards | Each card gives the first decision or pitfall for a goal and links to the step, guide or sample. Kickoff pairs the review-delay lesson with a workload assessment. | P5, pattern library and guides |
| Where are you today? | Choose the next step for serving, grounding, agents or operations. Verify model access and grounding before adding actions. | Official adoption guidance |
| Six blockers, ranked | Lessons: foundation first, approvals and environment access, attributable and capped cost, capacity and regions, trusted evaluation, layered controls | E1, D2, U3, G3, S24, S10, S5, S48, S18, S19, F2, I1, I3, K2, E2, C4; lessons from FSI teams |
| Lines of business and featured workshops | Decision aid: each line of business opens the use cases filtered to it; featured workshops link to their prerequisites | Workshop and use case catalog |

## /workshops/

| Section | Delivers | Source |
| --- | --- | --- |
| Workshop cards | Compare the outcome, subscription prerequisites, billable resources and length of each workshop. Use the chooser for a track that fits a role and goal. | Workshop catalog, A1, S2 |

## /workshops/agentic-ai-immersion/

| Section | Delivers | Source |
| --- | --- | --- |
| What you build and agenda | 56 modules in tracks T0 to T8 over one to four days, from a checked sandbox to a hosted agent and a roadmap; run the core tracks T0, T1 and T4 first | agentic-ai-immersion; A3, A4, B2, P1, B5, B4, M1, F5, M2, M6, K2, D4, E1, E4, C5, D3, H2, H3, N6, O1 |
| Prerequisites and get started | Reusable artifact: a prerequisites checklist (subscription, roles, models, quota, cost, deleting resources afterward, tools) and a readiness script to run before the day | agentic-ai-immersion |

## /workshops/foundry-operations-deep-dives/

| Section | Decision or exercise | Source |
| --- | --- | --- |
| Permission change | Run the same case with two levels of access. When the analyst can use the statement, cite it in a draft for review. When access ends, withhold the amount and citation and refer the case to a person. | foundry-operations-deep-dives |
| Offline replay | Both reviewers independently record four judgments and a release recommendation before running tests or revealing results. Then reconcile disagreements. | foundry-operations-deep-dives, I1 |

## /workshops/foundry-claude-workshop/

| Section | Delivers | Source |
| --- | --- | --- |
| What you build and agenda | 62 notebooks in phases 00 to 14, from a preflight gate (identity, roles, deployments, quota, keyless access) to an examiner evidence pack | foundry-claude-workshop; N4, N5, M1, M3, F6, H5 |
| Prerequisites and get started | Procedure: run the preflight gate, with a class-size option that checks capacity for the whole cohort before the day | foundry-claude-workshop |

## /workshops/foundry-compute-finetuning/

| Section | Delivers | Source |
| --- | --- | --- |
| What you build and agenda | 19 modules over two days plus an optional third: score an untuned small model on 77 banking intents, compare base and tuned on frozen data, choose SFT, RFT or DPO and a serving option | foundry-compute-finetuning; O1, N3, A2, D2, H1 |
| Outcome | Reusable artifact: a priced decision record and a 12-week MVP plan | foundry-compute-finetuning |

## /use-cases/

| Section | Delivers | Source |
| --- | --- | --- |
| Use case catalog | Filter 15 patterns by business area, pattern, capability, maturity and sample availability. The agent filters reflect the implementation or its working sample. Each detail page gives an owner and an example acceptance test. | B1 and the linked implementations |
| Samples and tools | Compare each sample’s scope, prerequisites and cost, including the two implementations of advisor meeting preparation. Examples use fictional data. Some samples also use public facts or measure usage in the reader’s tenant. | A1, S2 and the sample repositories linked from the cards |

## /use-cases/advisor-assistant/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works (two paths) | Decision aid: one durable hosted agent over four sources vs a team of specialists with a writer, a coded number check and a compliance reviewer; client data stays out of public search and email is drafted only after approval | `licensed-data-and-legacy-rules`; B1, J3, M2, B5, W72, X13 |
| Where to start | Two samples, one per path | investment-advisor-agent-microsoft-iq, microsoft-iq-durable-harness-foundry |

## /use-cases/agent-assisted-payments/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works (two paths) | Procedure: the customer approves the exact payee and amount, code re-checks it, the ledger is claimed before dispatch, and nothing retries until a provider lookup; the second path has the model score and policy code decide, with adverse actions sent to a person | `agent-that-moves-money`; P1, W72, W63, D1, J1 |
| Go-live decisions | Pitfall: test the lost acknowledgment before release | agentic-commerce, decision-model-multi-agent-payments |

## /use-cases/benefits-benchmarking/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works (two paths) | Decision aid: a pipeline of nine parallel topic reviews with schema checks and one JSON report vs a conversational analyst with web search and code interpreter; an analyst signs off | `legal-holds-for-ai`; B1, W131, P1, B4, M6, W132 |
| Where to start | Working sample for both paths | benefits-intelligence-agents |

## /use-cases/claims-intake/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Procedure: a mixed packet becomes a confirmed claim record, with confidence and source on every value, low scores and blanks handled as separate rules, policy checks through approved tools and an adjuster confirming | `wrong-evaluation-baseline`; M6, W76, W3, B4, B1, W132 |

## /use-cases/claude-in-foundry/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Decision aid: check terms and hosting first, run it as a governed resource behind the same gateway, own the content safety check and reconcile Claude Consumption Units to the bill | `partner-model-bill-mismatch`; N4, N5, A4, H5, F6 |
| Where to start | Workshop for hands-on practice | foundry-claude-workshop |

## /use-cases/contract-review/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Procedure: one check per commitment, each with a cited clause, a reviewer decision on every finding and an audited JSON record; unsupported claims are marked and scored offline | `wrong-evaluation-baseline`; M6, W133, M1, Y19, M3, I1, I2 |
| Where to start | Sample and workshop | ai-agents-contract-review-evidence-grounded, agentic-ai-immersion |

## /use-cases/document-translation/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Procedure: a glossary per language pair, a capitalization test, a score threshold per pair, and human translators below the threshold or for customer-facing text | W71, W70, I1, N1, P4 |
| What decides whether it reaches production | Check the Translator region’s processing locations and both batch storage accounts. Check the inference boundary separately for the optional Foundry model. | W70, W135, F1 |

## /use-cases/employee-assistant/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Decision aid: one front door with an orchestrator and specialists, an HR tool reached through a toolbox on behalf of the user, and access checked at query time with the employee's own permissions | `low-code-front-end-private-tools`; T9, T10, T12, P1, B4, T2, Z2, M1, M3, M4, D6 |
| Where to start | Workshop tracks with two fictional employees to test access | agentic-ai-immersion |

## /use-cases/fine-tuned-small-models/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Procedure: freeze a test set and a baseline first, fine-tune with the cost recorded, test on a short-lived developer deployment, compare on the same cases and price the decision with hosting | `do-we-need-a-large-model`; I1, O2, O3, O1, S33, O4, E1 |
| Where to start | Workshop | foundry-compute-finetuning |

## /use-cases/hands-on-enablement/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Procedure with owners: a readiness owner and sandbox, a test call before the day, an immersion build on fictional data, then a PoC with an owner and a measure | `hands-on-not-slides`; A2, D2, G1, A6, R1, W32, P6 |
| Where to start | All four workshops, including offline practice | Workshop catalog |

## /use-cases/market-intelligence-briefs/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Decision aid: licensed data as tools, internal knowledge in Foundry IQ and web grounding kept apart, client identifiers stripped from web queries, a writer and a checker, then firm review | `licensed-data-and-legacy-rules`; B4, M1, M2, B5, P1, Y19 |

## /use-cases/merchant-data-enrichment/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Approve directory rights, forecast distinct inputs, preserve branch locations, reconcile by custom_id, verify cleanup and score independent examples | `grounded-batch-cost`, U11, H2, G4, P4 |
| Where to start | Use the sample’s plan command without a live search. Keep Web IQ results, links and derivatives outside the merchant pipeline and evaluation | batch-web-iq-search-optimization, U11 |

## /use-cases/model-serving-foundation/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Pitfall and decision aid: per-team counters on each gateway don't reserve throughput, so size them against the shared deployment; provisioned with spillover, priority processing not on provisioned, usage joined to prices | `cost-per-team`; E1, E3, E4, F1, E2, S10, G3, G5, H2, H3 |
| Where to start | Working sample | foundry-usage-metering |

## /use-cases/regulatory-reporting/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Procedure: governed data tools, retrieval over filings and a sandboxed chart, with every figure reconciled in code and firm sign-off as steps the firm adds | B4, T5, M1, I3, I2, Y19 |
| Where to start | Working sample | fsi-agentic-reporting-copilot |

## /use-cases/underwriting-intake/

| Section | Delivers | Source |
| --- | --- | --- |
| How it works | Procedure: a schema per document type, reconciliation across documents, pre-fill that never guesses, and a review screen that shows each value's source with low-confidence items first | `next-day-model-swap`; M6, W76, I1, N1, W18, W3 |

## /production/

| Section | Delivers | Source |
| --- | --- | --- |
| Destinations and maturity path | Five readiness areas and a four-stage maturity path. The launch checklist retains cost ownership while FinOps has its own tab. | Official adoption guidance |
| Readiness self-check | Reusable artifact: yes, partly or no questions across security, governance and ten pillars, a seven-family radar, ranked top gaps with fixes and a Markdown plan to download; answers stay in the browser | Pillar checklists, cited per question |
| Launch checklist and path to production | Reusable artifact: an eight-item launch checklist, with the path-to-production diagram showing the evaluation gate before reviews | Official adoption and evaluation guidance |

## /production/architecture/

| Section | Delivers | Source |
| --- | --- | --- |
| Baseline components | Decision aid: six components with why each is there (gateway, private endpoints, managed identity, central serving with one account per region, a deployment mix with spillover, monitoring and attribution); decide the network mode before creating the resource | E1, E2, E3, E4, H3, C1, C4, D1, D2, P3, F1, G1 to G5, H2 |
| Delivery lane | Ordered procedure: guardrails, evaluation gates, promote the tested source and keep environment boundaries | K2, K3, I1, I3, P4, I4, Z4, J5, J3, R2, L3, P6 |
| Stage 1 spillover | Use resource metrics for totals and the serving deployment for deployment type. Keep failure evidence. Check the response `service_tier` for Standard or Priority processing after overrides or downgrades. Leave an unconfirmed tier unknown. | G3, G5, S22 |
| Stage 2 connectivity | Decide which Search model calls can use a private gateway and which require a different route before closing public access. | E5, C3 |
| Stages and platform patterns | Decision aid: what to layer on at stages 2 and 3, and four platform patterns (Foundry-native, gateway-first, containerized and portable, serverless durable); labelled as the author's synthesis, not an official reference architecture | `four-platform-patterns`; P2, P3, P6, E3, P1, P5 |

## /production/practices/

| Section | Delivers | Source |
| --- | --- | --- |
| Fourteen practices | Lessons: seven design and security practices and seven release and operations practices, each with what to watch for and a release check | Microsoft Foundry blog posts, multi-agent production parts 1 and 2 |
| Five release checks | Reusable artifact: an in-browser record for the in-scope request, denied or revoked access, extraction attempt, lost acknowledgment and cancellation checks, each marked not run, pass, fail or exception | Same posts |
| Seven evidence gates and improvement loop | Record the evidence and stop condition for each gate. Use Insights, rubric evaluators, Agent Optimizer and red teaming to test changes. A person approves the release. | I5, I3 and I6 linked inline, V12 in References |

## /production/security/

| Section | Delivers | Source |
| --- | --- | --- |
| One request through the security layers | Decision aid: six layers (identity, network, data, guardrails, tools and actions, monitoring and governance), each with the question it answers; none replaces another | D1 to D5, C1, C3, C4, C5, K1, K2, K3, F3, F6, C6, D3, D6, E1, E2, J1, J2, K4, K5, K6, I5 |
| Risks by layer | Decision aid: a matrix of seven risks (harmful content, direct and indirect prompt attacks, data leakage, excessive agency, exfiltration through egress, runaway cost) against the layer that stops each | Same sources |
| Trust boundaries | Reusable artifact: seven boundaries with the layer, control, evidence to keep and remaining gap, plus a worked tool call | K3, J1 |

## /production/security/data-protection/

| Section | Delivers | Source |
| --- | --- | --- |
| Processing and storage | Decide where processing and storage may occur. Both Claude hosting choices use the same independent processor and provider terms, even though processing locations differ. Verify Auto separately because it always uses Global Standard processing. | `what-does-cmk-cover`, `retention-is-architecture`, `new-model-new-terms`, F1, F3, N4, F6, X11, X4, X12, N6, N7, Y21 |
| Steps 3 to 6 | List each store with its deletion call and expiry. Set isolation and expiry at state store creation and test two users on a deployed agent. Check key coverage, including the hosted home directory exception, decide abuse monitoring and record residency approval for two regions. | C2, X2, X6 to X9, X13, X14, X3, C6, X10, X1, F2, F4, F5, J6 |
| Review questions and checklist | Reusable artifact: the questions reviewers ask, a six-item checklist and the evidence to prove it | Same sources |

## /production/security/guardrails/

| Section | Delivers | Source |
| --- | --- | --- |
| The four intervention points | Pitfall: guardrails check content at user input, model output, tool calls and tool responses; they don't rate-limit, time out or approve actions | `guardrails-are-not-rate-limits`, `which-guardrails-first`, `protected-material-is-not-your-ip`; V11, V9 |
| Steps 2 to 5 | Check each control on its target and measure latency. Check the instant-access filter for Auto on each resource. Test the hosted protocol and each Invocations body format. Check plain text separately from JSON paths and stream selectors. Test body size and text length independently at and above the limits. Verify where blocking occurs, including the terminal stream event. Require a replacement control for WebSocket. | K3, V1 to V8, V10, V14, V15, K2, N4, W91, N6, Y21 |

## /production/security/threats/

| Section | Delivers | Source |
| --- | --- | --- |
| Where an indirect prompt injection is stopped | Decision aid: the attack arrives in content the agent reads, and each control interrupts a different step | `web-grounding-egress`, `keys-logging-blast-radius` |
| Threat table and steps | Reusable artifact: seven threats mapped to OWASP LLM 2025 and MITRE ATLAS with control, owner and evidence; route alerts to security operations and red-team before release and after every change. Check both deployment denial and the models that answer routed requests. | Y12, Y13, V2, K3, T1, W72, P1, J2, Y11, Y1, Y3, Y10, Y5, V12, N7, Y21 |

## /production/security/tools-actions/

| Section | Delivers | Source |
| --- | --- | --- |
| A person approves the exact action | Lesson: the model proposes, a person approves the exact arguments in the same session, and code decides | `agent-that-moves-money`, `exact-permissions-per-tool`, `no-local-copies`; W72, P1 |
| Steps and prove it | Ordered procedure: classify tools as read only, reversible or consequential, gate execution in code, scope each tool identity, and keep your own approval ledger that links request, approver, arguments, executed parameters and trace ID | T9, T1, Y18, Z2, J2 |

## /production/governance/

| Section | Delivers | Source |
| --- | --- | --- |
| Controls to evidence to review | Decision aid: signals, evaluations and traces flow into one review pack for sign-off, with links to the three topic pages, the review pack and FinOps for cost governance | The three governance topic pages and the review pack |
| What teams tell us | Lessons from the governance patterns | `guardrails-are-not-rate-limits`, `labeling-ai-content`, `legal-holds-for-ai`, `protected-material-is-not-your-ip`, `retention-is-architecture`, `separate-models-from-agents`, `what-does-cmk-cover`, `which-guardrails-first` |

## /production/governance/model-risk/

| Section | Delivers | Source |
| --- | --- | --- |
| The model risk loop | Classify an agent by its most consequential action. Work through a model change that raises scores but extends retention. Record the privacy review, repeated evaluation, approval and tested fallback. | K6, I1, V12, P5, L1 to L4, I3, Y14 |
| Lessons | Lessons: vendor test runs aren't accepted as validation, and a versioned evaluation set makes a model swap routine | Lessons from FSI teams |

## /production/governance/policy-and-protection/

| Section | Delivers | Source |
| --- | --- | --- |
| A policy finding reaches its owner | Test built-in model and eligibility policies separately from a custom deployment SKU rule. Use Audit before Deny. Identify the affected asset and have its owner correct the setting or obtain a time-limited exception. Check Auto and deployed subsets independently and retain the resource settings and request results. | Y2, F1, Y16, Y5, Y6, Y11, K6, Y15, Y8, Y4, N6, N7, Y21 |
| AI content provenance | Decision aid: name an owner for content provenance and C2PA labelling | `labeling-ai-content`; K4, K5 |

## /production/governance/compliance-evidence/

| Section | Delivers | Source |
| --- | --- | --- |
| One control mapped to its evidence | Record the setting, evidence owner and refresh trigger. For Purview, check Data Security enablement, billing, collection policy and a sample event. Reopen stale evidence when a control changes. | T6, U1, K3, C6, Y4, E2, Y5, Y11, I1, Z2, Y19, K1, Y9 |
| Questionnaire to evidence | Reusable artifact: a template mapping FFIEC, SEC 17a-4, GLBA and model risk questions to evidence | Q3 to Q6, L1 |
| Legal hold drill | Ordered procedure with owners: hold four stores, with the eDiscovery manager placing the hold, waiting up to 24 hours and confirming before search and export, plus a 90-day trace deadline example and a refresh cadence | `legal-holds-for-ai`; W74, W134, W80, X5, W73, I3 |

## /production/governance/review-pack/

| Section | Delivers | Source |
| --- | --- | --- |
| Before you fill it in | Ordered procedure: seven method steps (start early, approve the platform rather than one model, offer an approved alternative, write one control out, keep evidence repeatable, name owners, reopen on change), with an example control row and the lesson to match each audit report to a named service | Lessons from FSI teams |
| The review pack | Reusable artifact: 22 items for five reviewers (security architecture, model risk, third-party risk, privacy, operational resilience), each marked not started, drafted or ready, filtered by reviewer, exported as a Markdown cover sheet or printed | Official compliance guidance, cited per item |

Pillar pages share one layout: why it happens (patterns), what works (steps), a checklist, self-check questions, guides and Learn sources.

## /production/agent-design/

| Section | Delivers | Source |
| --- | --- | --- |
| What works | Ordered procedure: start with the simplest architecture, name every kind of state and test reopen, restart and version change, treat effects as explicit protocols (mandate, stable operation ID, ledger before the call, provider lookup before retry, lost acknowledgment test), measure cold and warm latency and decide where compute runs | `agent-forgets-conversation`, `agent-that-moves-money`, `agents-in-our-runtime`, `four-platform-patterns`, `no-local-copies`, `slow-first-request`; B1, P1, J3, J4, D5, K1, B6 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions, linking to the hosted agents and layered controls guides | Same sources |

## /production/capacity-throughput/

| Section | Delivers | Source |
| --- | --- | --- |
| What works | Decision aid: provisioned base with spillover, deploy before you reserve, eligible offline work on its own Batch deployment (24-hour window, 100,000 requests per file, size limits), retry discipline and routing in the gateway | `mixed-deployment-types`, `offline-work-throttled-chat`, `reservation-is-not-capacity`; G1 to G6, E3, E1 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions, linking to the throughput and gateway guides | Same sources |

## /production/cost-billing/

| Section | Delivers | Source |
| --- | --- | --- |
| What works | Ordered procedure: record usage per request at the gateway, reconcile to the closed-month export and invoice, distinguish gateway token limits and application limits on calls and session time from budget alerts, reconcile Claude units and report cost per outcome | `budget-alert-did-not-stop-spend`, `cost-across-providers`, `cost-per-team`, `grounded-batch-cost`, `partner-model-bill-mismatch`; H2 to H5, E1, E2, R5, Z9, S47, S48, S8, S13, G1, N4 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions, linking to the cost and Claude units guides | Same sources |

## /production/evaluation-quality/

| Section | Delivers | Source |
| --- | --- | --- |
| The evaluation loop | Ordered procedure: a human-validated golden set with weighted items, parts scored apart from the outcome, every model change treated as a next-day test, continuous evaluation, and acceptance evidence agreed before the build | `acceptance-evidence`, `next-day-model-swap`, `wrong-evaluation-baseline`; I1, I2, I3, I5, L3, P4 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions, linking to the document pipeline and model change guides | Same sources |

## /production/knowledge-retrieval/

| Section | Delivers | Source |
| --- | --- | --- |
| What works | Decision aid and procedure: Foundry IQ first, permissions at query time, deletion and access change as two separate procedures, private search with shared private links, and Content Understanding for documents | `licensed-data-and-legacy-rules`; M1 to M6, C3 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions | Same sources |

## /production/model-lifecycle/

| Section | Delivers | Source |
| --- | --- | --- |
| The version timeline | Ordered procedure: track retirement and the upgrade policy (provisioned deployments move by hand), run the same evaluation for every change, re-check terms per model, pin versions with a rollback, and check dependencies against approval policy and private networking | `classic-ml-stays-put`, `framework-upgrade-broke-agent`, `new-model-new-terms`; L1 to L4, J3, J5, F3, F6, I4 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions, linking to the model change guide | Same sources |

## /production/multi-model/

| Section | Delivers | Source |
| --- | --- | --- |
| What works | Decision aid: choose model size from evidence, pin the model router version, keep one gateway endpoint, approve providers and deployment types once, and test the fallback | `do-we-need-a-large-model`; N1, N2, N3, N5, N6, O1, O2, E3, E1 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions, linking to the gateway, Claude units and model change guides | Same sources |

## /production/observability-operations/

| Section | Delivers | Source |
| --- | --- | --- |
| Failover and spillover | Ordered procedure: one telemetry estate checked by finding a known trace, protected trace content, named owners for ingestion and daily cap settings, a weekly insights review, and recovery rehearsed per component | `paired-region-dr`, `telemetry-flood`, `telemetry-in-three-places`; J1, J2, J5, J6, J7, K6, I5, I3 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions | Same sources |

## /production/poc-to-production/

| Section | Delivers | Source |
| --- | --- | --- |
| What works | Ordered procedure: serve models well first, start approvals in week 1 with the standard setup dependencies listed, request environment access at kickoff with a blocker list, use the simplest native option and agree acceptance evidence up front | `custom-rag-stack`, `environment-access-slowed-poc`, `features-not-approved`, `foundation-first`, `minimum-viable-architecture`, `service-onboarding`; E3, G3, P2, C2, A1, A2, P3, B1, M1, P1, I1, P5 |
| Checklist and self-check | Reusable artifact: checklist and self-check questions, linking to the handover, review and throughput guides | Same sources |

## /production/skills-enablement/

| Section | Delivers | Source |
| --- | --- | --- |
| What works | Lesson and procedure: hands-on work in the team's own subscription, the team builds the first app, role learning paths, and enablement paired with an operating model (intake, a center of excellence, risk tiering) | `center-of-excellence`, `hands-on-not-slides`; A5, A6, R1 to R5, P6 |

## Redirect pages

| Old route | Redirects to |
| --- | --- |
| /production/security-networking/ | /production/security/networking/ |
| /production/identity-access/ | /production/security/identity/ |
| /production/data-residency/ | /production/security/data-protection/ |
| /production/governance-risk/ | /production/governance/ |
| /samples/ | /use-cases/#samples (each old sample anchor goes to its card) |

## /finops/agents/

| Section | Delivers | Source |
| --- | --- | --- |
| Where each part of an agent's cost comes from | Match model calls, tools, runtime and dependencies to the correct cost view or provider invoice. | S3, S34, S5, S37, C2, S38, S44 |
| Estimate hosted agent compute | Sum allocated CPU and memory over active and idle hours for each session. Check Azure charges and direct tool invoices separately. | S34, S37 |
| What finance asks for | Verify that a gateway call counts against the agent's own budget and identify which control blocked it. Reconcile the reservation invoice against actual cost. Allocate amortized usage, separate unused cost, add direct fees once and flag incomplete totals. Divide by distinct completed tasks. Keep successful agent runs separate. The example includes a prepaid share and a direct invoice. | S5, S34, W33, H3, S13, S8, S49, S50 |

## /finops/billing/

| Section | Delivers | Source |
| --- | --- | --- |
| Billing model and seller | Decision aid: six billing models with when to choose each, and who sells the model, where its charge appears and whether prepayment applies | S3, G2, S18, H5, S48, S15, G6 |
| Map each charge to its meter | Reusable artifact: every charge type (model calls, model router, evaluations, extraction, fine-tuning, logs, agent runtime, tools, dependencies) with its meter and whether tags attribute it | S3, H3, S40, S33, S39, S37, C2, S41, S21, S46 |
| Name every charge before the pilot | Ordered procedure: record meter, scope and attribution per service, mark idle-charging deployments with an owner and delete date, then check by meter after the first day; pitfalls: provisioned deployments can't be paused and partner charges appear under the resource group | Same sources |

## /finops/commitments/

| Section | Delivers | Source |
| --- | --- | --- |
| Decide whether to reserve | Decision aid: reserve only deployed, steady provisioned capacity, choose the term and the Global, Data Zone or Regional type | S19, G2 |
| Buy and look after a reservation | Check the billing scope and management group hierarchy, verify read and purchase permissions, confirm auto-renew with the owner of both resources, then check the replacement and hourly coverage against a fictional four-reservation example | S19, S18, S11 |
| What counts toward a consumption commitment | Decision aid: which spend prepayment covers and which counts toward a consumption commitment, including Claude units and Marketplace offers | S3, H5, H6, S36, S11 |

## /finops/control/

| Section | Delivers | Source |
| --- | --- | --- |
| The four layers and Step 0 | Decide which requests a gateway can limit, where to cap tool calls and session time, why PTU billing continues and when budgets alert. Audit policies for approved models, eligibility, regions and deployment types before enforcing them. Disable Auto where global processing is barred or enforce an approved subset and content filter. | E1, E2, S10, S8, S13, Y2, Y16, Y17, N6, N7, Y21 |
| Share a team allowance | Split the daily quota across reachable gateways. Test the same key in both regions and distinguish a local rejection from a shared budget decision. Count any overrun. | E2, S10 |
| Set and test a cost control | Test one agent through the gateway. Verify its attribution separately from the deployment limit and use distinct caller counters when attribution is missing. Track reservation costs separately from uncovered hours and distinguish Azure budget alerts from direct tool invoices. The platform admin and budget owner check the destination, scope, thresholds, alert, block and reset. | E2, S8, S13, H3, H4, S34 |
| Identify a rate limit | Match the response to the gateway log to distinguish a policy rejection from a deployment limit. Test notifications only with separate monitoring rules and a named recipient. | S8, S13, E2, G1 |
| Admit large jobs before they start | Ordered procedure with owners (developer, budget owner, release pipeline, platform admin, FinOps): estimate, split, approve, submit through the pipeline, contain with quota and prove weekly, plus what each control proves | G4, W72, S27 |

## /finops/optimize/

| Section | Delivers | Source |
| --- | --- | --- |
| Capacity mix | Check model version, deployment type and region before choosing Batch or Flex. For a fine-tuned Developer evaluation, approve the cost on its original endpoint. Reserve only measured capacity. Compare token totals by day, deployment and meter. Record the processed tier and count idle hours, reservation costs and spillover once. Rule out Auto for workloads that require a narrower processing boundary. | S17, G3, G4, G5, G6, S11, S33, S19, G2, S3, H3, S18, S49, S50 and the usage metering sample’s billing audit, N6, Y21 |
| Find and measure a saving | Worked example: prompt caching on the same 200 requests cuts input cost with the pass rate unchanged, and when to reject a saving that loses passing cases | S16, G6, I5 |
| More levers, with an owner and a check | Check retained evidence, output limits, optimizer cost, idle deployments and ingestion. Race two workers for the final tool call and verify the session limit across runs. Reserve for built-in calls and retries before sending. Reconcile tool charges separately. | I6, S35, S39, S51, S11, P2, S53, F5, S8, S3, H3, S33, S18 |
| Change a log table plan without losing monitoring | Owners inventory alerts and summary rules, prove replacement notifications before changing plans, retrieve evidence across the transition and compare the full cost before accepting savings. Required export, replication and recovery paths must also pass. The weekly switch limit rules out an immediate rollback. | S39, S51, S52 |

## /finops/plan/

| Section | Delivers | Source |
| --- | --- | --- |
| Worked token example | Reconcile completed workflows by request ID, include retries and dependencies in the cost per accepted outcome, and compare successful agent runs separately over the same period and cost scope. | S2, S3, W33, W32, S5 |
| Estimate, test, reconcile | Compare costs at the estimated scope. Before testing, set a provisional budget on the resource group or subscription and verify the filter, threshold and recipients with the alert owner. Record variance by service and revise after a full billing cycle. | S2, S48, S5, H4, H7 |
| Size provisioned throughput | Decision aid: size from peak with the normalized tokens-per-minute formula, or size for the base load with spillover; plus what the approver should see | S17, G3, S14 |

## /finops/self-check/

| Section | Delivers | Source |
| --- | --- | --- |
| The self-check | Reusable artifact: 25 capabilities across six phases (access, plan, track, control, optimize, commitments) answered not yet, partly or yes, with a crawl, walk or run level per phase, a radar, the three weakest capabilities as next actions and a Markdown checklist to download; answers stay in the browser | Official FinOps documentation, cited per capability |

## /finops/track/

| Section | Delivers | Source |
| --- | --- | --- |
| Choose the view by the question | Decision aid: seven cost questions, each with the portal or Cost Management view that answers it, and which scope shows which charges | S5, S4, H3, S6, S7 |
| Give each team its own line | Required tags, inheritance, allocation rules, scheduled exports and monthly reconciliation. Test a direct call and a routed call, account for routing fees and keep unmatched errors separate. | S23, S24, S25, S12, S42, N6, S47, foundry-usage-metering |
| Worked examples | Worked examples: one request record reconciled to the export line, and team lines (tagged, allocated, unallocated, late-arriving) summed to the invoice; plus what a developer checks before scaling up | H2, S3, S29, S30 |

Guide pages share one layout: ordered steps, a "Prove it before production" checklist, pitfalls and, where one exists, code to start from.

## /guides/agent-networking/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Choose networking before account creation. Check private endpoints and DNS for each standard setup dependency, including Key Vault for secrets. Verify each path by region before enforcing the perimeter. | C1, U2, U3, C2, C3, C4, P3, C5, B5 |
| Prove it and pitfalls | Reusable artifact: production checks and pitfalls, including web grounding treated as internet egress that needs a decision | Same sources |

## /guides/attribute-and-cap-cost/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure: tag resources, estimate first, capture usage per request at the gateway, join it to prices, allocate from the closed-period export, bound spend with four layers, approve large runs before they start and report cost per useful outcome | H1 to H4, E1, E2, G1, Z9, S47, S48, S8, S13 |
| Prove it and code | Reusable artifact: production checks and pitfalls, with a metering sample to start from | foundry-usage-metering |

## /guides/claude-consumption-units/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure: check eligibility and the billing plan, log four token types per request, convert to Claude Consumption Units the way the bill does, reconcile monthly by model and day, plan capacity in tokens, and review data terms separately | H5, F6, N4, N5 |

## /guides/data-residency-and-deployment-types/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Decision aid and procedure: separate data at rest from where inference runs, pick a deployment type per workload, build a per-region bill of materials, decide where each stored item lives, review terms per model family and approve two regions early | F1 to F6 |

## /guides/evaluate-document-pipelines/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure: a human-validated golden set per document type, items weighted by business impact, accuracy and completeness scored per item and type, model evaluation kept apart from system testing, options compared on the same set, and acceptance run by the business against agreed thresholds | M6, I1, I2, P4, O1 |

## /guides/genai-gateway/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure: one front door with Entra ID callers and a managed identity to Foundry, token limits per caller on each gateway (429 for rate, 403 for quota), a same-key test across regions, failover across deployments and regions, one usage record per request, safe semantic caching, private execution and shared private links for supported Search indexers, separate query tests outside API Management for private-only access and a redundant gateway | E1 to E5 |
| Prove it and code | Reusable artifact: production checks and pitfalls, with a metering sample to start from | foundry-usage-metering |

## /guides/hosted-agents-in-production/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure: map identities, pin versions by digest, test each kind of state, measure cold and warm start, check session access and monitoring, check quotas and egress, know what customer-managed keys cover, keep configuration in source control and run the five release checks plus a rollback | B1, D3 to D6, J1 to J5, F5, C5, C6 |
| Prove it and code | Reusable artifact: production checks and pitfalls, with two repos to start from | agentic-ai-immersion, microsoft-iq-durable-harness-foundry |

## /guides/layer-controls-for-agents/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Reusable artifact and procedure: a control-coverage matrix of risks against layers (guardrails at four points, gateway limits, agent code caps, least-privilege tools, human approval), each cell proven with an allow and a block test, starting with a few high-value controls | K1, K2, K3, E2, D6 |

## /guides/model-change-and-retirement/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure: a frozen golden set per use case, current and candidate compared on the same evaluators, terms re-checked, staged promotion with rollback, lifecycle dates tracked, upgrade behavior set per deployment and the suite run on a schedule | L1 to L4, I1, I3, F3 |

## /guides/poc-to-production-handover/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure with owners: name an owner for every part, keep evidence for the seven evidence gates, agree what the platform team operates, have the receiving team own the first app, move to managed identity and code, rehearse recovery and run the Well-Architected assessment | J5, J6, P2, P3, P5, D1 |

## /guides/security-and-architecture-review/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Reusable artifact and procedure: one review pack with exact capabilities, identity, network, encryption scope, data terms and logging; approve the resource for the expected deployment types and providers, offer approved alternatives and point to compliance documentation | D1 to D4, C1, C2, C6, F3, J1, J2, Q3 to Q6 |

## /guides/throughput-and-429s/

| Section | Delivers | Source |
| --- | --- | --- |
| Steps | Ordered procedure: classify traffic, size at peak, choose a serving mix, configure spillover, check priority processing eligibility, isolate offline work, route between regions in the gateway, read a 429 before retrying, record the tier per request and deploy before reserving | G1 to G6, E3, F5, S13 |
| Prove it and code | Reusable artifact: production checks and pitfalls, with a batch sample to start from | batch-web-iq-search-optimization |

## /resources/

| Section | Delivers | Source |
| --- | --- | --- |
| Learn by role and certifications | Decision aid: Microsoft Learn paths for each role, and which certification to take now that the earlier AI engineer exam has retired | Official Learn paths; A5, R6 |
| Glossary and FAQ | Reusable artifact: FSI and Foundry terms and answers on data handling, residency, models, costs and workshops, each cited | Official guidance, cited per entry |

## /about/

| Section | Delivers | Source |
| --- | --- | --- |
| Why, how to engage and disclaimer | Why the site exists, how to request a workshop, send a correction or contribute, and that deploying a workshop or sample creates billable resources | G1, H1, S2 |
| Changelog | Dated list of what changed and its sources | Sources cited per entry |

## /writing/

| Section | Delivers | Source |
| --- | --- | --- |
| Published posts | Lessons: two Microsoft Foundry blog posts on multi-agent systems in production, covering seven design and security practices and seven release and operations practices | A1, I1, P1, D4, C1, X10, Z4, I3, Z2, J6, S5 |

## Flow diagrams

| Flow | Page | Lesson or decision |
| --- | --- | --- |
| `start-flow` | /start/ | Builders and platform and risk owners work in parallel and meet at the formal review |
| `production-path` | /production/ | Sandbox to production passes an evaluation gate before the reviews; traces feed the next release |
| `cost-flow` | /finops/ | Foundry shows usage within minutes and cost 8 to 24 hours later. Verify billing closure before allocation. It typically takes up to 72 hours after period end and can take longer. |
| `finops-gateway-limits` | /finops/control/ | Each gateway counts the team key separately. Test both regions and account for charges that Foundry cost controls exclude. |
| `finops-capacity-mix` | /finops/optimize/ | Size the base load, plan spillover and check eligibility before moving offline jobs. Get the estimate approved on the original endpoint when neither option fits. |
| `security-request` | /production/security/ | One request crosses six security layers; none replaces another |
| `identity-calls` | /production/security/identity/ | Two shared steps and three downstream paths; each hop records a different principal |
| `networking-private-path` | /production/security/networking/ | A private endpoint doesn't close the public path; disable public access and test both paths |
| `data-processing-storage` | /production/security/data-protection/ | Check storage and processing locations independently. The provider acts as an independent processor in both Claude hosting options. |
| `guardrails-intervention-points` | /production/security/guardrails/ | Guardrails check content at four points; they don't rate-limit, time out or approve actions |
| `tools-human-approval` | /production/security/tools-actions/ | The model proposes, a person approves the exact arguments, code decides |
| `threats-indirect-injection` | /production/security/threats/ | The attack arrives in content the agent reads; each control interrupts a different step |
| `governance-controls-evidence` | /production/governance/ | Signals, evaluations and traces flow into the review pack for sign-off |
| `governance-model-risk-loop` | /production/governance/model-risk/ | The whole agent is under review, and a change sends it back to validation |
| `governance-policy-finding` | /production/governance/policy-and-protection/ | A finding helps only when routed to the team that can fix it; exceptions expire |
| `governance-control-evidence` | /production/governance/compliance-evidence/ | Each control maps to a setting, proof, keeper and refresh trigger |
| `governance-review-pack` | /production/governance/review-pack/ | Gaps go back to owners, and the firm records the decision in its own system |
| `pillar-evaluation-loop` | /production/evaluation-quality/ | A golden set, evaluators and thresholds gate every change; production failures become test cases |
| `pillar-failover-spillover` | /production/observability-operations/ | One gateway over provisioned and standard across regions, with a separate plan for agent state |
| `pillar-version-timeline` | /production/model-lifecycle/ | From notice to switch, finished before the retirement date |
| `ws-immersion` | /workshops/agentic-ai-immersion/ | Tracks run from a checked sandbox to a hosted agent and a roadmap |
| `ws-operations` | /workshops/foundry-operations-deep-dives/ | Revoke access and check that the draft withholds the amount |
| `ws-claude` | /workshops/foundry-claude-workshop/ | From a preflight gate to an examiner evidence pack |
| `ws-finetune` | /workshops/foundry-compute-finetuning/ | Evaluate first, then tune, compare in pairs, choose serving and price the decision |
| `uc-advisor-single` | /use-cases/advisor-assistant/ | One agent over four sources, client data out of public search, email drafted only after approval |
| `uc-advisor-multi` | /use-cases/advisor-assistant/ | Specialists and a writer, with a coded number check beside a compliance reviewer and one revision |
| `uc-payments-commerce` | /use-cases/agent-assisted-payments/ | The customer approves the exact payment, code re-checks it and the ledger is claimed before the call |
| `uc-payments-decision` | /use-cases/agent-assisted-payments/ | The model scores, policy code decides and adverse actions go to a person |
| `uc-benefits-pipeline` | /use-cases/benefits-benchmarking/ | Nine topic reviews in parallel, validated into one JSON report for analyst sign-off |
| `uc-benefits-advisor` | /use-cases/benefits-benchmarking/ | A multi-turn analyst with web search and code interpreter through a toolbox |
| `uc-claims` | /use-cases/claims-intake/ | A mixed packet becomes a confirmed claim record, with policy checks through approved tools |
| `uc-claude` | /use-cases/claude-in-foundry/ | Terms and hosting first, a content safety check you own and a reconciled bill |
| `uc-contract` | /use-cases/contract-review/ | One check per commitment, a cited clause and a reviewer decision on every finding |
| `uc-translation` | /use-cases/document-translation/ | A glossary per pair, casing tested, scored per pair, people on customer-facing text |
| `uc-employee` | /use-cases/employee-assistant/ | One front door, specialists, and the employee's own permissions on every tool |
| `uc-finetune` | /use-cases/fine-tuned-small-models/ | Measure first, tune second, price the decision with hosting |
| `uc-enablement` | /use-cases/hands-on-enablement/ | A readiness owner, a test call, a sandbox build and a PoC with an owner and a measure |
| `uc-market` | /use-cases/market-intelligence-briefs/ | Three source kinds kept apart, no client data in web queries, a writer and a checker, then firm review |
| `uc-merchant` | /use-cases/merchant-data-enrichment/ | Licensed or synthetic records, a cost stop, distinct directory lookups, Batch IDs, file cleanup and independent labels |
| `uc-serving` | /use-cases/model-serving-foundation/ | Verify the observed request ID match for direct calls, meter Model Router from its response, investigate unmatched requests and reconcile costs to the bill. |
| `uc-reporting` | /use-cases/regulatory-reporting/ | Governed data and a sandboxed chart; reconciliation and sign-off are steps the firm adds |
| `uc-underwriting` | /use-cases/underwriting-intake/ | A schema per document type, reconciliation across documents and a review screen showing each value's source |

The confidentiality scan flags the four `privatelink.*` zone suffixes as Azure host names. They are the public, documented DNS zone names, not customer hosts.
