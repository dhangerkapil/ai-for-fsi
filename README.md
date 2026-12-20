# AI for FSI

**[Open the site](https://dhangerkapil.github.io/ai-for-fsi/)** · [Start here](https://dhangerkapil.github.io/ai-for-fsi/start/) · [Workshops](https://dhangerkapil.github.io/ai-for-fsi/workshops/) · [Production readiness](https://dhangerkapil.github.io/ai-for-fsi/production/)

A Microsoft Foundry field hub for financial services: banks, payments companies, capital markets firms and insurers. It brings together hands-on workshops, working samples, use cases by line of business and field-tested guidance for getting AI agents from pilot to production.

An independent community resource maintained by Kapil Dhanger. It is not official Microsoft documentation. Samples use fictional customer data. Nothing here is financial, legal or compliance advice.

## What is on the site

| Section | What it gives you |
| --- | --- |
| Start | Foundry in 10 minutes, the first 30 days (with the network decision before week 1), the decisions to make early and a chooser that suggests a starting track or sample for your role, goal and time. |
| Workshops | Agendas, prerequisites, setup steps and outcomes for each hands-on workshop. Running them creates billable Azure resources. |
| Use cases | Use cases by segment, pattern, capability and maturity stage, each with how it is built, what is hard and where to start. |
| Production readiness | Fourteen pillars built from anonymized field patterns, a readiness self-check, the 14 practices and five release checks from Kapil's posts on the Microsoft Foundry blog, and a reference architecture. |
| Samples | Working code with what each sample does and doesn't do, prerequisites and cost, and an image from the repository where one is suitable. |
| Resources | Microsoft Learn paths for six roles (architects, developers, data scientists, risk and compliance, FinOps and leaders), current certification guidance with the AI-102 retirement date, a glossary and an FAQ. |

Every capability links to its Microsoft Learn page and is labelled Preview or GA only where Learn says so. Field patterns are anonymized: no customer, partner or person is named.

The site has no server-side code, analytics or forms that submit data; search loads its index from the same site. The self-check and release checks save answers in local storage; the self-check and the Start chooser put answers in the page address after the #, which browsers do not send to the web server. The filters on Samples and Use cases put the selected filters in the query string (after the ?), and a ?theme= value is read if a link carries one, so those values are part of the address requested from GitHub Pages when you reload or share that link.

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
| `npm run build` | Generate the static site, then run `scripts/validate.mjs`: links, metadata, search coverage, allowed external destinations, Learn labels and confidentiality rules. |
| `npx playwright install chromium` | Install the test browser once. On Linux, add `--with-deps`. |
| `npm test` | Run browser journeys and axe accessibility checks (light and dark) against the built site. |
| `npm run validate` | Run check, build and tests in order. |
| `npm run check:links` | Check the built site's external destinations. |
| `npm run lighthouse` | Run Lighthouse (mobile) on eight key pages of the built site against the targets in the [release review](docs/review.md) and write `artifacts/lighthouse-summary.json`. |
| `node scripts/sync-data.mjs` | Refresh `src/data/catalog.json` and `src/data/learn.json` from the maintainer's source files. |

## How it works

Astro 7 builds static pages from Markdown and JSON content collections in `src/content/`, validated by strict schemas in `src/content.config.ts`. Taxonomy (segments, capabilities, pillars, stages) lives in `src/data/taxonomy.ts`. Microsoft Learn sources live in `src/data/learn.json`, and pages cite them by ID so every link and label comes from one place. Every count on the site is computed from the collections in `src/lib/content.ts`, never typed by hand.

| Change | Start here |
| --- | --- |
| A workshop, sample, use case, pillar, field pattern, guide or practice | [Content collections](src/content) and the [authoring guide](CONTRIBUTING.md) |
| Glossary, FAQ or changelog | `src/content/glossary.json`, `faq.json`, `changelog.json` |
| Microsoft Learn sources and their Preview or GA scope | `src/data/learn.json` and `releaseScope` in `src/lib/content.ts` |
| Review evidence and known gaps | [Release review](docs/review.md) |

## Publication

[Validation](.github/workflows/validate.yml) runs on pull requests and pushes to `main`. It does **not** publish the site. The [Pages workflow](.github/workflows/pages.yml) needs a manual run with the approved commit. See [release instructions](CONTRIBUTING.md#release-the-site).
