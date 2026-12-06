---
project: AHA Learn
title: The 7-minute hang
symptom: Lesson generation froze for 7 minutes with no error.
cause: The spec call quietly hit its 1,500 max-token ceiling.
fix: Raised to 4,000, added 90s and 240s timeouts, dropped stale runs.
lesson: Every model call needs a limit you can see.
order: 20
---
