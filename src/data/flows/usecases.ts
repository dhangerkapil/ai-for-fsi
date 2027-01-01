import type { Flow, FlowNode } from '../../lib/flow';

// Diagram 18 (brief/tasks/v3-additions.md section A): a "How it works" flow on every use case page, from the sample's
// public README or the cited Microsoft documentation. Nodes snake across three columns (or two for a compact pair that
// sits side by side on a desktop): left to right, then back.
const snake = (labels: [string, string][], width = 3): FlowNode[] =>
  labels.map(([id, label], i) => {
    const row = Math.floor(i / width), col = i % width;
    return { id, label, at: [row % 2 ? width - 1 - col : col, row] };
  });
const chain = (nodes: FlowNode[]) => [nodes.map((n) => n.id)];
const flow = (id: string, title: string, caption: string, labels: [string, string][], steps: Flow['steps'], mistakes?: string[], source?: string, width?: number): Flow => {
  const nodes = snake(labels, width);
  return { id, title, caption, synthesis: true, source, nodes, paths: chain(nodes), steps, mistakes };
};

// path A follows investment-advisor-agent-microsoft-iq, path B microsoft-iq-durable-harness-foundry.
const advisorSingle = flow(
  'uc-advisor-single',
  'Path A: one research agent',
  'One agent gathers from four sources, keeps client data out of public search, and saves an email draft only after approval.',
  [['ask', 'Advisor asks'], ['agent', 'Research agent'], ['guard', 'Client-data guard'], ['brief', 'Cited brief']],
  [
    { node: 'ask', check: 'Request', text: 'The advisor asks for meeting prep for one client.', refs: ['GH:investment-advisor-agent-microsoft-iq'] },
    { node: 'agent', check: 'One agent, four sources', text: 'One agent gathers from Microsoft 365 work context, the portfolio system of record, firm policies through Foundry IQ, and optional public market news.', refs: ['GH:investment-advisor-agent-microsoft-iq', 'M1', 'B5'] },
    { node: 'guard', check: 'Checked, client data kept in', text: 'Positions are cross-checked against the system of record, and a guard blocks client names, amounts and account numbers before any public news search is sent.', refs: ['GH:investment-advisor-agent-microsoft-iq', 'B5'] },
    { node: 'brief', check: 'Cited brief, approval before email', text: 'The agent writes one brief with citations; the advisor approves the proposed email before the tool saves a draft. It never sends the email automatically.', refs: ['GH:investment-advisor-agent-microsoft-iq', 'W72'] },
  ],
  ['Starting with the multi-agent version before the single agent is evaluated; add agents only for a reason the evaluation shows.', 'Sending a client identifier to a public search, which takes it outside the firm\u2019s boundary.'],
  'investment-advisor-agent-microsoft-iq',
  2,
);

const advisorMulti = flow(
  'uc-advisor-multi',
  'Path B: a team of agents',
  'Specialists collect evidence, a writer drafts, and a number check in code runs beside a compliance reviewer; one revision, then cleared or not.',
  [['lead', 'Lead agent'], ['specialists', 'Four specialists'], ['writer', 'Writer'], ['checks', 'Two checks in parallel'], ['decide', 'Cleared or not'], ['durable', 'Durable workflow']],
  [
    { node: 'lead', check: 'Lead plans', text: 'The lead agent plans the brief and starts the brief workflow.', refs: ['GH:microsoft-iq-durable-harness-foundry'] },
    { node: 'specialists', check: 'Specialists collect evidence', text: 'Specialists only collect evidence, each from one source: client context, portfolio and firm policy start together; the market specialist starts once the portfolio report returns, searching on a public company name, never the client. Each returns a structured report.', refs: ['GH:microsoft-iq-durable-harness-foundry/docs/ARCHITECTURE.md', 'M1'] },
    { node: 'writer', check: 'Writer drafts and calculates', text: 'The writer gets every report as quoted evidence and calls calculation tools (rebalancing, liquidity, time conversion) to write the cited brief.', refs: ['GH:microsoft-iq-durable-harness-foundry'] },
    { node: 'checks', check: 'Number check and compliance review', text: 'A number check in code requires every material figure to match a figure in the specialists\u2019 evidence, the advisor\u2019s memory and preferences, or a writer tool\u2019s output. Material figures are money, percentages, decimals and numbers of 100 or more that are not years. The tolerance is 0.51 for a plain number or amount, 0.051 percentage points for a percentage, and 5% for an abbreviated amount such as "12k" or "3 million". A compliance reviewer agent fails advice wording, mis-cited rules and missing sections. Both must pass. A cleared brief shows each figure matches some input number, not which input it came from.', refs: ['GH:microsoft-iq-durable-harness-foundry/src/advisor_team/workflows/brief.py', 'GH:microsoft-iq-durable-harness-foundry/docs/ARCHITECTURE.md'] },
    { node: 'decide', check: 'One revision, then cleared or not', text: 'On a first failure the writer revises once, changing only what the findings point at; on a second failure the brief is returned "not cleared" with the findings, and the verdict is recorded.', refs: ['GH:microsoft-iq-durable-harness-foundry', 'GH:microsoft-iq-durable-harness-foundry/docs/ARCHITECTURE.md'] },
    { node: 'durable', check: 'Resumes after failure', text: 'Multi-client review packs run as checkpointed workflows that resume after a failure without redoing finished work; a follow-up email is drafted only after approval.', refs: ['GH:microsoft-iq-durable-harness-foundry', 'W72'] },
  ],
  ['Letting the specialists or the writer grade their own numbers: the number check is separate code.', 'Starting with this version before the single agent is evaluated.'],
  'microsoft-iq-durable-harness-foundry',
  2,
);

