# AI for FSI v2: release review

This page records how the v2 site was checked, what it covers and what is still open. It is updated at each review gate.

## Coverage at the final gate

| Area | Count |
| --- | --- |
| Pages built | 56: 55 content pages (55 `index.html` files, matching the 55 sitemap URLs) plus the 404 page |
| Workshops and samples | 3 workshops and 9 samples, each linking its public repository |
| Use cases | 15 across Banking, Payments, Capital Markets, Insurance and Wealth & Asset Management |
| Production pillars | 14, each with a checklist and self-check questions |
| Anonymized field patterns | 52 |
| Field guides | 12 |
| Practices | 14, with five release checks and seven evidence gates |
| Microsoft sources cited | computed on the home page from every rendered citation |

## How it is checked

- `astro check`: 0 errors, 0 warnings.
- `scripts/validate.mjs` on every build: internal links and anchors, inbound links (no orphan pages), search coverage of every page, an allowlist of external destinations, Preview and GA labels scoped to the capability Learn names, no em dashes, and no field-record IDs in the built site.
- Playwright tests: axe accessibility checks (WCAG 2.2 AA tags) on every top-level page in light and dark themes, plus journeys for search, navigation, tabs, filters kept in the address, the readiness self-check and its Markdown export, the release checks and the workshop pages.
- A confidentiality scan over `src`, `public`, `docs`, `README.md`, `CONTRIBUTING.md` and `dist`: 0 high-severity name or person hits. Remaining term hits are reviewed false positives (for example "internal knowledge" in practice text, and the word "Regions").
- Copy edit for the voice rules: no em or en dashes and no hype words in `src`, `docs`, `README.md` or `CONTRIBUTING.md`; `scripts/validate.mjs` also fails the build on an em dash in the built site.
- Screenshots of every top-level page plus a workshop, a use case and a guide at 1440, 768 and 375 px, light and dark, reviewed before each gate (`CAPTURE_GUIDE=1 npm test`). The capture waits for every image in the page to decode and paint before it saves.
- Reflow (WCAG 1.4.10): a Playwright test loads every top-level page at 320 px with the default text size and fails if the page scrolls sideways. Grids that size their columns with `auto-fit` cap the minimum column width at the container width.

## Lighthouse (final gate)

`npm run lighthouse` runs Lighthouse 13.8 (mobile form factor, default throttling) against the local preview of `dist/`, three runs per page, keeping the best performance run. Targets: Performance at least 95, Accessibility 100, Best practices at least 95, SEO at least 95, LCP under 2.0 s and CLS under 0.05.

Latest run (job J31), on the final build: all eight pages meet every target. Home meets the performance target exactly, at 95 (best of three), so it has no margin. The run used an OS-assigned port, while another server held port 4568 to show that the runner audits only the preview it started.

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
| --- | --- | --- | --- | --- | --- | --- |
| Home | 95 | 100 | 100 | 100 | 0.91 s | 0 |
| Start here | 97 | 100 | 100 | 100 | 0.99 s | 0 |
| Workshops | 100 | 100 | 100 | 100 | 0.76 s | 0 |
| Workshop: Agentic AI Immersion | 98 | 100 | 100 | 100 | 0.76 s | 0 |
| Production | 99 | 100 | 100 | 100 | 0.91 s | 0 |
| Pillar: Governance, risk and compliance | 98 | 100 | 100 | 100 | 0.76 s | 0 |
| Use cases | 100 | 100 | 100 | 100 | 0.84 s | 0 |
| Samples | 99 | 100 | 100 | 100 | 0.76 s | 0 |

J31 is the first run in which every target was met on all eight pages. The earlier record:

- The first final-gate run, with the navigation link reading "Start", met every target on one page of eight. Home scored performance 99, but SEO scored 91 to 92 on seven pages (see below).
- After the link was renamed, two runs each met every target on seven pages of eight. Home scored performance 92 and then 93, from total blocking time.
- An earlier comparison set four runs of the draft-gate build (home 87 to 90, total blocking time 390 to 540 ms) against the final build's separate best-of-three. The two builds were not measured under the same load, so the comparison does not separate page changes from machine load. An attempt to run both builds in one sitting failed for the final build and was not repeated.

Home's blocking time is style and layout, not script: about 14 ms of its main-thread time is script execution. The page loads 25 KB over four requests and has about 830 elements. A load trace at 4x CPU slowdown shows one first layout of about 120 to 360 ms, varying from run to run, for 365 layout objects. A full restyle and layout after load takes only 10 to 25 ms. Trials that removed text wrapping, hyphenation, font features, the hero diagram, the entrance animations or the header backdrop blur gave no consistent gain.

