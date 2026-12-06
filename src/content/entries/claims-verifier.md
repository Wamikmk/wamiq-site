---
type: project
title: Insurance Claims Verifier
summary: Checks damage claims against the photos people send, including Hindi-English mixed text.
meta: AI / LLM · Rank 80
track: ai-llm
stack: [Python, Claude Vision, Pillow]
links:
  - { label: View the repo, href: "https://github.com/Wamikmk/hackerrank-orchestrate-june26" }
metrics:
  - { value: "75%", label: verdict accuracy }
  - { value: "0", label: invariant breaks }
  - { value: "116", label: images }
observes: { label: Model observes, text: One vision call per claim describes every photo and returns a strict 11-key JSON. }
decides: { label: Code decides, text: Python applies the policy and 5 cross-field invariants. }
weak_spot: 75% is real, not great. BUILD.md in the repo lists the fields that are still weak.
featured: true
case_study: true
order: 1
---
Text hidden in images is treated as evidence, never as an instruction.
