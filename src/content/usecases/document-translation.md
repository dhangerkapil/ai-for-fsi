---
title: Document translation for global operations
summary: Translate policies, contracts and customer communications with the firm's terminology, and keep a reviewer in the loop for anything customer-facing.
segments: [Banking, Payments, Capital Markets, Insurance, Wealth & Asset Management]
pattern: Document intelligence
capabilities: [Foundry Models, Batch, Evaluations]
stages: ['1', '2']
job: Global teams need documents translated with the firm's own terms and style, fast enough for volume, with a person checking anything a customer will read.
acceptance: "The localization owner translates a test document containing repeated terms, mixed case and tables. Compare terminology and layout with an approved reference. Save the glossary version and reviewer corrections."
built:
  - step: One glossary per language pair in Blob Storage
    detail: "Have the terminology owner approve and version the glossary for each direction of translation. Keep the exact file used for each batch."
    learn: [W71]
  - step: Batch translation with the glossary attached
    detail: "Before starting a large batch, translate one document with a distinctive approved term. Check its output against the glossary named in the request."
    learn: [W70, W71]
  - step: A capitalization test before you trust the glossary
    detail: Partial-sentence matches are case-sensitive, so test a glossary term inside part of a sentence twice. In the glossary's exact casing, the glossary translation should appear; with changed capitalization, it should not be applied. If the first case fails, the glossary isn't attached or matching.
    learn: [W71]
  - step: Quality scored per language pair
    detail: "Grade omissions, changes to amounts and terminology errors separately. A single changed amount can warrant review even when the rest of the document scores well."
    learn: [I1]
  - step: An optional model-prompt route, scored the same way
    detail: A separate Foundry model can apply style rules. Before sending it documents, check the inference boundary for its serverless deployment. Use Standard for an Azure geography or Data Zone Standard if the entire zone is approved. Score both routes on the same reviewed sample.
    learn: [N1, I1, F1]
  - step: Route to human translators below the threshold
    detail: "Name the translator who can release customer-facing output. Send the original, the proposed translation and the glossary version together for review."
    learn: [P4]
hard:
  - text: For Document Translation, check every processing location mapped to the Translator resource region. This mapping also governs temporary storage. Global uses the closest available datacenter. For a geographic restriction, choose a region whose listed locations all qualify and verify that both batch storage accounts stay within the approved boundary.
    pillar: data-residency
  - text: Terminology drift as glossaries and models change.
    pillar: model-lifecycle
  - text: Evaluation per language pair rather than one average across languages.
    pillar: evaluation-quality
workshops: []
samples: []
---