REJECTED: `content-visibility: auto` on the home sections below the first screen. It raised home performance to 100 in a full run, but Lighthouse accessibility fell to 92. axe measured contrast and target size on sections the browser had not laid out yet, and reported a background colour and target overlaps that a reader never sees. Even as a tool artifact, it fails the accessibility target of 100, so the change was reverted.

Apart from the header breakpoint, home has not changed since the runs that scored 92 and 93, so the 95 in J31 is run-to-run variance, not a page fix. Home's performance sits at the threshold and can fall below it on a busy machine. Rerun `npm run lighthouse` on the release candidate and record it here. If home misses 95, a lighter home page is the remaining route.

The first final-gate run scored SEO 91 to 92 on seven pages because the main navigation link read "Start", which Lighthouse treats as non-descriptive link text. It now reads "Start here". Performance varies by several points between runs on a busy machine, which is why the script keeps the best of three.

The longer label made "Start here" and "Use cases" wrap onto two lines between about 1040 and 1200 px, and the header overflowed by a few pixels just above 1040 px. The main navigation links no longer wrap. The header switches to the menu button at 85em and below: 1360 px at the default 16 px text size and 1700 px at 20 px (78em fitted Windows fonts, but with WCAG text spacing the full header needed about 60 px more on the Linux fonts the CI runner uses, and up to 1350 px with a wide font such as Verdana). Because the breakpoint is set in em, it moves with the user's text size. The subtitle under the site name hides at 34em and below (544 px at 16 px text), and at 26em and below the site name can shorten so the controls stay on screen with very large text. The Search shortcut badge never wraps. A width sweep from 375 to 1440 px shows one line of links and no horizontal overflow. Playwright checks 375, 480 and 481 px, the breakpoint, one pixel above it and a wide viewport at 16, 20 and 24 px text, each with and without WCAG 1.4.12 text spacing (line height 1.5, letter spacing 0.12em and word spacing 0.16em, the spacing that affects a single-line header). At each of those widths the menu button shows exactly at and below the breakpoint, there is no horizontal scroll, the shortcut badge stays on one line, and Search, the theme toggle and the menu button sit inside the viewport, as does the last navigation link wherever the links show.

## Accessibility (final gate)

axe-core 4.14 through Playwright, with the WCAG 2.0, 2.1 and 2.2 A and AA rule tags, on all 11 top-level pages in light and dark themes (22 checks): 0 violations. The mobile menu test runs axe twice, once while the menu is open with its eight links visible and once after Escape closes it: 0 violations both times. Keyboard-only tests reach each control with Tab and operate it with the keyboard alone: the theme toggle (Enter and Space), the use-case filters (Space to toggle, Enter on Reset), the self-check (Enter opens a pillar, Space and arrow keys answer) and the workshop chooser (Space and arrow keys in each group), checking the resulting state and where focus lands. Other keyboard tests cover the search shortcuts and Enter, tabs with arrow keys, Home and End, Escape closing the mobile menu with focus returned to Menu, and closing Search from the open menu with Escape or the Close button, which returns focus to Menu. Other tests of filters, the self-check and the chooser use pointer actions and check function, not keyboard access. No pass with an actual screen reader (NVDA, JAWS, VoiceOver or Narrator) has been done. That check is still outstanding and must be done before release. The full suite passes: 159 Playwright tests, including the screenshot capture.

## External link check (final gate)

`npm run check:links` requests every external destination in the built site anonymously. Every destination resolves except one: `https://github.com/dhangerkapil/agentic-commerce` returned 404 to anonymous requests at the time of this check. The release does not go ahead until this check passes with no exceptions.

## Decisions

- REJECTED: naming firms or quoting a single firm's incident in field patterns, because the site is public. Patterns carry counts or a qualitative basis instead.
- REJECTED: links inside the architecture SVG, because links inside an image role are hidden from screen readers. A list of links under the diagram gives the same layers.

## Known gaps

- Many Microsoft Learn product pages carry no single Preview or GA label, so those citations show no label (the build warns; `--strict-learn` would fail).
- Two example tables in the field guides are the maintainer's examples, not product requirements, and say so next to the table: the field weights in "Evaluate document-processing pipelines" and the control-coverage matrix in "Layer controls for agents".
- The reference architecture is Kapil's synthesis, not an official Microsoft reference architecture; the page says so and links the official Architecture Center pages.
