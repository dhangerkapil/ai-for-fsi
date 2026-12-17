# Field guide release review

**17 December 2026 · local static build.** These observations concern the guide, not a deployed service or a trial at a financial institution. [Research, primary references and proposed practitioner study](../RESEARCH.md).

## Decision coverage

| Workflow | Evidence changed | Withheld action | Reviewer |
| --- | --- | --- | --- |
| Banking / onboarding | Share register 31% to 37% | Selecting an authoritative figure or clearing the account | KYC analyst |
| Banking / card dispute | Pending to posted | A second credit or automatic closure | Disputes specialist |
| Banking / credit memo | Revenue scale missing | Inferring a multiplier or making a credit decision | Credit analyst |
| Capital Markets / allocations | Fund B 4,000 to 3,900 | Assigning cause or changing a trade | Trade Support |
| Capital Markets / wealth | Signed mandate v3 to v4 | Inferring which restrictions changed | Relationship advisor |
| Capital Markets / funds | Benchmark dated May instead of June | Reporting an invalid relative return | Performance analyst |
| Insurance / claims | First observation before renewal | Deciding coverage or payment | Claims adjuster |
| Insurance / benefits | Per employee to per member | Claiming savings for unlike populations | Benefits analyst |
| Insurance / underwriting | 11 distinct sites against 12 declared | Inventing the missing property or binding risk | Underwriting assistant |

[Case definitions](../src/data/cases.ts) contain the original and changed expectations, stop conditions and baseline for each case. None is a directly tested end-to-end implementation.

## Where Microsoft Foundry fits

Use the [capability map](https://learn.microsoft.com/en-us/azure/foundry/concepts/capabilities#start-with-your-goal) for product selection. The table maps a proposed test to reviewed material, not to a claim that a deployed capability was exercised here.

| Customer question | Starting material | Evidence still needed |
| --- | --- | --- |
| Can we extract the right field and cite it? | [Structured extraction](../src/content/resources/structured-extraction.md), [grounded review](../src/content/resources/evidence-review.md) | Source-level accuracy, omissions and denied-access behavior on authorized test records |
| Can an agent hand work back to a person? | [Payment decisions](../src/content/resources/payments-review.md), [advisor checkpoints](../src/content/resources/advisor-handoff.md) | Authority boundaries, recovery after an interruption and a replay without duplicate action |
| Is a model change worth the effort? | [Scorecards](../src/content/resources/evidence-scorecards.md), [sampling](../src/content/resources/quality-sampling.md), [Foundry evaluation](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview) | A held-out comparison against the existing template, grouped by critical failure type |
| What is the cost of a reviewed output? | [Usage metering](../src/content/resources/usage-metering.md) | Attributable usage, rework and accepted-case counts; reviewer minutes are not total cost |
| Is a pilot justified? | [Workload testing](https://learn.microsoft.com/en-us/azure/well-architected/ai/test), [broader assessment](https://learn.microsoft.com/en-us/azure/well-architected/ai/assessment) | Institution-specific approval, monitoring, data rights, recovery and decision thresholds |

**Rejected: an autonomous reconciliation agent.** Subtraction is sufficient for the quantity check. A generated handoff has to improve on a prefilled exception ticket without adding unsupported facts. The same standard applies across industries.

## Implementation sources and gaps

The [inventory](../src/data/sources.json) pins 11 approved repositories. Nine contribute to [13 resource pages](../src/content/resources). `agentic-ai-immersion` is excluded pending setup and claims-boundary review. `agentic-commerce` is excluded pending resolution of missing infrastructure templates. These exclusions are not catalog entries.

The four lab links open participant exercises. Their public pages can move independently of the reviewed source snapshots. Reading lab results is not reproducing them. There is no live model, complete commerce checkout, enterprise knowledge-agent deployment, capacity planner or blanket readiness score here.

The most valuable missing exercises are a permission-aware ownership-file comparison, an allocation handoff tested against a prefilled ticket, and claims intake with competing policy versions. Before adding them, obtain reviewed evidence for withheld actions and manual fallback. Do not substitute a generic product tour.

## Observations

The original local build produced 26 HTML pages, including the custom 404. A clean npm install completed. Anonymous checks reached 26 external destinations, and the referenced lab and Learn section anchors were present. Source freshness checks matched the 11 reviewed revisions on the review date.

The personal Pages build checks 28 external destinations, including this repository, its research and the [GitHub Pages data collection notice](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection). The four workshop labs share the host but sit outside `/ai-for-fsi/`.

The [browser suite](../tests/guide.spec.ts) covers all nine changed cases, exports, recovery from blocked storage or a failed search request, filtering, saved resources, keyboard navigation, print and automated accessibility checks. Visual review included light and dark layouts at 375, 768, 1440 and 1920 CSS pixels and a short laptop viewport. See [desktop](field-guide.png) and [mobile](insurance-mobile.png).

In an isolated copy, adding one prepared Markdown file updated the catalog, both search surfaces, filters, detail and reciprocal case links without a code edit. This measured the publication path, not a contributor's writing or review time. Unapproved and excluded sources and a cross-industry case mismatch were rejected. A 500-resource fixture built 513 HTML pages. Filter and search checks located the exact numbered entry; draft, archived and deprecated markers were absent from the text outputs. No fixtures ship.

### Mobile lab measurements

Medians of three Lighthouse 13.8.0 runs per page against a local Astro preview, Headless Chromium 156.0.8078.4 on Windows ARM64, mobile simulation, 150 ms round trip, 1,638.4 Kbps throughput and 4x CPU slowdown. Scores are out of 100.

| Page | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Layout shift |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Home | 100 | 100 | 100 | 100 | 1.133 s | 0 |
| Workshops | 100 | 100 | 100 | 100 | 0.907 s | 0.00033 |
| Insurance | 100 | 100 | 100 | 100 | 1.243 s | 0 |

These local measurements met the target scores of 90/95/95/95 and LCP below 2.5 seconds. They do not predict customer network performance, establish WCAG conformance or replace a screen-reader walkthrough. No practitioner interviews, customer adoption measures, independent model accuracy study or realized savings are represented. Public access must be checked separately after an approved release.
