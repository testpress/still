**Doubts** — the list, a thread, asking, and none yet.

### List
`TopBar` with search, filter chips (All · Waiting · Answered · Solved, with counts), `DoubtRow`s, and **Ask a doubt** as an `ActionPill` above the `BottomNav`.

### Thread
Your question (and photo), the AI's answer with its source, the teacher's reply. At the bottom: **Did this solve your doubt?** — Still stuck / Yes, solved. Only the student closes a doubt.

### Asking
Where it's from (`SelectField`, prefilled from where they came from), the doubt (`TextField multiline`), **Add a photo**, and one line on what happens: "AI answers first, in a few seconds. Your teacher sees every doubt and can reply." Post stays disabled until there's text or a photo.

### None yet
`EmptyState` — what to do, with the one action.

### Rules
- Teachers see every doubt, including the ones AI answered.
- "Still stuck" sends it to the teacher's queue with priority.
