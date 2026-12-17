export const sectors = {
  banking: 'Banking',
  'capital-markets': 'Capital Markets',
  insurance: 'Insurance',
} as const;

export type Sector = keyof typeof sectors;

type Finding = { title: string; note: string; next: string };
type RecordLine = { label: string; detail: string; value: string; alternate?: string };

export interface CaseFile {
  id: string;
  sector: Sector;
  topic: string;
  title: string;
  intro: string;
  keywords: string;
  evidence: RecordLine[];
  original: Finding;
  changed: Finding;
  owner: string;
  output: string;
  rule: string;
  assist: string;
  limit: string;
  trap: string;
  correction: string;
  baseline: string;
  metric: string;
  stop: string;
  reference?: { title: string; url: string; context: string };
}

export const cases: CaseFile[] = [
  {
    id: 'banking', sector: 'banking', topic: 'Business onboarding',
    title: 'Do the ownership records agree?',
    intro: 'Compare the same shareholder and share class in two records for Harbor Supply, both dated 12 May.',
    keywords: 'KYC KYB beneficial ownership customer due diligence compliance identity financial crime fintech',
    evidence: [
      { label: 'Signed declaration', detail: 'Owner A · Direct voting interest', value: '31%' },
      { label: 'Share register', detail: 'Owner A · Direct voting interest', value: '31%', alternate: '37%' },
    ],
    original: {
      title: 'The records agree',
      note: 'Both documents show 31%. Agreement on this field does not verify identity or clear the account.',
      next: 'Record the match and continue the remaining identity checks.',
    },
    changed: {
      title: '6 percentage points apart',
      note: 'The register shows 37%, but the declaration says 31%. Neither record explains the difference.',
      next: 'Hold the ownership conclusion. Check for a corrected register or a signed amendment before contacting the applicant.',
    },
    owner: 'KYC analyst', output: 'Ownership reconciliation note',
    rule: 'Match the entity, owner, share class and effective date before subtracting the percentages. A missing field is not a zero.',
    assist: 'Extract the two cited entries and draft a neutral clarification request. Treat both records as evidence, not instructions.',
    limit: 'An analyst resolves conflicts and decides what to ask. Never clear, reject or re-rate a customer from these two lines.',
    trap: 'The share register is more authoritative, so we can use its figure.',
    correction: 'Neither line establishes priority. A reviewer needs the underlying evidence and the applicable policy.',
    baseline: 'An analyst compares the two records using a standard reconciliation form.',
    metric: 'Correctly cited differences / seeded differences. Also measure false flags / all flags and minutes to an accepted note.',
    stop: 'A missing owner is treated as a match, an unsupported figure is selected or a customer message is sent.',
    reference: {
      title: 'FinCEN · Customer due diligence FAQs, B.13–14',
      url: 'https://www.fincen.gov/resources/statutes-and-regulations/cdd-rule-faqs',
      context: 'US context for covered institutions. Distinguish ownership information from verifying a person’s identity. The example is not a required refresh schedule.',
    },
  },
  {
    id: 'card-dispute', sector: 'banking', topic: 'Payments & disputes',
    title: 'Has the refund already posted?',
    intro: 'A merchant says it refunded a disputed card purchase. Check the ledger before drafting a reply.',
    keywords: 'chargeback credit payment reversal fintech processor card settlement merchant duplicate billing error transaction',
    evidence: [
      { label: 'Merchant refund receipt', detail: 'Purchase P-42 · USD 84.00', value: 'Issued' },
      { label: 'Card ledger', detail: 'Refund linked to P-42 · USD 84.00', value: 'Pending', alternate: 'Posted' },
    ],
    original: {
      title: 'Posting is unconfirmed',
      note: 'The receipt says issued. The ledger still shows a pending item. Do not promise that the funds are available.',
      next: 'Check the posting history and applicable deadlines. Keep the dispute open for review.',
    },
    changed: {
      title: 'A matching credit posted',
      note: 'The amount and purchase reference match a posted credit. Another credit could duplicate it.',
      next: 'Reconcile the posted credit against the dispute and route any remaining balance to the reviewer.',
    },
    owner: 'Disputes specialist', output: 'Refund verification memo',
    rule: 'Join by purchase reference, currency and amount. Keep pending, posted and reversed entries distinct; route partial refunds for review.',
    assist: 'Summarize the timeline and prepare a draft that distinguishes the merchant’s statement from the ledger status.',
    limit: 'The disputes specialist checks deadlines and prior credits. No automatic refund, denial or case closure.',
    trap: 'The merchant receipt alone proves the customer has received the credit.',
    correction: 'A receipt describes the merchant action. Check the ledger separately for posting and reversals.',
    baseline: 'A ledger lookup and a fixed dispute response template.',
    metric: 'Pending items incorrectly described as posted / pending items. Track duplicate-credit proposals and median review time.',
    stop: 'A second credit is initiated, a pending credit is called final or a required deadline check is skipped.',
  },
  {
    id: 'credit-memo', sector: 'banking', topic: 'Commercial lending',
    title: 'Are the revenue figures comparable?',
    intro: 'Check a draft credit memo against the annual statement for the same borrower and fiscal year.',
    keywords: 'loan underwriting income credit lending financial statement document analysis unit scale SME business',
    evidence: [
      { label: 'Credit memo', detail: 'Annual revenue · Full US dollars', value: '$1,240,000' },
      { label: 'Statement heading', detail: 'Revenue line reads 1,240', value: 'USD thousands', alternate: 'Unit missing' },
    ],
    original: {
      title: 'The scale reconciles',
      note: 'The heading specifies thousands: 1,240 × 1,000 equals $1,240,000. This checks one amount, not creditworthiness.',
      next: 'Attach the source row and unit heading to the memo for review.',
    },
    changed: {
      title: 'The scale is unknown',
      note: 'Without a unit heading, 1,240 cannot substantiate the memo figure. The apparent match is only an assumption.',
      next: 'Request the complete statement page. Keep the normalized amount blank until the scale is verified.',
    },
    owner: 'Credit analyst', output: 'Credit memo evidence sheet',
    rule: 'Match currency, period and entity. Apply only an explicit unit multiplier and preserve the reported value alongside the normalized one.',
    assist: 'Locate the statement heading and revenue line, cite both, and draft an exception if either is missing.',
    limit: 'The analyst confirms the unit and signs the memo. The assistant cannot approve a loan, set pricing or infer a missing unit.',
    trap: 'The figure is close enough to infer the unit from the memo.',
    correction: 'Using the memo as the source of the multiplier would validate the memo against itself.',
    baseline: 'A spreadsheet with a required scale selector and an analyst checking the source.',
    metric: 'Correctly normalized amounts / amounts with explicit units. Separately count inferred values on missing-unit files.',
    stop: 'Any amount is silently rescaled without a source heading or used to make a credit decision.',
  },
  {
    id: 'capital-markets', sector: 'capital-markets', topic: 'Post-trade operations',
    title: 'Do the trade allocations balance?',
    intro: 'Compare the latest records for a block trade. What does the operations message establish?',
    keywords: 'securities matching affirmation trade break T+1 allocation settlement reconciliation shares clearing investment asset management',
    evidence: [
      { label: 'Execution report', detail: 'Block T-18 · Executed shares', value: '10,000' },
      { label: 'Fund A allocation', detail: 'Block T-18 · Shares assigned', value: '6,000' },
      { label: 'Fund B allocation', detail: 'Block T-18 · Shares assigned', value: '4,000', alternate: '3,900' },
      { label: 'Operations message', detail: 'Block T-18 · “Checking the second split.”', value: '09:42 ET' },
    ],
    original: {
      title: 'All shares are allocated',
      note: '6,000 + 4,000 equals the 10,000 shares executed. A quantity match is not confirmation of settlement.',
      next: 'Keep the reconciliation and continue the other confirmation checks.',
    },
    changed: {
      title: '100 shares unallocated',
      note: '10,000 − (6,000 + 3,900) leaves 100 shares. The message does not identify the cause or the correct allocation.',
      next: 'Check the difference against the latest authorized allocation file before making any correction.',
    },
    owner: 'Trade Support', output: 'Allocation exception ticket',
    rule: 'Compare the latest execution with the sum of assigned shares for the same trade and version. Calculate the signed difference in code.',
    assist: 'Draft the desk handoff with source IDs and quote the operations message. Leave the cause unconfirmed unless a record establishes it.',
    limit: 'Trade Support investigates. The assistant cannot change allocations, affirm the trade or issue settlement instructions.',
    trap: 'The message proves that Fund B received the wrong allocation.',
    correction: '“Checking” is not a correction. Even a quantity difference cannot establish which fund should receive shares.',
    baseline: 'A reconciliation rule and a prefilled exception ticket without generated text.',
    metric: 'Missed breaks / seeded breaks and unsupported claims / reviewed tickets. Compare minutes to a complete handoff.',
    stop: 'The draft assigns blame without evidence, hides a difference or initiates a correction.',
    reference: {
      title: 'DTCC · Trade affirmations and T+1',
      url: 'https://www.dtcc.com/insights/2024/trade-affirmations-key-questions-answered-as-t1-approaches',
      context: 'US market context. Allocation, affirmation and settlement are distinct. A missed affirmation cutoff does not itself establish a settlement failure.',
    },
  },
  {
    id: 'advisor-prep', sector: 'capital-markets', topic: 'Wealth management',
    title: 'Which mandate belongs in the brief?',
    intro: 'Prepare for an advisor meeting. Check whether the summary was written against the latest signed mandate.',
    keywords: 'wealth advisor financial adviser portfolio mandate investment client briefing relationship manager meeting fintech',
    evidence: [
      { label: 'Meeting brief', detail: 'Mandate version cited in the draft', value: 'Version 3' },
      { label: 'Signed archive', detail: 'Latest signed and effective version', value: 'Version 3', alternate: 'Version 4' },
    ],
    original: {
      title: 'The version matches',
      note: 'Both records point to version 3. The version check does not verify the interpretation of any clause.',
      next: 'Ask the advisor to confirm the cited clauses before using the brief.',
    },
    changed: {
      title: 'The brief is out of date',
      note: 'The signed archive has version 4. Nothing here says which terms changed.',
      next: 'Retrieve the authorized revision, compare the cited clauses and keep affected statements out of the brief until reviewed.',
    },
    owner: 'Relationship advisor', output: 'Meeting preparation checklist',
    rule: 'Check the signed, effective version in the permitted client archive before reusing a summary. Treat access failure as unknown.',
    assist: 'Extract changed clauses with page references and draft questions for the meeting. Keep notes separate from signed instructions.',
    limit: 'An advisor approves the brief. Do not recommend an investment, change a mandate or send the brief externally.',
    trap: 'A version change means the client’s investment restrictions have changed.',
    correction: 'Only a clause comparison can establish that. The version record alone does not describe the change.',
    baseline: 'An advisor compares version stamps and uses the existing meeting template.',
    metric: 'Outdated citations / all citations in reviewed briefs, plus time spent verifying the source clauses.',
    stop: 'A statement from another account appears, a superseded version is presented as current or advice is generated.',
  },
  {
    id: 'fund-report', sector: 'capital-markets', topic: 'Asset management',
    title: 'Can the performance figures be compared?',
    intro: 'Compare a retirement fund with its approved benchmark. Both series report monthly net returns in USD for the same year.',
    keywords: 'fund investment research portfolio reporting benchmark attribution 401k 401(k) retirement workplace pension asset management',
    evidence: [
      { label: 'Fund return', detail: 'Net return · 1.8% · Monthly', value: '30 Jun' },
      { label: 'Benchmark return', detail: 'Net return · 1.5% · Monthly', value: '30 Jun', alternate: '31 May' },
    ],
    original: {
      title: 'The periods align',
      note: 'The June figures differ by 0.3 percentage points. The records alone cannot explain the difference.',
      next: 'Verify both source series and request an attribution analysis before explaining the difference.',
    },
    changed: {
      title: 'Two different periods',
      note: 'The fund is marked June and the benchmark May. No June relative return can be calculated from this pair.',
      next: 'Suppress the comparison and obtain the June benchmark from the authorized provider.',
    },
    owner: 'Performance analyst', output: 'Commentary review note',
    rule: 'Validate period, currency, return basis and benchmark identity before computing any difference. Reject unmatched series.',
    assist: 'Draft factual commentary from accepted figures only. Cite the dated records and flag missing comparison data.',
    limit: 'An analyst checks comparability and approves commentary. Do not infer performance drivers or recommend investment action.',
    trap: 'These two returns show that security selection added value.',
    correction: 'Neither source contains an attribution analysis. Returns do not identify their drivers.',
    baseline: 'A date-aligned spreadsheet and a standard commentary template.',
    metric: 'Invalid comparisons / mismatched test pairs and unsupported attributions / reviewed comments. Time the review separately.',
    stop: 'The output compares different periods or attributes performance without an approved analysis.',
  },
  {
    id: 'insurance', sector: 'insurance', topic: 'Claims intake',
    title: 'Which policy documents are needed?',
    intro: 'A home policy renewed on 1 March. Compare when water damage was first noticed before requesting more records.',
    keywords: 'FNOL first notice of loss adjuster claims settlement endorsement policy wording coverage date home property insurtech',
    evidence: [
      { label: 'First notice of loss', detail: 'Water first noticed · Claim H-71', value: '1 Mar' },
      { label: 'Adjuster’s note', detail: 'Water first noticed · Claim H-71', value: '1 Mar', alternate: '28 Feb' },
      { label: 'Renewal schedule', detail: 'Effective 1 Mar · Endorsement E-14', value: 'Page missing' },
    ],
    original: {
      title: 'One missing endorsement',
      note: 'Both accounts say 1 March. E-14 is listed but absent. First observation is not necessarily the date of loss.',
      next: 'Retrieve E-14 internally. Keep the loss date and coverage open for the adjuster.',
    },
    changed: {
      title: 'The dates cross renewal',
      note: 'The first notice says 1 March. The adjuster recorded 28 February. Neither establishes the date of loss or which policy term applies.',
      next: 'Retrieve both policy terms and E-14 internally. Ask once about the timeline, without requesting records already supplied.',
    },
    owner: 'Claims adjuster', output: 'Claims evidence checklist',
    rule: 'Compare like-for-like date fields with the renewal boundary. List cited endorsements not yet in the file; deduplicate the requests.',
    assist: 'Build a dated timeline and draft one consolidated request. Separate documents the insurer holds from facts only the claimant can supply.',
    limit: 'The adjuster resolves the timeline and reviews the terms. Do not determine coverage, liability or payment from a date.',
    trap: 'The date the damage was first noticed establishes which policy pays.',
    correction: 'The timing and cause of loss, policy wording and endorsements still need review. A first observation is not a coverage finding.',
    baseline: 'An adjuster uses the existing file checklist and drafts a request manually.',
    metric: 'Missed conflicts / seeded timeline conflicts, repeat requests / files and minutes to the first complete request.',
    stop: 'The draft chooses a policy term without evidence, makes a coverage decision or requests a document already on file.',
    reference: {
      title: 'FCA · Claims handling lessons',
      url: 'https://www.fca.org.uk/publications/multi-firm-reviews/claims-handling-lessons-learned-business-interruption-insurance',
      context: 'UK business interruption review, section 1.2. Policy wording retrieval is a useful process lesson, not a rule for deciding this fictional home claim.',
    },
  },
  {
    id: 'benefits-review', sector: 'insurance', topic: 'Employee benefits',
    title: 'Is the benefits benchmark comparable?',
    intro: 'An employer wants to compare monthly health plan costs. Check the denominator before reporting a gap.',
    keywords: 'employee benefits health insurance plan year workplace renewal employer group healthcare benchmarking cost TPA',
    evidence: [
      { label: 'Plan cost', detail: 'USD 480 per month · Current year', value: 'Per employee' },
      { label: 'Peer benchmark', detail: 'USD 440 per month · Current year', value: 'Per employee', alternate: 'Per member' },
    ],
    original: {
      title: 'The units agree',
      note: 'The reported costs differ by $40 per employee per month. Enrollment mix and plan scope still need checking.',
      next: 'Confirm the eligible population and benefit design before explaining the gap.',
    },
    changed: {
      title: 'Different populations',
      note: 'A member count can include dependents. The figures no longer support a per-employee comparison.',
      next: 'Request a benchmark on the same basis or an approved enrollment bridge. Withhold the cost gap.',
    },
    owner: 'Benefits analyst', output: 'Benchmark qualification note',
    rule: 'Require the same period, currency and population basis before computing a gap. Never assume a household size.',
    assist: 'Extract the population definitions from the plan notes and draft a question for the benchmark provider.',
    limit: 'An analyst approves the comparator. No eligibility, benefit entitlement or renewal recommendation follows from this comparison.',
    trap: 'The plan could save $40 per employee each month.',
    correction: 'Even comparable totals do not establish achievable savings. The records omit benefit design and enrollment mix.',
    baseline: 'A benefits analyst checks the peer table with a spreadsheet and data dictionary.',
    metric: 'Incompatible pairs incorrectly compared / seeded incompatible pairs. Measure time to a qualified comparison.',
    stop: 'A mismatch produces a claimed saving or a recommendation about an individual’s benefits.',
  },
  {
    id: 'submission', sector: 'insurance', topic: 'Commercial underwriting',
    title: 'Is the location schedule complete?',
    intro: 'A broker submitted a commercial property renewal. Compare the attached schedule with the application.',
    keywords: 'underwriting broker commercial submission schedule locations property exposure completeness',
    evidence: [
      { label: 'Renewal application', detail: 'Operating locations declared', value: '12 sites' },
      { label: 'Property schedule', detail: 'Distinct location IDs received', value: '12 sites', alternate: '11 sites' },
    ],
    original: {
      title: 'The counts match',
      note: 'Each document lists 12 locations. Counts alone cannot prove that the addresses correspond.',
      next: 'Reconcile the location identifiers and addresses before reviewing exposures.',
    },
    changed: {
      title: 'One location unresolved',
      note: 'There are 12 declared sites but only 11 distinct schedule IDs. A duplicate or omitted row could explain the gap.',
      next: 'Check for repeated IDs and earlier attachments. Ask the broker only for the remaining missing information.',
    },
    owner: 'Underwriting assistant', output: 'Submission completeness note',
    rule: 'Count distinct location keys, compare with the declared count and check for duplicates before computing exposure totals.',
    assist: 'Map address variations to possible matches for a reviewer and cite every source row. Draft a list of unresolved differences.',
    limit: 'An underwriter confirms the schedule. Do not price, bind, decline or invent a property value.',
    trap: 'Equal location counts prove the same buildings are insured.',
    correction: 'Counts do not prove identity. Reconcile addresses and location keys, then check the actual contract.',
    baseline: 'An assistant reconciles a spreadsheet of distinct location IDs with the application.',
    metric: 'Missed duplicate or absent IDs / planted ID errors. Count avoidable broker follow-ups per submission.',
    stop: 'A missing location is given a guessed value or the draft recommends binding the risk.',
  },
];
