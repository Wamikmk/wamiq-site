---
project: AHA Learn
title: A 7-minute hang with no error
symptom: Generating a spec froze for about 7 minutes and then returned half an answer, with nothing in the logs.
cause: The spec call hit its 1,500 max-token ceiling, and the request had no timeout, so the app just waited.
fix: Raised the ceiling to 4,000 tokens and added timeouts of 90 seconds and 240 seconds, so a stuck call fails loudly.
lesson: Every model call needs a limit you can see.
order: 20
---