// 18.2: two samples with different outcomes. Only path A can authorize a (sandbox) payment.
const paymentsCommerce = flow(
  'uc-payments-commerce',
  'Path A: an agent pays inside approved limits',
  'The shopper confirms a priced cart. The sample records the purchase before dispatch. Orders are simulated and the optional sandbox stops at authorization.',
  [['intent', 'Customer intent'], ['approve', 'Approval request'], ['gate', 'Coded re-check'], ['ledger', 'Ledger first'], ['execute', 'Simulated order']],
  [
    { node: 'intent', check: 'Intent', text: 'The customer states what to buy.', refs: ['GH:agentic-commerce'] },
    { node: 'approve', check: 'Review the quoted total', text: 'The sample asks the shopper to confirm the priced cart. Your application should show the cart and total together and ask again if either changes.', refs: ['W72', 'GH:agentic-commerce'] },
    { node: 'gate', check: 'Your application gate', text: 'Have your application recheck the amount, consent expiry and spending limits against the approved operation. Stop if any parameter has changed.', refs: ['P1', 'GH:agentic-commerce'] },
    { node: 'ledger', check: 'Ledger before dispatch', text: 'The sample claims the purchase and records the request fingerprint before calling the provider. A dispatching or unknown state blocks another attempt until a read-only lookup resolves the uncertainty. For your integration, use provider deduplication where supported and design a compensating action for completed steps.', refs: ['GH:agentic-commerce/shopping-concierge/src/shopping_concierge/payments/ledger.py', 'W63'] },
    { node: 'execute', check: 'Simulated, or sandbox: authorized, never captured', text: 'Inventory, prices, orders and bookings are simulated. An optional sandbox path authorizes a published test card and never captures it: no customer card is collected and no money moves.', refs: ['GH:agentic-commerce', 'GH:agentic-commerce/docs/16-icc-code-walkthrough.md'] },
  ],
  ['Approving a summary instead of the exact parameters executed.', 'Treating the prompt as the limit, instead of a coded check.', 'Resubmitting after a timeout without first finding out whether the first call went through.'],
  'agentic-commerce',
);

const paymentsDecision = flow(
  'uc-payments-decision',
  'Path B: a decision and a message, with no payment',
  'The model scores, policy code decides, the message is checked, and adverse actions go to a person. This path starts no payment.',
  [['screen', 'Screen and route'], ['decide', 'Model scores, policy decides'], ['write', 'Write and check'], ['review', 'Human review']],
  [
    { node: 'screen', check: 'Screened and routed', text: 'The request is checked for attacks on the AI, such as prompt injection, quarantined if needed, and routed to the agent that handles it.', refs: ['GH:decision-model-multi-agent-payments'] },
    { node: 'decide', check: 'Model scores, policy decides', text: 'That agent asks its questions in one decision-model call; policy code compares the calibrated answers with thresholds your team owns.', refs: ['GH:decision-model-multi-agent-payments'] },
    { node: 'write', check: 'Message checked', text: 'When a message is needed, a language model drafts it, and the draft is checked against a rubric and revised when needed.', refs: ['GH:decision-model-multi-agent-payments'] },
    { node: 'review', check: 'Adverse action reviewed', text: 'Low-confidence cases and adverse actions go to a person with the decision record attached. The outcome is a decision and a message; nothing here moves money.', refs: ['GH:decision-model-multi-agent-payments', 'Y19'] },
  ],
  ['Drawing the review queue as if it started a payment.', 'Letting the model\u2019s score be the decision instead of thresholds the team owns.'],
  'decision-model-multi-agent-payments',
);

// 18.3: B2 (Foundry workflows) is not cited because it retired; Agent Framework is recommended.
const benefitsPipeline = flow(
  'uc-benefits-pipeline',
  'Path A: structured pipeline',
  'One request in, nine topic reviews in parallel, validation, one JSON report out; an analyst signs off.',
  [['request', 'Structured request'], ['slice', 'Topic slicer'], ['review', 'Parallel reviews'], ['validate', 'Validate and align'], ['report', 'JSON report'], ['analyst', 'Analyst sign-off']],
  [
    { node: 'request', check: 'Request in', text: 'One request carries the company and market data (fictional in the sample).', refs: ['GH:benefits-intelligence-agents'] },
    { node: 'slice', check: 'Nine topics', text: 'The 160-datapoint benefits catalog is sliced into nine benefit topics.', refs: ['GH:benefits-intelligence-agents'] },
    { node: 'review', check: 'Reviewed in parallel', text: 'The topic reviews run in parallel; tool use is coded in the pipeline, not chosen by the model.', refs: ['GH:benefits-intelligence-agents'] },
    { node: 'validate', check: 'Validated', text: 'Schema and quality checks run on the output, which is then aligned to the catalog and reporting requirements.', refs: ['GH:benefits-intelligence-agents', 'GH:benefits-intelligence-agents/benefits-review/README.md'] },
    { node: 'report', check: 'JSON report', text: 'A structured JSON benchmarking report is returned.', refs: ['GH:benefits-intelligence-agents'] },
    { node: 'analyst', check: 'Analyst sign-off', text: 'Your process: a benefits analyst reviews before results go to the client.', refs: ['Y19'] },
  ],
  ['Using the conversational analyst for the repeatable benchmark, so figures change between questions; the structured pipeline is the repeatable path.'],
  'benefits-intelligence-agents',
);

const benefitsAdvisor = flow(
  'uc-benefits-advisor',
  'Path B: conversational analyst',
  'The conversational advisor uses Foundry Skills for methodology and Toolbox for web search and code execution. Providing a finished report is an optional addition in your application.',
  [['question', 'Question'], ['fixed', 'Report as input (optional)'], ['method', 'Method in context'], ['web', 'Web search'], ['code', 'Code interpreter'], ['answer', 'Answer with working']],
  [
    { node: 'question', check: 'Question', text: 'The analyst asks a question in a multi-turn conversation.', refs: ['GH:benefits-intelligence-agents'] },
    { node: 'fixed', check: 'Optional report input', text: 'To explain a finished Path A report, have your application provide it as a fixed input and instruct the advisor to use its figures without recalculating them.', refs: ['GH:benefits-intelligence-agents'] },
    { node: 'method', check: 'Method in context', text: 'The cost-analysis methodology and regulatory guidance are embedded in the agent\u2019s instructions as skills.', refs: ['GH:benefits-intelligence-agents', 'GH:benefits-intelligence-agents/benefits-advisor/README.md'] },
    { node: 'web', check: 'Searched when needed', text: 'The model decides when to search the web for market and regulatory facts, through the Foundry toolbox.', refs: ['GH:benefits-intelligence-agents', 'B4', 'GH:benefits-intelligence-agents/benefits-advisor/README.md'] },
    { node: 'code', check: 'Calculated in code', text: 'The model calls the code interpreter through the toolbox for cost calculations and projections.', refs: ['GH:benefits-intelligence-agents', 'GH:benefits-intelligence-agents/benefits-advisor/README.md'] },
    { node: 'answer', check: 'Answer with working', text: 'The answer streams back with tables and the code used. When a report was passed in, your application scores the answer for groundedness against it after generation.', refs: ['GH:benefits-intelligence-agents', 'I1'] },
  ],
  ['Letting the conversational path recompute figures the client already has in the structured report.'],
  'benefits-intelligence-agents',
);
// Pages with two paths explain how the two relate; the paths are not always alternatives for the same outcome.
export const useCaseFlowIntros: Record<string, string> = {
  'advisor-assistant': 'Both public samples build the same cited meeting brief from the same four sources: Path A with one research agent, Path B with a team of agents and separate checks. Start with Path A.',
  'agent-assisted-payments': 'Two public samples with different outcomes. Path A pays inside approved limits (simulated orders, or a sandbox authorization that is never captured); Path B returns a decision and a message and starts no payment.',
  'benefits-benchmarking': 'One public sample with two workflows. Path A, the structured pipeline, returns a repeatable JSON report through the Invocations protocol; Path B, the conversational analyst, answers questions through the Responses protocol.',
};

