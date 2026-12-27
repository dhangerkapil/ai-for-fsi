# Contributing to AI for FSI

Thank you for helping. This is a public site, so every change follows three rules:

- **No names.** No customer, partner or person names except Kapil's, and no detail that could identify a firm. Lessons from FSI teams are anonymized and counted, never attributed.
- **No Microsoft-internal information.** Only public sources. Every capability claim links to Microsoft Learn. The site shows no release-status label or note (Preview, GA, or similar); describe what a feature does and where it is scoped, and let readers check Learn for current availability.
- **Fictional data only** in samples and workshops. Say plainly when running something creates billable Azure resources.

Write in plain language with short sentences, no em dashes and no hype words. Say "Microsoft Foundry".

## Add or change content

Content lives in `src/content/` as Markdown (front matter plus body) or JSON. The schemas in `src/content.config.ts` are strict: an unknown or missing field fails the build.

| Collection | Folder | Notes |
| --- | --- | --- |
| Workshops | `workshops/` | Repo must be linkable in `src/data/catalog.json`. Include agenda tracks, prerequisites (subscription, roles, models, quota, cost, cleanup) and outcomes. |
| Samples | `samples/` | Include scope, exclusions, prerequisites and cost. Keep the card ID `sample-<id>` stable: `use-cases/#sample-<id>` opens the details and focuses the summary. `/samples/` redirects to the same section. |
| Use cases | `usecases/` | Segments, pattern, capabilities, strictly increasing maturity stages, how it is built (with Learn IDs) and what is hard (linked to a pillar). |
| Pillars | `pillars/` | Why it happens, what works, a checklist and four to six self-check questions with fixes. |
| Lessons from FSI teams | `patterns/` | Anonymized: evidence is a count (`customers`, `customers-at-least`) or `qualitative`. Record IDs never reach the built site. |
| Security, Governance and FinOps topics | `security/`, `governance/`, `finops/` | MDX topic pages under `/production/security/`, `/production/governance/` and `/finops/`. Lead with lessons, decisions and ordered steps with owners and verification; cite every product fact from `src/data/learn.json`. |
| Guides, practices, writing | `guides/`, `practices/`, `writing/` | Guides need audience, checks, pitfalls and a reviewed date. |
| Glossary, FAQ, changelog | `glossary.json`, `faq.json`, `changelog.json` | Cite Learn IDs where a claim depends on them. |

Every use case and workshop page shows a "How it works" diagram, and the build fails without one. A new use case or workshop puts it in a `flow` block in its own front matter, so the entry stays one file. The schema in `src/lib/flow-schema.ts` checks it:

- `id` (lowercase, hyphenated), `title`, `caption` (20 or more characters), and `nodes` (two or more, each with an `id` and a short `label`).
- `steps`: four or more, each with a `node`, a short `check` label, `text`, and `refs` citing a Learn ID from `src/data/learn.json` or `GH:<repo>[/path]` for a repository in `src/data/catalog.json`.
- Optional: `at: [column, row]` on every node (columns 0 to 4) to lay out a grid, `paths` (lists of node IDs; by default one path joins the nodes in order), `groups`, `source` and `mistakes`.

`tests/fixtures/usecases/contribution-check.md` is a complete example. Flows already in `src/data/flows/usecases.ts` (paired paths with an intro) take precedence over front matter; you don't need to edit that file to add an entry.

Cite Microsoft Learn by ID from `src/data/learn.json`. In a use case's Markdown body, put `[cite:X13]` (or `[cite:I3, J1]`) right after the claim; it renders as a numbered citation from the page's References list. Don't write release status into content: `scripts/validate.mjs` fails the build on status labels and notes in any built page or the search index, with a per-page allowlist for quoted text that needs one.

## Check a change

```sh
npm run validate
node tests/contribution.check.mjs           # the flow schema accepts the example and rejects broken flows
node tests/contribution.check.mjs --build   # adds the example as a new use case, builds, validates, then removes it
```

This runs `astro check`, the build with `scripts/validate.mjs` (links, inbound links and orphans, search coverage, allowed external destinations, no release-status labels, dashes and confidentiality rules) and the Playwright tests with axe accessibility checks in light and dark themes. Fix every failure before asking for review. For a change to layout, styles or scripts, also run `npm run lighthouse` and `npm run check:links` and record the results in [the release review](docs/review.md). Open an issue on GitHub for anything you would like added.

## Release the site

1. Obtain explicit site-release approval for the intended audience and exact `main` commit. Review the [evidence and gaps](docs/review.md), brand, licenses, public links and qualified content approvals. Do not change repository visibility as a shortcut.
2. A repository administrator should confirm [Pages visibility](https://docs.github.com/en/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site), set [Settings → Pages → Source to GitHub Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#creating-a-custom-github-actions-workflow-to-publish-your-site) and [protect the `github-pages` environment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments#using-environments) with a `main` restriction and required reviewers. Do this **before** the first release. The workflow does not configure audience or reviewers.
3. Run the [Pages workflow](.github/workflows/pages.yml) from **Actions** with **Run workflow**. Select `main` and paste its approved full SHA. The workflow rejects another revision, reruns validation, checks external destinations and packages only `dist/`. The [deployment job](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages#deploying-github-pages-artifacts) alone receives Pages and identity-token write permissions.
4. Verify the returned URL, not just the run status. For an approved public release, check signed out: home, Start here, a workshop, Use cases with its samples section and the `/samples/` redirect, Security, Governance with the review pack, a pillar page, the readiness self-check with its Markdown download, FinOps with its self-check, Resources, `search-index.json`, the social image and the 404 page. The configured public base is `https://dhangerkapil.github.io/ai-for-fsi/`. Do not announce it before these checks succeed.

To roll back, revert the offending change through review and run the same release process for the new approved `main` SHA. Keep the repository and the site at their approved visibility.

