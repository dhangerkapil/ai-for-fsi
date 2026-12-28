# AI for FSI

**[Open the site](https://dhangerkapil.github.io/ai-for-fsi/)** · [Start here](https://dhangerkapil.github.io/ai-for-fsi/start/) · [Workshops](https://dhangerkapil.github.io/ai-for-fsi/workshops/) · [Production readiness](https://dhangerkapil.github.io/ai-for-fsi/production/) · [FinOps](https://dhangerkapil.github.io/ai-for-fsi/finops/)

Microsoft Foundry for financial services: banks, payments companies, capital markets firms and insurers. It brings together hands-on workshops, working samples, use cases by line of business and guidance proven with FSI teams for getting AI agents from pilot to production.

An independent community resource maintained by Kapil Dhanger. It is not official Microsoft documentation. Samples use fictional customer data. Nothing here is financial, legal or compliance advice.

## What is on the site

| Section | What it gives you |
| --- | --- |
| Start here | The building blocks of Microsoft Foundry, five ordered steps from kickoff to pilot in two lanes (builders; platform and risk), the decisions with long lead times with who owns each and the milestone it must be made by, and a chooser that suggests a starting workshop or sample for your role, goal and format. |
| Workshops | Agendas, prerequisites and outcomes. [Foundry Operations Deep Dives](https://dhangerkapil.github.io/foundry-operations-deep-dives/) offers browser cases and [offline replay](https://github.com/dhangerkapil/foundry-operations-deep-dives). Live Azure labs can incur charges. |
| Use cases | Filter by line of business, pattern, capability, maturity stage or working sample. Jump to a sample to compare scope, prerequisites and cost before you start. Direct links open the chosen sample, including old `/samples/` links. |
| Production readiness | Security (identity, networking, data protection, guardrails, tools and actions, threats), governance, risk and compliance (model risk, policy and protection, compliance evidence and a review pack), then the remaining production pillars built from anonymized lessons from FSI teams, a readiness self-check, practices with release checks, and a reference architecture. |
| FinOps | [Calculate cost per accepted case](https://dhangerkapil.github.io/ai-for-fsi/finops/#unit-cost), compare model savings with human review costs and split a shared bill. Includes billing, commitments, cost controls and a maturity self-check. |
| Resources | Microsoft Learn paths for six roles (architects, developers, data scientists, risk and compliance, FinOps and leaders), current certification guidance, a glossary and an FAQ. |

Pages show running flow diagrams for the main designs, with each numbered step cited, and every content page ends with References and a Go deeper list drawn from official Microsoft documentation, Architecture Center pages, training, blogs and samples.

Every capability links to its Microsoft Learn page and shows no release-status label: Learn is the source for current availability, and the footer says so. Lessons from FSI teams are anonymized: no customer, partner or person is named.

The site has no server-side code, analytics or forms that submit data; search loads its index from the same site. The readiness self-check, FinOps self-check, review pack and release checks save answers in local storage; the self-checks and the Start chooser put answers in the page address after the #, which browsers do not send to the web server. The filters on Use cases put the selected filters in the query string (after the ?), and a ?theme= value is read if a link carries one, so those values are part of the address requested from GitHub Pages when you reload or share that link.

## Run locally

Use Node.js 24 or later with npm. From the repository root:

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:4321/ai-for-fsi/). Keep the `/ai-for-fsi/` base path.

| Command | Purpose |
| --- | --- |
| `npm run check` | Check Astro and TypeScript, including the strict content schemas. |
| `npm run build` | Generate the static site, then run `scripts/validate.mjs`: links, metadata, search coverage, allowed external destinations, no release-status labels and confidentiality rules. |
| `npx playwright install chromium` | Install the test browser once. On Linux, add `--with-deps`. |
| `npm test` | Run browser journeys and axe accessibility checks (light and dark) against the built site. |
| `npm run validate` | Run check, build and tests in order. |
| `npm run check:links` | Check the built site's external destinations. |
| `npm run lighthouse` | Run Lighthouse (mobile) on thirteen key pages of the built site (redirect pages are covered by the Playwright tests) against the targets in the [release review](docs/review.md) and write `artifacts/lighthouse-summary.json`. Set `LIGHTHOUSE_PAGES` (for example `use-cases/,finops/`) to rerun some of them. |
| `node scripts/sync-data.mjs` | Refresh `src/data/catalog.json`, `src/data/learn.json` and `src/data/godeeper.json` from the maintainer's source files. |

## How it works

Astro 7 builds static pages from Markdown and JSON content collections in `src/content/`, validated by strict schemas in `src/content.config.ts`. Taxonomy (segments, capabilities, pillars, stages) lives in `src/data/taxonomy.ts`. Microsoft Learn sources live in `src/data/learn.json`, and pages cite them by ID so every link and label comes from one place. Every count on the site is computed from the collections in `src/lib/content.ts`, never typed by hand.

| Change | Start here |
| --- | --- |
| A workshop, sample, use case, pillar, Security, Governance or FinOps topic, lesson from FSI teams, implementation guide or practice | [Content collections](src/content) and the [authoring guide](CONTRIBUTING.md) |
| Glossary, FAQ or changelog | `src/content/glossary.json`, `faq.json`, `changelog.json` |
| Microsoft sources and Go deeper lists | `src/data/learn.json` and `src/data/godeeper.json`, generated by `scripts/sync-data.mjs` from the maintainer's source files |
| Running flow diagrams | `src/data/flows/`, rendered by `src/components/FlowDiagram.astro` |
| Review evidence and known gaps | [Release review](docs/review.md) |

## Publication

[Validation](.github/workflows/validate.yml) runs on pull requests and pushes to `main`. It does **not** publish the site. The [Pages workflow](.github/workflows/pages.yml) needs a manual run with the approved commit. See [release instructions](CONTRIBUTING.md#release-the-site).
