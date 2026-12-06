---
type: project
title: Customer Activation Engine
summary: Scores fintech users who finish KYC but never deposit, then picks an action for each one.
meta: Python backend · FastAPI
track: backend
stack: [FastAPI, Claude API, Python]
links:
  - { label: View the repo, href: "https://github.com/Wamikmk/activation-engine" }
metrics:
  - { value: "5", label: weighted factors }
  - { value: "6", label: routing actions }
  - { value: "7", label: API endpoints }
observes: { label: Model writes, text: Claude writes each outreach email to fit the person. Templates take over when the API is down. }
decides: { label: Code decides, text: Five weighted factors score each user. Routing reads the score breakdown, not the total. }
weak_spot: Data comes from a JSON file and scores refresh only on demand, not live.
featured: true
order: 3
---
