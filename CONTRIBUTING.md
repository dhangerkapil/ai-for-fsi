# Contributing to AI for FSI

Thank you for helping. This is a public site, so every change follows three rules:

- **No names.** No customer, partner or person names except Kapil's, and no detail that could identify a firm. Field patterns are anonymized and counted, never attributed.
- **No Microsoft-internal information.** Only public sources. Every capability claim links to Microsoft Learn, and a Preview or GA label appears only where Learn states it.
- **Fictional data only** in samples and workshops. Say plainly when running something creates billable Azure resources.

Write in plain language with short sentences, no em dashes and no hype words. Say "Microsoft Foundry".

## Add or change content

Content lives in `src/content/` as Markdown (front matter plus body) or JSON. The schemas in `src/content.config.ts` are strict: an unknown or missing field fails the build.

| Collection | Folder | Notes |
| --- | --- | --- |
| Workshops | `workshops/` | Repo must be linkable in `src/data/catalog.json`. Include agenda tracks, prerequisites (subscription, roles, models, quota, cost, cleanup) and outcomes. |
| Samples | `samples/` | What it does and doesn't do, prerequisites and cost. |
| Use cases | `usecases/` | Segments, pattern, capabilities, strictly increasing maturity stages, how it is built (with Learn IDs) and what is hard (linked to a pillar). |
| Pillars | `pillars/` | Why it happens, what works, a checklist and four to six self-check questions with fixes. |
| Field patterns | `patterns/` | Anonymized: evidence is a count (`customers`, `customers-at-least`) or `qualitative`. Record IDs never reach the built site. |
| Guides, practices, writing | `guides/`, `practices/`, `writing/` | Guides need audience, checks, pitfalls and a reviewed date. |
| Glossary, FAQ, changelog | `glossary.json`, `faq.json`, `changelog.json` | Cite Learn IDs where a claim depends on them. |

Cite Microsoft Learn by ID from `src/data/learn.json`. If a cited page carries a Preview or GA label, add a `releaseScope` entry in `src/lib/content.ts` naming the capability the label covers; the build fails without it.

## Check a change

```sh
npm run validate
```

This runs `astro check`, the build with `scripts/validate.mjs` (links, inbound links and orphans, search coverage, allowed external destinations, Learn labels, dashes and confidentiality rules) and the Playwright tests with axe accessibility checks in light and dark themes. Fix every failure before asking for review. For a change to layout, styles or scripts, also run `npm run lighthouse` and `npm run check:links` and record the results in [the release review](docs/review.md). Open an issue on GitHub for anything you would like added.

## Release the site

1. Obtain explicit site-release approval for the intended audience and exact `main` commit. Review the [evidence and gaps](docs/review.md), brand, licenses, public links and qualified content approvals. Do not change repository visibility as a shortcut.
2. A repository administrator should confirm [Pages visibility](https://docs.github.com/en/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site), set [Settings → Pages → Source to GitHub Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#creating-a-custom-github-actions-workflow-to-publish-your-site) and [protect the `github-pages` environment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments#using-environments) with a `main` restriction and required reviewers. Do this **before** the first release. The workflow does not configure audience or reviewers.
3. Choose **Actions → Publish approved field guide → Run workflow**. Select `main` and paste its approved full SHA. The workflow rejects another revision, reruns validation, checks external destinations and packages only `dist/`. The [deployment job](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages#deploying-github-pages-artifacts) alone receives Pages and identity-token write permissions.
4. Verify the returned URL, not just the run status. For an approved public release, check signed out: home, Start, a workshop, a use case, a pillar page, the self-check with its Markdown download, samples, resources, `search-index.json`, the social image and the 404 page. The configured public base is `https://dhangerkapil.github.io/ai-for-fsi/`. Do not announce it before these checks succeed.

To roll back, revert the offending change through review and run the same release process for the new approved `main` SHA. Keep the repository and the site at their approved visibility.

