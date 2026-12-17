# Microsoft AI for Financial Services: what would make a customer come back?

**Product research | 16 December 2026 | Banking, Capital Markets, Insurance**

## Executive summary

Give customers **three industry doors and a real piece of work to finish**. The strongest opening is an operational exception that a business lead, architect and risk reviewer can resolve together, rather than a catalogue of AI features: surveyed securities firms predominantly described internal use cases, insurers reported many experiments, and the UK survey identified integration and legacy systems as obstacles.[^markets-survey][^insurance-survey][^uk] Let visitors change one fact, inspect the evidence, see what should *not* be automated and leave with an editable handoff and a small test plan.[^evaluation][^trust][^benchmark] The existing workshops offer unusually useful lessons about inconclusive results and the need for human review, but do not prove that the proposed cases work at a customer.[^lab-a][^lab-b][^lab-d] The measure of success is whether someone can make a more defensible decision and reuse the brief in a meeting; no study here establishes demand for this particular website.[^benchmark][^canada]

## 1. What the evidence supports

| Observation | Product decision to test | What not to infer |
|---|---|---|
| The Bank of England/FCA survey received 196 responses, 105 complete. Integration and legacy systems were prominent constraints. Reported monitoring of user feedback exceeded monitoring of customer impact.[^uk] | Put the system of record, handoff, fallback and outcome measure beside each AI idea. | Positive feedback is not evidence of better customer outcomes. Different questions have different denominators. |
| ESMA's voluntary European securities survey included 728 respondents. Of 847 use cases, 87% were internal. Some 45% of respondents reported no use case. Smaller firms were heavily represented.[^markets-survey] | Give a newcomer a worked example without a login. Let an experienced operator go directly to an exception or evaluation lab. | Not an industry-wide adoption rate or a forecast of cost savings. |
| EIOPA surveyed 347 insurers in 2025. Of 957 examples, 64% concerned back-office work. Separately, 64% of use cases were at PoC stage. Respondents identified privacy, compliance and skills concerns.[^insurance-survey] | Start with claims evidence gathering, including what must be withheld or referred. Make the experiment and its limits explicit. | These are two different measures, not a claim that 64% of insurers deployed a claims solution. |
| A global IIF/EY panel of 65 institutions reported much more frequent measurable ROI for predictive AI than for agentic AI. Evidence was self-reported, not a controlled trial.[^iif] | Compare the proposed assistant with a form, rule or template. Give the cheaper alternative a fair chance to win. | Do not show a universal ROI figure, adoption leaderboard or claimed customer saving. |

**Opportunity:** replace the generic question "How do I get started with AI?" with "Which part of this queue is worth changing, and how would we know if it got worse?" The sources justify testing that proposition, not claiming customers already prefer it.[^uk][^markets-survey][^iif]

## 2. Exactly three industries

This is a proposed wayfinding system, not a classification of regulated entities. The FSB groups fintech by function; payments, investment management and insurance overlap in real firms. A retirement investment decision and a health-plan coverage question need different starting points.[^fsb][^benefits][^naics]

| Industry | Work a visitor can recognize | Search and cross-links |
|---|---|---|
| **Banking** | Business onboarding, ownership records, commercial lending, merchant onboarding, cards, disputes, payments, reconciliation | KYC, KYB, chargeback, PSP, payment reversal, ACH, payment fintech |
| **Capital Markets** | Allocation and post-trade exceptions, investment research, asset management, wealth advice preparation, workplace retirement investments | T+1, broker confirmation, trade break, portfolio, fund, advisor, 401(k) |
| **Insurance** | Claims, policy servicing, submissions, underwriting support, life and annuities, health and employee benefits | FNOL, endorsement, loss date, plan year, benefits comparison, InsurTech |

**Routing rule.** Home the case by the work, not by the employer's name. A bank's securities operations team should find its case under Capital Markets. A payment processor introducing embedded insurance should find that scenario under Insurance with a cross-link from Banking. A mixed benefits cost comparison can live under Insurance with an alias under workplace retirement. Risk, operations, architecture, governance, evaluation and cost are lenses across all three, never a fourth sector.[^fsb][^benefits][^naics][^pfmi]

**A concrete search test:** "settlement" without context should offer *card or funds settlement*, *securities settlement* and *claim settlement* with the industry visible. A user who types "trade break" should go directly to the securities case. Use one canonical record for each case so edits apply wherever it appears.[^pfmi][^dtcc-guide][^fos]

