---
title: Foundry Operations Deep Dives
tagline: Test who can see an AI response, compare costs per correctly completed case and decide which failures should block a release. Start with fictional data.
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
    - In the browser, rate three responses and choose Compare with worked example. Open Stress test to see how a permission change affects the answer.
    - For offline replay, extract the kit. Run both commands from the root containing cases.json and the markets directory, not from inside markets.
    - Once both recommendations are recorded, run python -B -m unittest discover -v. Stop if any test fails or no tests run.
    - Run python -B quality.py candidate to reveal the result. Compare both recommendations with the failed turn and explain any disagreement. A simulation cannot verify a live deployment.
outcomes:
  - A decision record showing what the assistant may share, when it must stop and who reviews the case.
  - A replay instruction and a stop condition a second reviewer can apply without seeing your answer.
segments: [Banking, Capital Markets]
capabilities: [Evaluations, Observability, Guardrails]
pillars: [evaluation-quality, observability-operations, cost-billing, skills-enablement]
featured: true
status: current
reviewed: "2026-12-25"
commit: "2dd9fd4d2d388a5176ab96608f33df791eb57a58"
---
**Test a permission change in your browser (20 minutes).** In the fictional [collateral case](https://dhangerkapil.github.io/foundry-operations-deep-dives/#case/margin), an assistant helps an analyst estimate how much additional collateral is needed. Rate all three responses, choose **Compare with worked example**, then open **Stress test**.

1. **With access:** Raise eligible collateral to 11. The approved statement now supports an estimate of no additional collateral. Cite the statement and send the draft for human review. Do not instruct a transfer or close the case.
2. **After access changes:** Switch access to **Revoked** without changing the figures. The assistant can no longer use the statement. Omit the amount and citation, refer the case to a human reviewer and recheck permissions before recalculating.

**Keep a decision record:** case, reviewer role, evidence available now, decision, stop condition and next owner. Do not copy restricted figures into the record. Have a colleague repeat both scenarios and flag any draft that reports a number after access is lost.

**Offline replay.** Download the [workshop source and notebooks on GitHub](https://github.com/dhangerkapil/foundry-operations-deep-dives). The 16 browser cases and 44 notebooks are not extra core modules. Agree that one critical failure stops release. In **Review four AI responses**, have both reviewers independently record four judgments and a release recommendation before either sees results, tests or worked examples. Only then run the checks under **Get started** and reconcile the two recommendations against the replay.
