**HintSteps** gives hints in steps during practice: a nudge, then the method, then the answer. Each step opens only when the student asks.

**Provide** `hints` (`{content, label?}`; the **last one is the answer**). Optional: `opened` + `onOpen` (controlled), `answerLabel`, `ai` (shows the AI mark; on by default, off for teacher-written hints).

- The button reads "Get a hint" → "Next hint" → "Show the answer" (eye icon). It is secondary; the screen's primary stays "Check answer".
- Each hint appears as a `surface-secondary` block. The answer gets a `success` ring and the label "Answer".
- The hint count is kept with the result ("Solved with 2 hints"), and teachers see it.
- **Practice only. Never in a live test.**
