---
title: Foundry Operations Deep Dives
tagline: When does a collateral desk owe nothing, and when must it withhold the answer? Rehearse the decision with fictional data before connecting to Azure.
repo: foundry-operations-deep-dives
startHere: https://dhangerkapil.github.io/foundry-operations-deep-dives/
audience: [Developers, Architects, AI leads, Risk and compliance, FinOps]
level: Mixed
duration: 15 hours of core practice, plus setup and optional advanced exercises
format: [Self-paced, Hands-on]
moduleCount: 29
tracks:
  - title: Economics and optimization
    duration: 240 min
    modules: 8
    build: A cost comparison per correct case delivered on time, including the effect of retries.
  - title: Security and governance
    duration: 240 min
    modules: 8
    build: An approval record that separates permission to register a service from permission to act on a record.
  - title: Quality and reliability
    duration: 240 min
    modules: 7
    build: A release decision that preserves the failed turn even when the average looks good.
  - title: Local inference
    duration: 180 min
    modules: 6
    build: A placement decision and a fallback for a device that starts disconnected without the required model.
prerequisites:
  subscription: No Azure subscription for browser practice or offline replay.
  roles: [No Azure roles offline. Only an authorized instructor should run a live demonstration.]
  models: [None offline. Reserve a dedicated deployment for optional live inference.]
  quota: None offline. Before a live demonstration the instructor checks quota for the selected deployment.
  cost: Leave paid options off. Offline exercises incur no Azure charges. Live inference is billable.
  cleanup: Remove downloaded worksheets and reset progress on shared devices. After live use, have the owner remove only dedicated lab resources and verify the shared environment is intact.
  tools: [Browser for cases, Python 3.11 or later for local scripts, Jupyter for notebook practice]
getStarted:
  readiness: Use only fictional records. For Python practice, both reviewers must first complete Review four AI responses independently. Each records four judgments and a release recommendation before either opens results, tests or worked examples.
  steps:
    - For browser practice rate the three collateral responses, choose Compare with worked example and open Stress test.
    - For offline replay, extract the kit. Run both commands from the root containing cases.json and the markets directory, not from inside markets.
    - Once both recommendations are recorded, run python -B -m unittest discover -v. Stop if any test fails or no tests run.
    - Run python -B quality.py candidate to reveal the result. Compare both recommendations with the failed turn and explain any disagreement. A simulation cannot verify a live deployment.
outcomes:
  - A decision record that distinguishes a verified zero from a withheld amount after access changes.
  - A replay instruction and a stop condition a second reviewer can apply without seeing your answer.
segments: [Banking, Capital Markets]
capabilities: [Evaluations, Observability, Guardrails]
pillars: [evaluation-quality, observability-operations, cost-billing, skills-enablement]
featured: true
status: current
reviewed: "2026-12-25"
commit: "2dd9fd4d2d388a5176ab96608f33df791eb57a58"
---
**Browser only, 20 minutes.** Open the [collateral case](https://dhangerkapil.github.io/foundry-operations-deep-dives/#case/margin). Rate all three options, choose **Compare with worked example**, then open **Stress test**. With access visible, raise eligible collateral to 11. Draft the zero estimate with a citation to the approved statement for human review. Do not instruct a transfer or close the case. Switch access to **Revoked** without changing the figures. Withhold both the amount and citation, escalate to a human reviewer and check permissions afresh before recalculating.

**Keep a decision record:** case, reviewer role, evidence available now, decision, stop condition and next owner. Do not copy restricted figures into the record. Have a colleague repeat both scenarios and flag any draft that reports a number after access is lost.

**Offline replay.** Download the [workshop source and notebooks on GitHub](https://github.com/dhangerkapil/foundry-operations-deep-dives). The 16 browser cases and 44 notebooks are not extra core modules. Agree that one critical failure stops release. In **Review four AI responses**, have both reviewers independently record four judgments and a release recommendation before either sees results, tests or worked examples. Only then run the checks under **Get started** and reconcile the two recommendations against the replay.
