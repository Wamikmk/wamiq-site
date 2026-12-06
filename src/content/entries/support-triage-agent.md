---
type: project
title: Support Triage Agent
summary: Answers a support ticket from the docs or escalates it to a human, across three products.
meta: AI / LLM · Rank 149
track: ai-llm
stack: [Python, Claude API, fastembed]
links:
  - { label: View the repo, href: "https://github.com/Wamikmk/hackerrank-orchestrate-may26" }
metrics:
  - { value: "5/5", label: grounded replies }
  - { value: "4,026", label: doc chunks }
  - { value: "$0.39", label: for 29 tickets }
observes: { label: Model observes, text: Haiku classifies. Sonnet answers only from retrieved docs, and only when a grounded reply is needed. }
decides: { label: Code decides, text: A regex safety net and rule-based escalation with fixed thresholds. }
weak_spot: Visa has 37 of the 4,026 doc chunks, so Visa tickets get escalated more than they should.
featured: true
order: 2
---