## 3. The three opening experiences

All cases and figures below are **proposed fictional fixtures**, not customer records, recommendations, regulatory thresholds or claims about implemented models. The common design is a source record, a single change, a visibly revised handoff and an editable takeaway.[^evaluation][^trust]

### Banking: do the ownership records agree?

**Why this task:** the US FinCEN materials distinguish identifying owners, verifying identity and relying on supplied ownership information. Reliability concerns matter. The February 2026 relief does not justify telling every bank to refresh every record at every account opening. This research found no defensible estimate of the time banks lose to this particular discrepancy.[^fincen][^relief]

**Try it:** the same owner, entity, date and type of holding appear on a certification and a supplied share register. Both say 31%. Change only the register to 37%. Report the six-percentage-point difference. Do not average the two, infer dishonesty, assume a public registry exists or decide which document controls. A more advanced variant changes an intermediary's ownership evidence from complete to missing; show why looking through the chain can no longer resolve the question.[^fincen][^kyc]

**Take away:** a reconciliation note with the two cited lines, entity/date checks, unresolved fact, proposed clarification request and named analyst role. A reviewer decides whether to request more evidence. No automated clearance, risk rating, account restriction or external message. Compare manual review with a cited draft on the same seeded files; measure correctly cited discrepancies divided by seeded discrepancies, false flags divided by all flags, and time to an accepted note.[^kyc][^evaluation]

**Next case:** payment-dispute intake. The adjacent lab separates text extraction from deterministic checks and exception routing; it is not an ownership-verification engine.[^lab-a]

### Capital Markets: can Trade Support act on this message?

**Why this task:** allocation, matching, affirmation and settlement are different steps. DTCC reported 94.55% affirmation by the cited US cutoff on 29 May 2024, up from 73% in January. A missed affirmation cutoff is not itself a failed settlement. The practical question is what to do with the remaining ambiguous exceptions, not whether AI should replace matching.[^dtcc-data][^dtcc-guide]

**Try it:** an execution shows 10,000 shares. Two allocations show 6,000 and 4,000. Change the second to 3,900. A rule calculates **100 unallocated shares**; the note "Checking the second split" does not establish the cause. The assistant may draft a sourced handoff, not change the allocation, invent an explanation or send settlement instructions. A second challenge can offer a stale correction: does it still reconcile against the latest execution?[^fix][^lab-b]

**Take away:** an exception ticket with the execution, both allocations, signed difference, facts versus unsupported causes, reviewer and next evidence needed. Compare with a prefilled deterministic template. Measure minutes to a complete handoff, claims without support per reviewed ticket, and missed breaks divided by planted breaks. Treat any proposed autonomous correction as a critical error. Do not hard-code a market deadline as universal.[^dtcc-guide][^evaluation]

### Insurance: what evidence is still missing?

**Why this task:** the UK ombudsman/FCA thematic review reports delay as the primary issue in 31,900 of 214,800 investigated insurance complaints across five financial years; it also discusses repeated requests. This is not a denominator of all claims. Australia's ASIC reviewed 150 files within a broader six-insurer study and described the need to make recorded facts accessible so consumers do not retell their story. The sample was not representative.[^fos][^asic]

**Try it:** a policy renews on 1 March. The first notice says damage was first noticed on 1 March. Change the adjuster's note to 28 February. Show both terms, an unresolved timeline and which wording or endorsement pages are missing. Do not equate first observation with date of loss or use a date alone to decide coverage. One UK ombudsman decision illustrates why correcting the term does not settle entitlement.[^fos-case][^fca-bi]

**Take away:** a dated evidence sheet and one consolidated request that excludes items already received. Separate documents to retrieve internally from information the claimant may need to supply. An adjuster resolves the date, responding policy and next communication. Compare with a checklist on repeat requests per file, missed timeline conflicts per seeded conflict, and time to a complete request. The related intake lab does not determine coverage or payment.[^asic][^lab-d]

## 4. What the customer should see

**Proposed homepage:** a short question, three named industries and a real case already open. Make the work the visual centerpiece. On a wide screen place source excerpts next to the decision; on a phone put the excerpt immediately after the related statement. A visitor should not have to complete a questionnaire or understand a product name. A simple task-first design is a hypothesis to test, not a demonstrated universal winner.[^canada][^benchmark]

