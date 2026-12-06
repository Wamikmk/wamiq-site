---
project: AHA Learn
title: SM-2 scheduler
symptom: Cards rated Hard stayed at a 1-day interval forever.
cause: "`Math.round` pulled small growth back down to 1."
fix: "`Math.ceil` in all three growth branches."
lesson: Rounding can hide a fixed point. Test the smallest inputs.
order: 10
---
