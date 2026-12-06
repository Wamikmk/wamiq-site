---
project: AHA Learn
title: The Hard button never moved a card past 1 day
symptom: Cards marked Hard came back the next day, every time, forever.
cause: The SM-2 growth step used Math.round, so a small interval times a factor near 1 rounded back to 1. The schedule was stuck at a fixed point.
fix: Switched to Math.ceil in all three growth branches, so every review moves the interval forward by at least a day.
lesson: Rounding can hide a fixed point. Test the smallest inputs.
order: 10
---
