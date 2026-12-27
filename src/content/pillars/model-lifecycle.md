---
title: "Model lifecycle"
short: "Model lifecycle"
order: 9
icon: refresh-cw
summary: "Models retire, new versions arrive with different terms, and frameworks change fast. Treat every model, SDK or framework change as a tested release."
whyItHappens: "Model releases and retirements come quickly, and data-handling terms can differ for newer models. A point release of a framework can change defaults or storage paths. Teams that approved a platform once find each new model needs a fresh review, and a manually managed deployment stops working if its model retires first."
whatWorks:
  - step: "Track retirement dates and upgrade policy"
    detail: "Look up each deployment's model version, lifecycle stage, retirement date and suggested replacement, and check whether it follows a new default, updates on expiry or needs a manual upgrade. Upgrade policies apply to Standard deployment types; provisioned deployments aren't upgraded automatically and are migrated manually."
    learn: [L2, L4, L1]
  - step: "Run the same evaluation for every change"
    detail: "Run the current model and its replacement on the same frozen dataset with identical evaluators, then promote in stages. Keep a tested fallback model."
    learn: [L3]
  - step: "Re-check data terms per model"
    detail: "Re-read the data privacy terms for the specific model and hosting option before switching."
    learn: [F3, F6]
  - step: "Pin versions and release what you tested"
    detail: "Pin the container image by digest and lock provider versions, pin framework and SDK versions in your own build, choose which agent version the endpoint serves, and keep the previous version deployable for rollback."
    learn: [J3, J5]
  - step: "Check every production dependency against your approval policy and private networking"
    detail: "List the features production depends on, check each against your firm's approval policy and private networking support in your regions, and re-test when the documentation for either changes."
    learn: [L1, I4]
checklist:
  - "Every deployment has a known retirement date, upgrade policy and replacement plan."
  - "Model changes go through the same golden-set evaluation as the original release."
  - "Framework, SDK and image versions are pinned, and rollback is tested."
  - "Production depends only on features your approval policy allows and that support private networking in your regions."
learn: [L1, L2, L3, L4, J3]
guides: [model-change-and-retirement]
selfCheck:
  - id: retirements
    question: "Do you track the retirement date of every model deployment?"
    fix: "List deployments with version, retirement date and replacement, and review it monthly."
  - id: change-eval
    question: "Is every model change evaluated against your golden set?"
    fix: "Run current and candidate models on the frozen dataset with identical evaluators before promotion."
  - id: pinning
    question: "Are framework, SDK and image versions pinned?"
    fix: "Pin versions, upgrade in staging first and replay saved sessions before release."
  - id: ga-bar
    question: "Does production rely only on features your approval policy allows, with private networking in your regions?"
    fix: "Move other dependencies off the critical path or document an accepted exception."
---
