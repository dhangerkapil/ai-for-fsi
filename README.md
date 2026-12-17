# Microsoft AI for Financial Services

**[Open the interactive field guide](https://dhangerkapil.github.io/ai-for-fsi/)** · [Banking](https://dhangerkapil.github.io/ai-for-fsi/banking/) · [Capital Markets](https://dhangerkapil.github.io/ai-for-fsi/capital-markets/) · [Insurance](https://dhangerkapil.github.io/ai-for-fsi/insurance/)

A trade shows 10,000 shares executed and 9,900 allocated. A rule can tell you that 100 shares are missing. Can an AI assistant draft a useful handoff **without inventing the reason or changing the trade**?

This independent field guide gives Operations, Engineering and Risk a way to answer questions like that together. Open a synthetic case, change one fact and take an editable pilot brief to the next review. No account, model deployment or customer records are needed. This is not an official Microsoft publication.

![Banking case with the source records, review note and Change one fact control](docs/field-guide.png)

## Try a case

| Industry | First decision | Other cases under **Switch case** |
| --- | --- | --- |
| **Banking** | The register says 37% and the declaration says 31%. What should the analyst verify before contacting the applicant? | Posted refunds and missing units in a credit memo |
| **Capital Markets** | A block trade is short 100 shares. Is the operations message evidence of the cause? | Superseded advisor mandates and mismatched benchmark dates |
| **Insurance** | Two first-observation dates straddle renewal. What should the adjuster retrieve before asking the claimant for more? | Benefits comparisons and incomplete property schedules |

1. **Operations:** pick an industry and select **Change one fact**. Read the numbered records before accepting the note. Select an evidence ID to find the supporting line.
2. **Engineering:** open **Architecture**. Separate the deterministic check from optional drafting. Compare against the existing form or template. Use **Check the draft** to challenge an unsupported conclusion.
3. **Risk:** open **Pilot review**. Identify the reviewer, the evidence still needed and a failure that should stop the trial. Download the Markdown brief or print the handoff.

The shortest route is **industry → Change one fact → Download brief**. A shared case link preserves the selected example, not your checklist or estimates. Use `/` or `Ctrl+K` to search by task or term, such as `allocation break`, `KYC`, `FNOL` or `agent evaluation`. Save exercises in **Workshops & labs** to return to them in the same browser.

### Run a small drafting experiment

Each case includes an optional prompt for an approved Microsoft Foundry test environment and a downloadable JSONL test set. The website itself never runs a model. It switches between authored examples, not predictions. The four rows cover the original file, one changed fact, a missing source and an unavailable drafting service.

Send only `input` with the drafting instructions. Keep `reference` for independent review. When `draft_available` is false, skip inference and exercise the manual route. Count unsupported assertions, missed exceptions and time spent correcting drafts. Keep the simpler workflow if it performs as well. Four examples are a starting point for tests, not a performance estimate.

Use [Microsoft Learn for evaluation methods](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview#choose-where-to-start). The [research behind the cases](RESEARCH.md) explains why the financial decision, not the product catalog, comes first.

## Run locally

Use Node.js 24 or later with npm. From the repository root:

```sh
npm ci
npm run dev
```

Open [the local field guide](http://localhost:4321/ai-for-fsi/). Keep the `/ai-for-fsi/` base path. `npm run build` generates `dist/`; `npm run preview` serves that build. Serve the folder over HTTP rather than opening a generated page as a file.

| Command | Purpose |
| --- | --- |
| `npm run check` | Check Astro and TypeScript, including the Markdown schema. |
| `npm run build` | Generate the static site and check links, metadata, search coverage and allowed sources. |
| `npx playwright install chromium` | Install the test browser once. On Linux, include `--with-deps`. |
| `npm test` | Run browser journeys and automated accessibility checks against the built site. |
| `npm run validate` | Run checks, build and browser tests in order. |
| `npm run check:links` | Check the built site's external destinations without employee credentials. |
| `npm run sync` | Compare reviewed revisions with public source heads. This command never edits content. |

## How it works

Astro builds static case and resource pages. A React component handles the case interaction and creates downloads in the browser. Search loads a static index on demand; it never sends the query to a search service. Browser storage holds only the theme, checked items per case and saved resource IDs. Browsing still works if storage is blocked. Estimates are not stored but are included in the brief. Do not enter sensitive data.

| Change | Start here |
| --- | --- |
| Financial facts, authority and stop conditions | [Case definitions](src/data/cases.ts) |
| Case interaction, prompts, test pairs and handoffs | [Case desk](src/components/CaseDesk.tsx) and [export logic](src/lib/brief.ts) |
| A workshop, lab, guide or sample | [Markdown collection](src/content/resources) and [authoring guide](CONTRIBUTING.md) |
| Approved repositories and reviewed revisions | [Source inventory](src/data/sources.json) |
| Evidence, coverage gaps and measured results | [Release review](docs/review.md) and [mobile handoff](docs/insurance-mobile.png) |

Exercises link to related public techniques, not verified end-to-end implementations of these cases. External exercises have their own prerequisites, terms and potential charges. The guide provides no financial, legal or insurance advice, compliance determination or deployment approval.

## Publication

[Validation](.github/workflows/validate.yml) runs on pull requests and pushes to `main`. It does **not** publish the website. The [separate Pages workflow](.github/workflows/pages.yml) requires a manual run with the approved revision. See [release instructions](CONTRIBUTING.md#release-the-site) before enabling Pages. Source repository access and public website access are separate decisions.
