**Doubts template:** the list, a thread, asking a doubt, and the empty state.

### List

A `TopBar` with search, filter chips (All · Waiting · Answered · Solved, with counts), `DoubtRow`s, and **Ask a doubt** as an `ActionPill` above the `BottomNav`.

### Thread

The student's question (and photo), the AI's answer with its source, then the teacher's reply.

At the bottom: **Did this solve your doubt?** with Still stuck / Yes, solved. Only the student can close a doubt.

### Asking

- The topic (`SelectField`, prefilled from the screen the student came from), the doubt (`TextField multiline`) and **Add a photo**.
- One line on what happens next: "AI answers first, in a few seconds. Your teacher sees every doubt and can reply."
- Post stays disabled until there is text or a photo.

### None yet

`EmptyState` with what to do and one action.

### Rules

- Teachers see every doubt, including those answered by AI.
- "Still stuck" sends the doubt to the teacher's queue with priority.