// Registry for flows built with the helpers above (paired paths, intros). A use case or workshop not listed here uses the
// `flow` in its own front matter (src/lib/flow-schema.ts), so adding one needs only its content file.
export const useCaseFlows: Record<string, Flow[]> = {
  'advisor-assistant': [advisorSingle, advisorMulti],
  'agent-assisted-payments': [paymentsCommerce, paymentsDecision],
  'benefits-benchmarking': [benefitsPipeline, benefitsAdvisor],
  'claims-intake': [flow(
    'uc-claims',
    'How it works',
    'In this example, your application turns a mixed packet into a draft record and checks policy data through approved tools before the adjuster confirms it.',
    [['packet', 'Claim packet'], ['analyze', 'Analyze content'], ['record', 'Draft record'], ['validate', 'Policy check'], ['gaps', 'Flag gaps'], ['adjuster', 'Adjuster confirms']],
    [
      { node: 'packet', check: 'Intake', text: 'Emails, forms, photos and attachments arrive as one packet; split and classify it first.', refs: ['W77'] },
      { node: 'analyze', check: 'Confidence and source on', text: 'Content Understanding analyzers pull the claim fields. Confidence and source are opt-in: set estimateFieldSourceAndConfidence=true in the analyzer config, or estimateSourceAndConfidence=true on a field, before routing by score.', refs: ['M6', 'W76'] },
      { node: 'record', check: 'Draft record', text: 'Values below the review threshold go to a person, who checks the highlighted source region before accepting. Blank or missing results get their own rule, tested separately from low scores, before any field is accepted automatically.', refs: ['M6', 'W3'] },
      { node: 'validate', check: 'Approved tools', text: 'An agent checks the record against policy data through tools published in Toolbox, not direct database access.', refs: ['B4', 'B1'] },
      { node: 'gaps', check: 'Your completeness check', text: 'Have your application flag missing or conflicting values in the agent’s results. Show the adjuster which fields need confirmation before accepting the record.', refs: ['B1'] },
      { node: 'adjuster', check: 'Confirm', text: 'Your firm\u2019s procedure: the adjuster confirms the record before it is written to the claims system. In an Agent Framework workflow, a human-in-the-loop step sends the draft to the adjuster and waits for the answer before the write runs.', refs: ['Y19', 'W132'] },
    ],
    ['Routing by confidence before the analyzer is set to return confidence and source, so there is no score to route by.', 'Treating a blank result like a high-confidence one: test missing values separately from low scores.', 'Letting the agent query policy databases directly instead of through published tools.'],
  )],
  'claude-in-foundry': [flow(
    'uc-claude',
    'How it works',
    'Terms and hosting approved first, a content safety check you own in the request path, then a reconciled bill.',
    [['review', 'Terms and hosting'], ['deploy', 'Deploy'], ['safety', 'Content checks'], ['call', 'Entra ID call'], ['evaluate', 'Evaluate'], ['bill', 'Reconcile billing']],
    [
      { node: 'review', check: 'Hosting and processor approved', text: 'Before any data is sent, review the provider\u2019s terms, choose the hosting option and get privacy, legal and third-party approval.', refs: ['F6', 'N4'] },
      { node: 'deploy', check: 'Deployed as approved', text: 'Deploy the Claude model with the approved hosting option.', refs: ['N5'] },
      { node: 'safety', check: 'Content checks in path', text: 'Your application: Foundry applies no built-in content filtering to Claude deployments, so put a content safety check in the request path, such as the gateway\u2019s content safety policy (confirm it reads the Messages API format on your route) or your app calling Content Safety before and after each call. Name its owner, and verify one allowed and one blocked case before firm data is admitted.', refs: ['N4', 'E1', 'E2'] },
      { node: 'call', check: 'Entra ID call', text: 'Call the model endpoint with Microsoft Entra ID, through that path.', refs: ['N5', 'D1'] },
      { node: 'evaluate', check: 'Evaluated', text: 'Evaluate on approved data against the current model, including the content checks.', refs: ['I1'] },
      { node: 'bill', check: 'Billing reconciled', text: 'Check which billing plan each deployment is on before converting figures; reconcile consumption-unit billing, with cache reads and writes at their own rates, and check older deployments that may still be token-billed.', refs: ['H5'] },
    ],
    ['Testing on real data first and reviewing the terms after the results look good.', 'Assuming the content filters that apply to models sold by Azure also cover Claude.'],
  )],
  'contract-review': [flow(
    'uc-contract',
    'How it works',
    'Check each commitment against the agreement. A single finding can require separate decisions at several contract locations.',
    [['obligations', 'Obligation set'], ['upload', 'Upload and preview'], ['checks', 'One check each'], ['match', 'Cited match'], ['findings', 'Gaps and redlines'], ['reviewer', 'Reviewer decides']],
    [
      { node: 'obligations', check: 'One row per commitment', text: 'Prepare one normalized row per commitment (canonical JSON; a workbook adapter is supported for proofs of concept). If commitments live only in a proposal, an upstream extraction step your application adds comes first.', refs: ['GH:ai-agents-contract-review-evidence-grounded', 'M6'] },
      { node: 'upload', check: 'Parsed, count confirmed', text: 'Upload the obligation set with the unprotected Word agreement; confirm the document parses and the active commitment count is right before starting.', refs: ['GH:ai-agents-contract-review-evidence-grounded'] },
      { node: 'checks', check: 'Checks running', text: 'Verification creates one check per active commitment and runs them as a Durable Functions orchestration, whose activities call an idempotent check worker with retry.', refs: ['GH:ai-agents-contract-review-evidence-grounded', 'W133'] },
      { node: 'match', check: 'Cited match', text: 'Each commitment is matched to the exact paragraph or table in the agreement, with its citation, using citation-bearing retrieval from Foundry IQ and Azure AI Search.', refs: ['GH:ai-agents-contract-review-evidence-grounded', 'M1'] },
      { node: 'findings', check: 'Gaps and redlines', text: 'Missing or changed commitments are flagged, with suggested redline wording.', refs: ['GH:ai-agents-contract-review-evidence-grounded'] },
      { node: 'reviewer', check: 'Decision per location', text: 'For each affected contract location, the reviewer independently accepts or edits a suggestion, rejects the wording or escalates it. The audited JSON export records those decisions. The Word document stays unchanged.', refs: ['GH:ai-agents-contract-review-evidence-grounded'] },
    ],
    ['Accepting a finding without opening the cited clause.', 'Starting the run before checking the active commitment count.'],
    'ai-agents-contract-review-evidence-grounded',
  )],
  'document-translation': [flow(
    'uc-translation',
    'How it works',
    'Attach a glossary to each target language, test the casing and set your own quality threshold per pair. Route customer communications to a reviewer.',
    [['glossary', 'Glossary per pair'], ['submit', 'Batch request'], ['casing', 'Casing test'], ['score', 'Score per pair'], ['model', 'Model route, apart'], ['route', 'Human translator']],
    [
      { node: 'glossary', check: 'Glossary ready per pair', text: 'Prepare the firm\u2019s glossary for one source and target language pair, in a supported format (preferably tab-separated), and upload it to Blob Storage.', refs: ['W71'] },
      { node: 'submit', check: 'Batch request', text: 'Use Blob Storage containers for the source and translated documents. In the asynchronous batch request, include glossaryUrl and format in the target’s glossaries list. Verify the translated layout on your sample.', refs: ['W70', 'W71'] },
      { node: 'casing', check: 'Partial phrase tested', text: 'Partial-sentence matching is case-sensitive, so test a glossary term inside part of a sentence twice: in the glossary\u2019s exact casing the glossary translation appears; with changed capitalization it isn\u2019t applied. If the exact-casing case fails, the glossary isn\u2019t attached or matching.', refs: ['W71'] },
      { node: 'score', check: 'Your quality threshold', text: 'For each language pair, have a reviewer score a sample against approved translations. Set a separate acceptance threshold so one pair cannot hide errors in another.', refs: ['I1'] },
      { node: 'model', check: 'Scored on the same sample', text: 'Optional, a separate route: a Foundry model prompted with the glossary is a different API from Document Translation. Score both routes on the same reviewed sample, and use the model route only where it scores better.', refs: ['W70', 'N1', 'I1'] },
      { node: 'route', check: 'Low scores to people', text: 'Your process: output below the threshold, and anything customer-facing, goes to a human translator.', refs: ['P4'] },
    ],
    ['Submitting first and fixing terms afterwards, when the glossary belongs in the initial request.', 'Testing glossary terms only in their exact casing; partial-sentence matches are case-sensitive.', 'Blending the Document Translation and model-prompt routes into one score instead of scoring each on the same reviewed sample.', 'Building an agent for real-time chat translation, which is an integration, not an agent.'],
  )],
  'employee-assistant': [flow(
    'uc-employee',
    'How it works',
    'One front door in the tools employees use, specialists behind it, and the employee\u2019s own permissions on every tool.',
    [['channel', 'Direct client'], ['orchestrator', 'Orchestrator'], ['specialist', 'Specialist agent'], ['ground', 'Policy grounding'], ['tools', 'MCP tools'], ['answer', 'Answer or action']],
    [
      { node: 'channel', check: 'Direct client, blueprint token', text: 'Path to test first: employees ask in the firm\u2019s own app, a direct runtime client that signs them in with Microsoft Entra ID and calls the Foundry orchestrator agent with a token for the agent blueprint; the agent endpoint uses the AgentBlueprint scheme. Add Teams, Copilot Studio or another channel only after confirming it supports the HR connection\u2019s delegation method: Azure Bot Service integrations use the Foundry audience and can\u2019t use AgentOnBehalfOfUser.', refs: ['T9', 'T10', 'T12'] },
      { node: 'orchestrator', check: 'Route', text: 'The orchestrator routes each request to a specialist agent for policies, leave or requests.', refs: ['P1'] },
      { node: 'specialist', check: 'Specialist', text: 'Each specialist has a narrow job, so it can be evaluated on its own.', refs: ['P1', 'I2'] },
      { node: 'ground', check: 'Grounding', text: 'Policy answers are grounded through Foundry IQ with query-time access control.', refs: ['M1', 'M3', 'M4'] },
      { node: 'tools', check: 'Two identities, one delegation method', text: 'The agent authenticates to the toolbox with its own identity. For the custom HR MCP server, use AgentOnBehalfOfUser. The downstream token represents both the employee and the agent acting for them. HR can deny a request even when the employee has access if the agent lacks delegated permissions. Set the exact, fully qualified scopes for that one resource on the connection. Record those permissions on the agent blueprint and complete consent before testing. Check both identities, the delegated scopes and the decision in HR authorization records. If the tool requires a separate OAuth sign-in, use an OAuth2 connection and verify that the client shows the prompt and resumes the request.', refs: ['B4', 'T2', 'T9', 'T12'] },
      { node: 'answer', check: 'Test with two employees', text: 'With the agent authorized for the action, have two fictional employees with different HR permissions run the same lookup and the same action. Expect each lookup to return only that employee\u2019s permitted records, the permitted action to succeed, and the action outside an employee\u2019s rights to be denied by the HR system; compare the end-to-end trace with the HR decision.', refs: ['T2', 'Z2'] },
    ],
    ['Assuming access to the assistant is access to the data behind it.', 'Choosing the channel before checking that it supports the delegation method the tool connection needs.', 'Using UserEntraToken for a custom MCP server, which needs AgentOnBehalfOfUser for Entra on-behalf-of access.'],
  )],
  'fine-tuned-small-models': [flow(
    'uc-finetune',
    'How it works',
    'Measure first, tune second: a frozen test set, a deployed candidate scored on the same cases, and a decision priced with hosting.',
    [['baseline', 'Frozen baseline'], ['data', 'Training data'], ['tune', 'Fine-tune'], ['testdeploy', 'Test deployment'], ['compare', 'Same cases'], ['decide', 'Priced decision']],
    [
      { node: 'baseline', check: 'Baseline frozen', text: 'Freeze a test set of the narrow task and score the base model, and the large model you would otherwise use, on it.', refs: ['I1'] },
      { node: 'data', check: 'Data kept apart', text: 'Curate labeled examples, or generate synthetic ones where real records can\u2019t leave their boundary; no training example may come from the frozen test set.', refs: ['O2', 'O3'] },
      { node: 'tune', check: 'Tuned', text: 'Fine-tune a smaller model with supervised fine-tuning, and record the training cost.', refs: ['O1', 'O2', 'S33'] },
      { node: 'testdeploy', check: 'Deployed for test', text: 'Deploy the tuned model to a deployment type it supports, for testing only (a Developer deployment has no availability or data-residency guarantees and is removed after 24 hours), and confirm it responds.', refs: ['O4', 'S33'] },
      { node: 'compare', check: 'Your paired comparison', text: 'Deploy the tuned candidate. Run it and the base model on the same frozen cases and compare both answer quality and latency before you choose.', refs: ['I1', 'W28', 'O4'] },
      { node: 'decide', check: 'Priced decision', text: 'Price training, hourly hosting and inference tokens over a stated horizon (for example 12 months) against the large-model baseline, and record the decision; only then deploy behind the same front door as your other models.', refs: ['S33', 'E1'] },
    ],
    ['Comparing on different data, or letting training examples leak into the test set.', 'Counting inference savings without the hourly hosting charge of a fine-tuned deployment.', 'Scoring the training job\u2019s metrics instead of a deployed candidate.'],
  )],
  'hands-on-enablement': [flow(
    'uc-enablement',
    'How it works',
    'A named readiness owner, a test call from every participant before the day, a sandbox build with fictional data, and a PoC with an owner and a measure.',
    [['env', 'Readiness owner'], ['check', 'Everyone tested'], ['workshop', 'Sandbox build'], ['own', 'Own use case'], ['first', 'Owned PoC']],
    [
      { node: 'env', check: 'Owner named', text: 'Your process: one named readiness owner prepares a separate sandbox the firm owns (or a temporary workshop environment, never production): subscription, the roles each person needs, model deployments with enough quota, and network access in the team\u2019s own security posture.', refs: ['A2', 'D2', 'G1'] },
      { node: 'check', check: 'Everyone can call a model', text: 'A few days before the session, every participant signs in to the portal and makes a test call to each deployment from the network they will use on the day; the owner also checks each feature against your approval policy.', refs: ['A2', 'D2'] },
      { node: 'workshop', check: 'Sandbox build', text: 'Use Agentic AI Immersion to build a sandbox agent with fictional data. Ask each participant to add a knowledge source and check a citation against the original passage.', refs: ['GH:agentic-ai-immersion', 'A6', 'R1'] },
      { node: 'own', check: 'Your first use case', text: 'Choose a task the team can test on fictional data. Record the current process and the evidence you would need to move to a pilot.', refs: ['W32', 'P6'] },
      { node: 'first', check: 'Owner and measure', text: 'Your process: close with a PoC that has a named business-owner role and one measured outcome (for example, handling time on a fictional case set), built in the team\u2019s own subscription with the workshop patterns.', refs: ['P6'] },
    ],
    ['Finding missing portal access, or a proxy rule that blocks the portal, on the day, so attendees watch instead of building.', 'Running the workshop on real customer data, or in an environment that later becomes the pilot.', 'Ending without a business owner or a measure, so the follow-up stalls.'],
  )],
  'market-intelligence-briefs': [flow(
    'uc-market',
    'How it works',
    'Three kinds of source kept apart, no client data in web queries, a writer and a checker, then the firm\u2019s own review of cited claims and figures.',
    [['request', 'Analyst request'], ['licensed', 'Licensed data'], ['internal', 'House research'], ['web', 'Public news'], ['writer', 'Writer agent'], ['checker', 'Checker agent'], ['review', 'Firm review']],
    [
      { node: 'request', check: 'Request', text: 'An analyst asks for a brief on a company, sector or risk.', refs: ['B1'] },
      { node: 'licensed', check: 'Your licensed data', text: 'Check the provider’s terms and expose approved API operations through a curated toolbox. Restrict your application to those operations for licensed data.', refs: ['B4'] },
      { node: 'internal', check: 'Internal research', text: 'House research is indexed as knowledge sources the agent can cite.', refs: ['M1', 'M2'] },
      { node: 'web', check: 'Public topic only', text: 'The agent writes the query and the grounding tool sends it to Bing. In this design, a separate research agent receives only the approved public topic. Keep client data out of its input and history. Check the queries from a fictional test before allowing web search.', refs: ['B5'] },
      { node: 'writer', check: 'Draft', text: 'A writer agent drafts the brief from the gathered evidence.', refs: ['P1'] },
      { node: 'checker', check: 'Checked', text: 'A separate checker agent compares each claim and figure with its cited source before the analyst sees the draft (maker-checker).', refs: ['P1'] },
      { node: 'review', check: 'Reviewed by the firm', text: 'Your firm\u2019s process: an analyst reviews the cited claims and figures against the house standard, every claim sourced, before the brief is released.', refs: ['Y19'] },
    ],
    ['Sending a client name or holding in a public search query.', 'Accepting \u201cgenerally accurate\u201d when the house standard is every claim sourced.', 'Treating the checker agent as the firm\u2019s review.'],
  )],
  'merchant-data-enrichment': [flow(
    'uc-merchant',
    'How it works',
    'A directory match can fail even when the name is right. Preserve the branch location, check the match against independent labels and account for every row.',
    [['terms', 'Data rights'], ['forecast', 'Cost limit'], ['search', 'Directory lookup'], ['batch', 'Match by ID'], ['delete', 'File cleanup'], ['evaluate', 'Label check']],
    [
      { node: 'terms', check: 'Authorized data', text: 'Your process starts with synthetic data or a directory licensed for bulk matching, model processing, retention and evaluation. Exclude Web IQ. A batch planned in code does not qualify as a search for an end user merely because the job deletes its files.', refs: ['U11', 'GH:batch-web-iq-search-optimization/docs/06-security-privacy-and-terms.md'] },
      { node: 'forecast', check: 'Forecast before spend', text: 'Study the sample’s plan command without running a live search. For your own directory job, estimate lookup fees, retries and model tokens. Stop in code if the forecast exceeds the approved limit.', refs: ['GH:batch-web-iq-search-optimization', 'H2'] },
      { node: 'search', check: 'Distinct inputs', text: 'Adapt the sample’s input deduplication to your licensed directory. Group identical lookup fields before the call. A different branch location means a different lookup. Save the mapping to the original rows.', refs: ['GH:batch-web-iq-search-optimization/option-2-two-stage-web-iq/WALKTHROUGH.md', 'U11'] },
      { node: 'batch', check: 'Reconcile Batch results', text: 'Submit permitted fields and matching rules without tools. Give each request a unique custom_id and join by that ID, since responses can arrive out of order. Hold conflicting or missing matches for review.', refs: ['G4', 'GH:batch-web-iq-search-optimization'] },
      { node: 'delete', check: 'Check both stores', text: 'Collect authorized predictions. Verify deletion of local working files and remote Batch input, output and error files. The sample’s 14-day file expiry is a cleanup backstop. Web IQ transient processing ends with the single LLM-initiated action and requires immediate deletion.', refs: ['GH:batch-web-iq-search-optimization/docs/06-security-privacy-and-terms.md', 'G4', 'U11'] },
      { node: 'evaluate', check: 'Independent labels', text: 'Score a held-out synthetic or separately licensed set against independently approved labels. Exclude Web IQ content, URLs and anything derived from them. Check false matches, unresolved rows and cost per accepted record before expanding the run.', refs: ['P4', 'U11'] },
    ],
    ['Merging branches because the merchant name matches.', 'Using Web IQ attribution links or search results as evaluation evidence.'],
  )],  'model-serving-foundation': [flow(
    'uc-serving',
    'How it works',
    'One front door: per-team token counters sized against the shared deployment, provisioned capacity with optional spillover, and usage records that reconcile to the bill.',
    [['app', 'Calling app'], ['gateway', 'AI gateway'], ['limit', 'Per-team counter'], ['ptu', 'Provisioned'], ['spill', 'Optional spillover'], ['usage', 'Usage to prices']],
    [
      { node: 'app', check: 'Client', text: 'Each team calls one front door instead of individual deployments.', refs: ['E3'] },
      { node: 'gateway', check: 'Gateway', text: 'An AI gateway sits in front of Foundry deployments across deployment types and regions.', refs: ['E1', 'E4', 'F1'] },
      { node: 'limit', check: 'Team limits across gateways', text: 'Each API Management gateway counts the team key separately. Split the allowance across gateways. Size all team limits against the shared deployment because counters do not reserve throughput. Concurrent requests can briefly overshoot a limit, so test two callers bursting at once and check the backend responses too.', refs: ['E2', 'S10'] },
      { node: 'ptu', check: 'Provisioned', text: 'Steady traffic lands on provisioned throughput. Priority processing is a separate option on an eligible Global Standard or US Data Zone Standard deployment, not on the provisioned one.', refs: ['G2', 'G5'] },
      { node: 'spill', check: 'Spillover, counted', text: 'Optionally, configure spillover to a standard deployment of the same model and version in the same Foundry resource. If that deployment fails too, the caller gets its error. The spillover headers appear even when the spillover fails, so count spillover attempts and successes separately.', refs: ['G3'] },
      { node: 'usage', check: 'Chargeback', text: 'Log the team at the gateway. For direct Azure OpenAI calls, verify the observed match between apim-request-id and CorrelationId in Foundry diagnostic logs. For Model Router, use response token counts. FinOps checks unmatched errors separately and reconciles costs with Cost Management before chargeback.', refs: ['GH:foundry-usage-metering', 'S47', 'N6', 'H3'] },
    ],
    ['Treating a per-team token limit as reserved capacity.', 'Expecting Priority processing on the provisioned deployment.', 'Counting every request with spillover headers as served by the standard deployment.'],
  )],
  'regulatory-reporting': [flow(
    'uc-reporting',
    'How it works',
    'Governed data and a sandboxed chart from the sample; numeric reconciliation and the sign-off are steps the firm adds.',
    [['request', 'Request'], ['data', 'Governed data'], ['draft', 'Chart and commentary'], ['numbers', 'Numeric checks'], ['eval', 'Agent evaluators'], ['signoff', 'Sign-off']],
    [
      { node: 'request', check: 'Request', text: 'A plain-language request for a metric over a period.', refs: ['GH:fsi-agentic-reporting-copilot'] },
      { node: 'data', check: 'Governed data', text: 'Agents transform and merge the source time series, reaching storage through a managed identity.', refs: ['GH:fsi-agentic-reporting-copilot', 'T5'] },
      { node: 'draft', check: 'Draft', text: 'Chart code runs in a sandbox, and commentary is drafted.', refs: ['GH:fsi-agentic-reporting-copilot'] },
      { node: 'numbers', check: 'Numbers reconciled', text: 'Your application: checks the firm adds, such as code-based custom evaluators, reconcile every figure to the source dataset, period and definition.', refs: ['I3'] },
      { node: 'eval', check: 'Agent behavior scored', text: 'Built-in agent evaluators score how the agent behaved, such as task adherence and tool use; they don\u2019t reconcile arithmetic.', refs: ['I2'] },
      { node: 'signoff', check: 'Sign-off (added by the firm)', text: 'Your process: the sample returns the output, commentary and chart preview at once and has no sign-off step; a named preparer\u2019s recorded sign-off is a process the firm adds.', refs: ['GH:fsi-agentic-reporting-copilot', 'Y19'] },
    ],
    ['Treating an evaluator score as a numeric reconciliation.'],
    'fsi-agentic-reporting-copilot',
  )],  'underwriting-intake': [flow(
    'uc-underwriting',
    'How it works',
    'Extract fields with a schema per document type. Your application reconciles the results and shows the underwriter where each value came from.',
    [['submission', 'Broker submission'], ['split', 'Split by type'], ['extract', 'Extract per schema'], ['reconcile', 'Reconcile'], ['prefill', 'Pre-fill workbench'], ['review', 'Underwriter reviews']],
    [
      { node: 'submission', check: 'Intake', text: 'A broker submission arrives as applications, schedules, loss runs and emails.', refs: ['W77'] },
      { node: 'split', check: 'Classify', text: 'Split the packet and classify each document by type.', refs: ['W77', 'M6'] },
      { node: 'extract', check: 'Confidence and source', text: 'Set estimateFieldSourceAndConfidence=true on the analyzer or estimateSourceAndConfidence=true for a field. For your selection, compare accuracy, completeness, consistency, latency and cost on the same cases.', refs: ['M6', 'W76', 'I1', 'N1'] },
      { node: 'reconcile', check: 'Your reconciliation rule', text: 'Use the extracted fields and their sources as inputs. Have your application compare values across documents and send discrepancies to the underwriter.', refs: ['W76', 'W3'] },
      { node: 'prefill', check: 'Your workbench', text: 'Have your application show the source and confidence beside each reconciled value. Leave missing or conflicting fields blank and flag them for the underwriter.', refs: ['W76', 'W3'] },
      { node: 'review', check: 'Underwriter decides', text: 'Underwriters check each field against its highlighted source and correct it, with low-confidence, blank and conflicting values first. Nothing binds automatically; the underwriter alone makes the binding decision.', refs: ['M6', 'W3'] },
    ],
    ['Routing by confidence score without turning confidence and source estimation on.', 'Treating a blank or missing field like a low score, or filling it with a guess.', 'Letting a pre-filled value flow into a binding decision without the underwriter\u2019s review.'],
  )],
};