1. **Read the evidence.** Show an actual synthetic record, clearly labeled, with visible dates, units and source IDs. Offer a way to inspect the evidence before revealing the suggested handoff.[^trust][^forcing]
2. **Change one fact.** Highlight precisely what changed, what remains true and what can no longer be concluded. Use keyboard-operable controls, announce the updated state, provide text in addition to color and make reset obvious.[^forcing][^benchmark]
3. **Take it to a meeting.** The same case state should drive the workflow view, build notes, risk questions, printable page and editable download. The next reader should know the decision, source, owner and unresolved issue without visiting the site.[^benchmark][^evaluation]

**REJECTED: chat-first with footnotes as proof.** An experiment with 1,626 crowdworkers found that explanations increased acceptance even of incorrect advice. A separate 199-person study found that asking people to think first could reduce overreliance but sometimes reduced reported preference. Neither study was a live financial-services deployment. Let people inspect sources, test a plausible wrong statement and challenge the output. Do not mistake confidence or a thumbs-up for correctness.[^trust][^forcing]

**REJECTED: a second Microsoft Learn.** Link to the [Foundry capability map](https://learn.microsoft.com/en-us/azure/foundry/concepts/capabilities#start-with-your-goal) for platform choices, [evaluation guidance](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview#choose-where-to-start) for running evaluations and the [Well-Architected assessment](https://learn.microsoft.com/en-us/azure/well-architected/ai/assessment) for broader workload review. Keep the financial test case, acceptable evidence, manual fallback and business error measure on this site.[^learn][^evaluation]

## 5. What the existing assets can honestly support

The most relevant material is in [dhangerkapil/foundry-compute-finetuning](https://github.com/dhangerkapil/foundry-compute-finetuning). The citations pin the public source revision. The deployed pages were accessible, but their build revision was not established. The results are the project's reports, not independently reproduced customer outcomes.[^lab-a][^lab-b][^lab-d][^checks]

| Industry | Open the relevant exercise | Boundary the site should state |
|---|---|---|
| Banking | [Dispute intake: rules and exceptions](https://dhangerkapil.github.io/foundry-compute-finetuning/labs/lab03a#4-rules-apply-the-reg-e-and-reg-z-clocks) | A dispute workflow, not a KYC engine. Separate synthetic KYC generator material does not establish real-world accuracy.[^lab-a][^kyc] |
| Capital Markets | [Settlement exception: compare instructions](https://dhangerkapil.github.io/foundry-compute-finetuning/labs/lab03b#4-rules-compare-with-the-expected-instructions) | Related to, not identical to, an allocation break. The small seven-case realistic set did not show improved ticket correctness.[^lab-b] |
| Insurance | [Claims intake: completeness and sources](https://dhangerkapil.github.io/foundry-compute-finetuning/labs/lab03d#4-read-completeness-and-source-evidence) | Intake, not policy adjudication. The reported ten-case realistic set did not establish a gain.[^lab-d] |

Other useful patterns: [dhangerkapil/decision-model-multi-agent-payments](https://github.com/dhangerkapil/decision-model-multi-agent-payments) separates policy decisions from generated text; [dhangerkapil/ai-agents-contract-review-evidence-grounded](https://github.com/dhangerkapil/ai-agents-contract-review-evidence-grounded) demonstrates a related source-linked review pattern. Both are adjacent examples, not validation of the site's fictional cases.[^payments][^contract]

**Editorial policy:** label an illustrative example, a related exercise and a directly tested implementation separately. Link to the relevant step. Record what was run, source revision, review date, dataset limitations and what was not tested. Treat document links as evidence to inspect, not permission to republish content. Never turn a synthetic improvement into a savings claim.[^checks][^evaluation]

## 6. The minimum useful download

Proposed one-page handoff: case ID and version; selected evidence and changed field; verified arithmetic or other deterministic result; unsupported or conflicting assertions; action withheld; reviewer role; one next question; comparison baseline; outcome measure with denominator; critical stop condition; source links. Provide editable and printable formats. Do not ask for customer records, actual account numbers, credentials or uploads.[^evaluation][^benchmark]

For a risk reviewer, distinguish **law**, **supervisory guidance**, **institution policy** and **design choice**. The US interagency model-risk guidance's exclusion of generative and agentic AI is not a blanket exemption. FINRA 24-09 reminds members of existing obligations rather than creating new rules. The NAIC bulletin is a model for states; check the actual jurisdiction. A case's manual hold is a proposed control, not a legal determination.[^occ][^finra][^naic]

## 7. Determine whether customers actually want it

**Proposed discovery experiment, not a published benchmark.** Run two rounds of six practitioners, four per industry in total, mixing operations, architecture and risk. Include assistive-technology users. Use synthetic files only. Compare counterbalanced, equivalent tasks using the case experience and existing source pages plus search. This small study finds failures; it cannot estimate population effects.[^benchmark][^canada]

| Task | Evidence of success | Proposed decision rule |
|---|---|---|
| Find a card dispute, a securities settlement issue, or a health vs retirement question. | Right workflow or valid alias; count wrong turns and requests for help. | Rework ambiguous labels if fewer than 70% reach an appropriate case. |
| Change one fact and explain the consequence. | Correct answer against the case key, with time and assistance logged. | Iterate below 9 of 12 unassisted successes. |
| Challenge a plausible but unsupported claim. | The visitor identifies the missing support rather than accepting a citation badge. | Redesign if fewer than 8 of 12 catch it. Any proposed unauthorized action is a stop condition. |
| Hand the brief to a colleague who did not visit. | Recipient identifies changed fact, decision boundary, owner and next action. | Iterate if fewer than 10 of 12 recipients answer at least three of four. Stop for a materially wrong export or an access blocker. |
| Revisit at weeks two and four with consent. | Ask whether the brief was used, adapted or forwarded in a real discussion without collecting the document or client details. | Six of 12 reuses is a hypothesis worth pursuing; fewer than three calls for redesign. |

Record correctness separately from confidence, time and preference. If a static template delivers equal quality faster, keep the template. If usage consists of downloads with no useful follow-through, change the handoff rather than adding more pages.[^trust][^forcing][^benchmark]

## Confidence assessment

- **High confidence:** public sources distinguish these operational tasks and the official documentation already covers general platform selection and evaluation. The cited lab results have material limitations.[^dtcc-guide][^fincen][^asic][^learn][^checks]
- **Moderate confidence:** these are promising first workflows, not a proven ranking. The capital-markets quantity change is deliberately simple; the uncertainty in the handoff is the substantive task. The banking effort gap remains unquantified. Most survey evidence is UK/European, with US examples and an Australian claims study.[^uk][^markets-survey][^fincen][^asic]
- **Unproven:** visitor preference, correct navigation of cross-industry tasks, time saved, model performance at a firm and actual reuse. The proposed three-industry structure is an owner constraint, not a regulatory taxonomy. No direct customer interviews, live customer trials or independent workshop reruns were performed in this research.[^fsb][^benchmark][^checks]

## Footnotes

[^uk]: Bank of England and FCA, [Artificial intelligence in UK financial services – 2026](https://www.bankofengland.co.uk/report/2026/artificial-intelligence-in-uk-financial-services-2026), 26 October 2026, sections 1.2, 2.2, 5.1, 6.2 and 7.3–7.4. Question denominators vary.
[^markets-survey]: ESMA, [AI adoption and trends in securities markets: EU evidence](https://www.esma.europa.eu/sites/default/files/2026-02/ESMA50-481369926-30599_TRV_Risk_Analysis_AI_adoption_and_trends_in_securities_markets.pdf), 20 February 2026, pp. 4–9, 15; [issuer overview](https://www.esma.europa.eu/press-news/hearings/webinar-ai-adoption-and-trends-securities-markets-eu-evidence).
[^insurance-survey]: EIOPA, [Generative AI Market Survey: Outlook, Use Cases and Risk Management](https://www.eiopa.europa.eu/eiopa-survey-generative-ai-shows-swift-cautious-adoption-among-europes-insurers-2026-02-02_en), 2 February 2026, [report](https://www.eiopa.europa.eu/document/download/bec886e2-dea0-4bbe-9624-d5f23f85700a_en?filename=EIOPA-BoS-25-679-GenAI-Report.pdf), sections 3.1, 3.3 and 4.3.
[^iif]: IIF/EY, [2026 Global Annual Survey Report on AI Use in Financial Services](https://www.iif.com/Publications/ID/6722/2026-IIF-EY-Global-Annual-Survey-Report-on-AI-Use-in-Financial-Services), September 2026, figures 12, 14, 21.
[^fsb]: Financial Stability Board, [Financial Stability Implications from FinTech](https://www.fsb.org/2017/06/financial-stability-implications-from-fintech/), 27 June 2017, classification by economic functions.
[^benefits]: [dhangerkapil/benefits-intelligence-agents](https://github.com/dhangerkapil/benefits-intelligence-agents), [benefits-advisor/skills/cost-analysis-methodology/SKILL.md:16–18](https://github.com/dhangerkapil/benefits-intelligence-agents/blob/265cb2a294bd88ec76500d3a0bf07b2f4498156c/benefits-advisor/skills/cost-analysis-methodology/SKILL.md#L16-L18), indexed commit `265cb2a294bd88ec76500d3a0bf07b2f4498156c`. Cost categories, not eligibility logic.
[^naics]: US Census Bureau, [2022 NAICS 525](https://www.census.gov/naics/?input=525&year=2022&details=525), employee benefit funds and related cross-references; US Department of Labor, [ERISA](https://www.dol.gov/agencies/ebsa/laws-and-regulations/laws/erisa), retirement and health plans.
[^pfmi]: BIS/CPMI-IOSCO, [Principles for financial market infrastructures](https://www.bis.org/publications/principles-financial-market-infrastructures), April 2012, payment systems, depositories and other infrastructures.
[^fincen]: FinCEN, [CDD Rule FAQs](https://www.fincen.gov/resources/statutes-and-regulations/cdd-rule-faqs), 6 May 2026 update, A.5, B.1.b, B.13–14.
[^relief]: FinCEN, [FIN-2026-R001](https://www.fincen.gov/system/files/2026-02/FinCEN-Order-CCDExceptiveRelief.pdf), 13 February 2026, opening paragraph and scope of relief.
[^dtcc-data]: DTCC, [DTCC Comments on Industry's T+1 Progress](https://www.dtcc.com/press-releases/2024/dtcc-comments-on-industrys-t1-progress), 30 May 2024, US affirmation comparison.
[^dtcc-guide]: DTCC, [Trade Affirmations: Key Questions Answered as T+1 Approaches](https://www.dtcc.com/insights/2024/trade-affirmations-key-questions-answered-as-t1-approaches), 23 April 2024, allocation timing and alternatives after cutoff.
[^fix]: FIX 4.1, [Allocation, message J](https://fix.dev/workspaces/fix-standards/specs/1000004/messages/J), allocated and executed totals; FIX 4.4 [AllocRejCode, field 88](https://fix.dev/workspaces/fix-standards/specs/1000001/fields/88), code 8.
[^fos]: Financial Ombudsman Service/FCA, [Joint Thematic Report on insurance claims handling](https://www.financial-ombudsman.org.uk/businesses/resolving-complaint/our-insight/joint-thematic-report-insurance-claims-handling-november-2026), 19 November 2026, figure 1, key learnings and casework insights.
[^asic]: ASIC, [REP 768: Navigating the storm](https://download.asic.gov.au/media/tgrozota/rep768-published-16-august-2023.pdf), 16 August 2023, pp. 10, 20, 34.
[^fos-case]: Financial Ombudsman Service, [Decision DRN-6129557](https://www.financial-ombudsman.org.uk/decision/DRN-6129557.pdf), “2024 versus 2023 policy year” and claim decline. One case, not a general interpretation.
[^fca-bi]: FCA, [Claims handling lessons learned from business interruption insurance](https://www.fca.org.uk/publications/multi-firm-reviews/claims-handling-lessons-learned-business-interruption-insurance), 4 October 2022, section 1.2, policy wording access.
[^lab-a]: [dhangerkapil/foundry-compute-finetuning](https://github.com/dhangerkapil/foundry-compute-finetuning), [docs/labs/lab03a.md:248–313](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/docs/labs/lab03a.md#L248-L313), [evidence/lab03a/README.md:31–63](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/evidence/lab03a/README.md#L31-L63).
[^kyc]: [dhangerkapil/foundry-compute-finetuning](https://github.com/dhangerkapil/foundry-compute-finetuning), [data/generators/fsi_data/round3/kyc_loan.py:158–185](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/data/generators/fsi_data/round3/kyc_loan.py#L158-L185), [evidence/round3/TIMEBOXED-RESULTS.md:27–31](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/evidence/round3/TIMEBOXED-RESULTS.md#L27-L31).
[^lab-b]: [dhangerkapil/foundry-compute-finetuning](https://github.com/dhangerkapil/foundry-compute-finetuning), [labs/lab03b_settlement/rules.py:29–82](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/labs/lab03b_settlement/rules.py#L29-L82), [evidence/lab03b/README.md:33–47](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/evidence/lab03b/README.md#L33-L47).
[^lab-d]: [dhangerkapil/foundry-compute-finetuning](https://github.com/dhangerkapil/foundry-compute-finetuning), [labs/lab03d_claims/rules.py:118–204](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/labs/lab03d_claims/rules.py#L118-L204), [evidence/lab03d/scorecard.md:118–134](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/evidence/lab03d/scorecard.md#L118-L134).
[^checks]: [dhangerkapil/foundry-compute-finetuning](https://github.com/dhangerkapil/foundry-compute-finetuning), [docs/concepts/04-reading-the-evidence.md:120–129](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/docs/concepts/04-reading-the-evidence.md#L120-L129), [evidence/CHECKS.md:516–520](https://github.com/dhangerkapil/foundry-compute-finetuning/blob/532c760a162fbd386107399f07d8f4248c52393c/evidence/CHECKS.md#L516-L520).
[^payments]: [dhangerkapil/decision-model-multi-agent-payments](https://github.com/dhangerkapil/decision-model-multi-agent-payments), [README.md:3–14](https://github.com/dhangerkapil/decision-model-multi-agent-payments/blob/b8c1dda6dac7ea3b06a0df4b693531282555a88b/README.md#L3-L14).
[^contract]: [dhangerkapil/ai-agents-contract-review-evidence-grounded](https://github.com/dhangerkapil/ai-agents-contract-review-evidence-grounded), [README.md:3–27](https://github.com/dhangerkapil/ai-agents-contract-review-evidence-grounded/blob/0addc8a09e153955e4d1c783fac20cd96ec7d6ac/README.md#L3-L27).
[^learn]: Microsoft Learn, [Foundry product and capability map](https://learn.microsoft.com/en-us/azure/foundry/concepts/capabilities#start-with-your-goal), [capability reference](https://learn.microsoft.com/en-us/azure/foundry/concepts/capability-reference#evaluation-and-optimization), [AI workload assessment](https://learn.microsoft.com/en-us/azure/well-architected/ai/assessment).
[^evaluation]: Microsoft Learn, [Evaluation in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-overview#choose-where-to-start) and [Test and evaluate AI workloads on Azure](https://learn.microsoft.com/en-us/azure/well-architected/ai/test#validate-agentic-workflows), including deterministic behavior, representative data and reviewer oversight.
[^occ]: OCC, [Bulletin 2026-13, Model Risk Management: Revised Guidance](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html), 17 April 2026, Highlights.
[^finra]: FINRA, [Regulatory Notice 24-09](https://www.finra.org/rules-guidance/notices/24-09), 27 June 2024, Summary and Regulatory Obligations.
[^naic]: NAIC, [Model bulletin on the use of artificial intelligence systems by insurers](https://content.naic.org/sites/default/files/inline-files/2023-12-4%20Model%20Bulletin_Adopted_0.pdf), 4 December 2023, sections 1 and 4.
[^benchmark]: GOV.UK Service Manual, [Usability benchmarking a website or whole service](https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service), 6 August 2018, choosing tasks and what to measure.
[^canada]: Canada.ca Experience Office, [Wayfinding on Canada.ca: Research summary](https://design.canada.ca/research-summaries/wayfinding-on-canada-ca.html), 21 December 2022, comparison testing. This was not a controlled test of a financial-services site.
[^trust]: Bansal et al., [Does the Whole Exceed its Parts?](https://aiweb.cs.washington.edu/ai/pubs/bansal-chi21.pdf), CHI 2021, abstract and experimental findings.
[^forcing]: Buçinca, Malaya and Gajos, [To Trust or to Think](https://iis.seas.harvard.edu/papers/2021/bucinca21trust.pdf), CSCW 2021, abstract and experimental findings.
