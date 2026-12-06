**HintSteps** — hints in steps for practice: a nudge, then the method, then the answer. Each opens only when the student asks.

**Provide** `hints` (`{content, label?}` — the **last one is the answer**). Optional `opened` + `onOpen` (controlled), `answerLabel`, `ai` (show the AI mark, default on; off for teacher-written hints).

- Button reads "Get a hint" → "Next hint" → "Show the answer" (eye icon), secondary, never primary — the primary on the screen stays "Check answer".
- Each hint arrives as a soft `surface-secondary` block; the answer gets a `success` ring and the label "Answer".
- The count travels with the result: "Solved with 2 hints". Teachers see it too.
- **Practice only. Never in a live test.**