// Diagram 19: "What you will build" on every workshop page, from the workshop's
// public README phases in order, with the pitfall FSI teams hit at each phase. A workshop not listed here uses the `flow`
// in its own front matter.
export const workshopFlows: Record<string, Flow> = {
  'agentic-ai-immersion': flow(
    'ws-immersion',
    'What you will build',
    'The workshop spans T0 through T8. For your session, use the readiness report to choose labs and track outstanding approvals.',
    [['ready', 'Readiness'], ['build', 'Agents and tools'], ['knowledge', 'Knowledge'], ['orchestrate', 'Orchestrate'], ['evaluate', 'Evaluate'], ['secure', 'Secure and govern'], ['ship', 'Ship and operate'], ['models', 'Models and multimodal'], ['own', 'Own use case']],
    [
      { node: 'ready', badge: 'T0', check: 'T0 · Readiness report', text: 'Run the read-only readiness check. Use the report to identify which modules can run. For your session, assign an owner to each gap and verify inference separately.', refs: ['GH:agentic-ai-immersion', 'A2', 'D2', 'G1', 'GH:agentic-ai-immersion/scripts/readiness/README.md'] },
      { node: 'build', badge: 'T1', check: 'T1 · First agent with a tool', text: 'A tool-using agent with Agent Framework on Foundry.', refs: ['GH:agentic-ai-immersion', 'B1'] },
      { node: 'knowledge', badge: 'T2', check: 'T2 · Cited answers', text: 'Grounding on your documents with Foundry IQ, with citations.', refs: ['GH:agentic-ai-immersion', 'M1', 'M3'] },
      { node: 'orchestrate', badge: 'T3', check: 'T3 · Workflow', text: 'A multi-agent workflow.', refs: ['GH:agentic-ai-immersion', 'P1'] },
      { node: 'evaluate', badge: 'T4', check: 'T4 · Evidence for review', text: 'Evaluate, trace and red-team before a risk review.', refs: ['GH:agentic-ai-immersion', 'I1', 'Z15', 'V12'] },
      { node: 'secure', badge: 'T5', check: 'T5 · Controls on', text: 'Guardrails, agent identities, gateway limits and egress controls.', refs: ['GH:agentic-ai-immersion', 'K3', 'D4', 'E2', 'GH:agentic-ai-immersion/website/data/modules/T5-04.json'] },
      { node: 'ship', badge: 'T6', check: 'T6 · Shipped with rollback', text: 'A hosted agent with a smoke gate and rollback, and token cost per business line.', refs: ['GH:agentic-ai-immersion', 'Z4', 'S22', 'GH:agentic-ai-immersion/website/data/modules/T6-04.json', 'GH:agentic-ai-immersion/website/data/modules/T6-05.json'] },
      { node: 'models', badge: 'T7', check: 'T7 · Models and multimodal', text: 'Compare model outputs on the same task, then explore routing, fine-tuning and voice. Record which option deserves another test.', refs: ['GH:agentic-ai-immersion', 'N1'] },
      { node: 'own', badge: 'T8', check: 'T8 · Your roadmap', text: 'Apply the workshop to your own use case. Choose what to build first and what to test before expanding it.', refs: ['GH:agentic-ai-immersion'] },
    ],
    [
      'Readiness: builders given the wrong roles or none, found on the day.',
      'Agents and tools: lab storage rules block an upload step; check the network rules first.',
      'Knowledge: indexing without permissions, then re-ingesting later.',
      'Orchestrate: adding agents before the single agent is measured.',
      'Evaluate: no golden set, so nothing to compare against.',
      'Secure and govern: showing controls outside the firm\u2019s own boundaries.',
      'Ship and operate: no operating owner named.',
      'Models and multimodal: choosing on cost before scoring the same cases.',
      'Own use case: ending on the sample instead of the firm\u2019s problem.',
    ],
    'agentic-ai-immersion',
  ),
  'foundry-claude-workshop': flow(
    'ws-claude',
    'What you will build',
    'These selected phases show how a preflight check leads to an examiner evidence pack. Use the agenda for every lab.',
    [['setup', 'Set up and verify'], ['ground', 'Ground yourself'], ['output', 'Control the output'], ['docs', 'Real documents'], ['tools', 'Tools and testing'], ['agents', 'Build agents'], ['knowledge', 'Knowledge and IQ'], ['evaluate', 'Evaluate and observe'], ['govern', 'Secure and govern'], ['cost', 'Operate and cost'], ['capstone', 'Capstone']],
    [
      { node: 'setup', badge: '', check: 'Preflight passed, terms confirmed', text: 'The preflight gate checks identity, roles, deployments and quota headroom and ends with one real model call; confirm the hosting option and terms your firm allows.', refs: ['GH:foundry-claude-workshop', 'N4', 'F6'] },
      { node: 'ground', badge: '1', check: 'Phase 1 · Keyless first call, cost known', text: 'Which Claude is running and what it costs, a first keyless Entra ID call, token counting and failure modes.', refs: ['GH:foundry-claude-workshop', 'N5', 'D1'] },
      { node: 'output', badge: '2', check: 'Phase 2 · Validated output', text: 'Prompt contracts, JSON validated against a schema with one retry, regression cases for prompt drift, and batch extraction under a budget guard.', refs: ['GH:foundry-claude-workshop'] },
      { node: 'docs', badge: '3', check: 'Phase 3 · Cited documents', text: 'Images, PDFs and native citations over filings, then thinking, streaming, prompt caching and token limits.', refs: ['GH:foundry-claude-workshop', 'N5'] },
      { node: 'tools', badge: '4', check: 'Phase 4 · Approval before action', text: 'Client tools with approval before action, tool errors and turn ceilings, then prompt injection, PII redaction and grounding evaluation.', refs: ['GH:foundry-claude-workshop', 'W72'] },
      { node: 'agents', badge: '5', check: 'Phase 5 · SDK and Foundry agents', text: 'The Claude Agent SDK with permissions, hooks and sandbox boundaries, then Claude agents in Foundry Agent Service, a toolbox and skills, and a hosted agent on a managed identity.', refs: ['GH:foundry-claude-workshop', 'B1'] },
      { node: 'knowledge', badge: '8', check: 'Phase 8 · Permission-aware, cited', text: 'Foundry IQ evidence to Claude citations, need-to-know retrieval with document ACLs, and loan and KYC evidence with confidence gates.', refs: ['GH:foundry-claude-workshop', 'M1', 'M3', 'W81'] },
      { node: 'evaluate', badge: '11', check: 'Phase 11 · Release decision', text: 'Trace and evaluate, test adversarial behavior, and prepare a held-out release decision.', refs: ['GH:foundry-claude-workshop', 'I1', 'V12'] },
      { node: 'govern', badge: '12', check: 'Phase 12 · Secure and govern', text: 'Enforce the payment approval policy outside the model and check the agent identity, approved models and gateway controls.', refs: ['GH:foundry-claude-workshop', 'Y2', 'D4', 'E1'] },
      { node: 'cost', badge: '13', check: 'Phase 13 · Operate and cost', text: 'Estimate cost per case and rehearse the fallback when quota runs out.', refs: ['GH:foundry-claude-workshop', 'H5'] },
      { node: 'capstone', badge: '14', check: 'Phase 14 · Evidence end to end', text: 'One fictional customer from onboarding to the examiner evidence pack.', refs: ['GH:foundry-claude-workshop', 'P5'] },
    ],
    [
      'Set up: some Claude features exist only on the provider\u2019s hosted service; check before the day.',
      'Ground yourself: using keys in the lab and rewiring to Entra ID later.',
      'Control the output: no regression cases, so prompt drift goes unnoticed.',
      'Real documents: asking for citations on user text returns an error; cite document or search-result blocks.',
      'Tools: approving summaries, not exact arguments.',
      'Build agents: broad agent permissions with no hooks or sandbox boundary.',
      'Knowledge: retrieval that isn\u2019t trimmed to the user\u2019s permissions.',
      'Evaluate: thresholds without a baseline.',
      'Secure and govern: checking permissions only at setup.',
      'Operate and cost: reconciling only one billing method.',
      'Capstone: slides instead of an evidence pack.',
    ],
    'foundry-claude-workshop',
  ),
  'foundry-operations-deep-dives': flow(
    'ws-operations',
    'Test how the assistant handles a change in access',
    'Run the same case with and without permission to use the statement. Check what the assistant sends for review.',
    [['evidence', 'Check access'], ['amount', 'Calculate'], ['hold', 'Revoke access'], ['review', 'Review the hold']],
    [
      { node: 'evidence', check: 'Evidence available', text: 'The analyst identifies the authoritative record and checks permission to use it.', refs: ['GH:foundry-operations-deep-dives', 'D2'] },
      { node: 'amount', check: 'Draft for review', text: 'With access confirmed, raise eligible collateral to 11. No additional collateral is needed in this example. Cite the approved statement and submit the draft for human review. Do not instruct a transfer.', refs: ['GH:foundry-operations-deep-dives'] },
      { node: 'hold', check: 'Amount withheld', text: 'Revoke access. Withhold the amount and citation, escalate to a human reviewer and require a fresh permission check before recalculating.', refs: ['GH:foundry-operations-deep-dives'] },
      { node: 'review', check: 'Decision challenged', text: 'Ask a reviewer what must change before the desk can recalculate. Keep the hold until access is confirmed.', refs: ['GH:foundry-operations-deep-dives', 'I1'] },
    ],
    ['Access: assuming an earlier lookup still grants permission.', 'Calculation: treating missing evidence as zero.', 'Hold: quoting a cached amount.', 'Review: releasing a draft without a new check.'],
    'foundry-operations-deep-dives',
  ),
  'foundry-compute-finetuning': flow(
    'ws-finetune',
    'What you will build',
    'Evaluation first, then tuning, a paired comparison and serving choices, ending in a priced decision record.',
    [['setup', 'Setup and concepts'], ['baseline', 'Frozen baseline'], ['tune', 'Tune'], ['paired', 'Paired evaluation'], ['boundary', 'Human decisions'], ['rft', 'RFT replayed'], ['serve', 'Serving choice'], ['decide', 'Priced decision']],
    [
      { node: 'setup', check: 'Ready, method understood', text: 'Roles, quota and the deployment types the labs use; when fine-tuning is worth it, and the training techniques compared (SFT, DPO, RFT, distillation).', refs: ['GH:foundry-compute-finetuning', 'A2', 'G1', 'F1', 'O1'] },
      { node: 'baseline', check: 'Baseline frozen', text: 'Evaluate first: freeze the evaluation data and measure the base model before any tuning.', refs: ['GH:foundry-compute-finetuning', 'I1'] },
      { node: 'tune', check: 'Labs 1 and 2 · Tune', text: 'Lab 1 turns documents into checked JSON records. Lab 2 assigns codes from a closed list of labels and offers an optional reinforcement fine-tuning exercise.', refs: ['GH:foundry-compute-finetuning', 'O1', 'O2'] },
      { node: 'paired', check: 'Paired comparison', text: 'Compare tuned and base on the same frozen examples, reading the paired confidence interval and what is incomplete; each team posts its before and after numbers.', refs: ['GH:foundry-compute-finetuning', 'I1', 'GH:foundry-compute-finetuning/docs/AGENDA.md'] },
      { node: 'boundary', check: 'Lab 3 · Map the decisions', text: 'Choose a workflow such as disputes or claims. For your own intake process, mark which steps need a model, which can use fixed rules and which need a human decision.', refs: ['GH:foundry-compute-finetuning', 'P1'] },
      { node: 'rft', check: 'RFT replayed from saved evidence', text: 'No RFT job runs in class: participants grade a frozen code-repair task with a unit-test grader and replay the service\u2019s saved before and after answers offline, then the facilitator demos a code-repair agent\u2019s results. The build\u2019s own training run took about 12 hours from submission to finish, which is why it is replayed.', refs: ['GH:foundry-compute-finetuning/docs/mai/mai-02-fine-tune-mai-code-with-rft.md', 'GH:foundry-compute-finetuning/docs/AGENDA.md', 'O1'] },
      { node: 'serve', check: 'Serving priced', text: 'Choose serverless, Developer (evaluation only) or managed compute, with the cost break-even.', refs: ['GH:foundry-compute-finetuning', 'F1', 'N3', 'S33'] },
      { node: 'decide', check: 'Your decision record', text: 'Use the capstone to price the decision. Include training, hosting and inference. Record your quality threshold, the comparison period and when you expect the savings to cover the cost.', refs: ['GH:foundry-compute-finetuning', 'S33'] },
    ],
    [
      'Setup: quota missing for the training or evaluation deployment.',
      'Baseline: tuning before a baseline exists.',
      'Tune: choosing the method before the failure mode is known.',
      'Paired evaluation: comparing on different data.',
      'Human decisions: letting the tuned model make the decision.',
      'RFT: planning a live reinforcement fine-tuning run inside the session.',
      'Serving: ignoring hosting cost in the payback.',
      'Decision: payback without a horizon.',
    ],
    'foundry-compute-finetuning',
  ),
};
