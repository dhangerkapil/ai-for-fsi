# Contributing to the field guide

Start with a decision a practitioner has to make. Include the source to inspect, a plausible mistake and what the person can take back to a team. If a page would still work unchanged after removing the financial task, link to the relevant Microsoft Learn section instead.

## Add one resource in the browser

1. Open [the resource directory](src/content/resources) in GitHub. Use [the settlement lab](src/content/resources/settlement-intake.md) as a template. Choose **Add file → Create new file**. Use a unique lowercase name such as `allocation-review.md`, with no subdirectory. This name becomes the permanent URL and bookmark key.
2. Copy the front matter and body, set `status: draft`, and replace the example with an original exercise. Do not copy a workshop chapter. Choose an eligible repository and a *different*, verified Markdown destination. Add `cases` to connect the new page to relevant cases in both directions.
3. Commit on a branch and open a pull request. Include the reviewed revision, destination checked without employee access, what you inspected or ran, and what remains untested. After review set `status: published` in the same file. Check the generated page, search, filters and the case's **Try the pattern** links before merging.

No catalog, search, routing or application edits are needed for an existing approved source. [GitHub's browser authoring instructions](https://docs.github.com/en/repositories/working-with-files/managing-files/creating-new-files) describe the editor and branch options.

### Front matter

| Field | Rule |
| --- | --- |
| `status` | `draft`, `published`, `archived` or `deprecated`. Only `published` is built. All entries must pass the [schema](src/content.config.ts). |
| `title`, `summary` | Name the task in at least 5 characters. Describe the deliverable in at least 25 characters. |
| `kind` | `Lab`, `Workshop`, `Sample` or `Guide`. |
| `sectors` | A nonempty list drawn from `banking`, `capital-markets`, `insurance`. Route by the work, not the employer. |
| `cases` | Optional list of matching [case IDs](src/data/cases.ts) in the selected sectors. Without it the resource links to the sector opening cases, but is not recommended on them. |
| `source`, `file` | Exact eligible key from [the inventory](src/data/sources.json) and the case-sensitive, repository-relative `.md` path. No domain, ref, query or parent segments. |
| `reviewed`, `minutes` | Actual review date as `"YYYY-MM-DD"`. Include a positive whole-minute duration only when the source documents it. |
| `topic`, `audience`, `tags` | Work area, intended reviewer and at least two useful search phrases or acronyms. |
| `needs`, `limit` | Distinguish reading saved evidence from running a service. Explain permissions, costs where applicable, and what the source cannot prove. |

In the body, describe one exact task and how to judge it. Under `## Bring back to your team` name a concrete artifact, baseline or failure test. For live exercises, include relevant setup and cleanup guidance. Never submit credentials, customer files, internal links or deployment identifiers, even in a draft.

## Review sources and cases

The inventory is the complete GitHub implementation allowlist, scoped to `dhangerkapil`. Do not discover repositories from an account, follow links to expand the list or modify upstream projects. An `exclude` entry is ineligible for publication. New repositories and changes to exclusions require explicit maintainer approval.

Run `npm run sync`. A changed revision is a request for review, not a content update. Verify public access, license, setup, exact files, results and limits. When accepting a revision, update the inventory's full 40-character commit SHA and re-review **all** resources using it. Check the live lab link and the pinned source separately. Retire obsolete pages and update their dependents together.

For a new case, use one of the three sectors and change only one source line. Specify what a rule establishes, what a draft could add, what must not happen, who decides and how a missing record or service outage is handled. Include a non-AI baseline, a measurable error and a stop condition. Cite jurisdiction-specific sources in context; obtain qualified review before publishing interpretations.

## Check a change

After `npm ci` and `npx playwright install chromium`, run `npm run validate`, then `npm run check:links`. Use `npm run preview` to inspect the build at `/ai-for-fsi/`. In PowerShell, set `$env:CAPTURE_GUIDE='1'` before `npm test` for responsive screenshots under `artifacts/`.

Verify keyboard operation, both themes, a narrow screen, the changed and reset states, the printed handoff and the downloaded files. Keep the JSONL `reference` separate from the prompt. Include a negative test for any rule or boundary you change. Automated accessibility checks do not replace review with assistive technology.

## Release the site

1. Obtain explicit site-release approval for the intended audience and exact `main` commit. Review the [evidence and gaps](docs/review.md), brand, licenses, public links and qualified content approvals. Do not change repository visibility as a shortcut.
2. A repository administrator should confirm [Pages visibility](https://docs.github.com/en/pages/getting-started-with-github-pages/changing-the-visibility-of-your-github-pages-site), set [Settings → Pages → Source to GitHub Actions](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#creating-a-custom-github-actions-workflow-to-publish-your-site) and [protect the `github-pages` environment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/control-deployments#using-environments) with a `main` restriction and required reviewers. Do this **before** the first release. The workflow does not configure audience or reviewers.
3. Choose **Actions → Publish approved field guide → Run workflow**. Select `main` and paste its approved full SHA. The workflow rejects another revision, reruns validation, checks external destinations and packages only `dist/`. The [deployment job](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages#deploying-github-pages-artifacts) alone receives Pages and identity-token write permissions.
4. Verify the returned URL, not just the run status. For an approved public release, check signed out: home, all three sector URLs, a nested case, workshops, `search-index.json`, the social image, a changed-case download and the 404 page. The configured public base is `https://dhangerkapil.github.io/ai-for-fsi/`. Do not announce it before these checks succeed.

To roll back, revert the offending change through review and run the same release process for the new approved `main` SHA. Keep the repository and the site at their approved visibility.
