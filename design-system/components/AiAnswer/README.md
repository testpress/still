**AiAnswer** shows an answer or explanation written by AI. It looks like a `SolutionBlock`; the "AI" mark and the sources distinguish it.

**Provide** `title`, `status` (`thinking` · `streaming` · `done` · `stopped` · `error`) and children (the answer, rendered as `st-content`).

Optional: `note` (after the AI mark), `thinkingText`, `sources` (`{kind: video|lesson|note|question|doubt, title, meta}`), `onStop`, `onRetry`, `prompts` + `onPrompt` (follow-up chips).

Also optional: `footer` (usually "Ask a teacher"), `feedback`, `onFeedback`, `onCopy`, `disclaimer`. `plain` removes the card, for use in chat.

Parts: `AiAnswer.Source`, `AiAnswer.Feedback`, `AiAnswer.Thinking`.

### States

- **Thinking:** plain words describing what it is doing ("Reading your answer and Lesson 4…") above three pulsing placeholder lines.
- **Streaming:** text appears with a plain caret, and **Stop** is always visible. No typing sound or shimmer.
- **Done:** sources ("From your course"; tapping opens the source at that point), follow-up chips, feedback, the footer and the one-line caveat.
- **Stopped:** the text received so far stays, marked "Stopped".
- **Error:** "Couldn't get an answer…" and Try again, nothing else.

### Feedback

- Thumbs up says thanks.
- Thumbs down asks what was wrong, with one-tap chips: Wrong · Not clear · Not in my syllabus · Too long. Reports go to the teacher. Never use a form.

### Rules

- Show the source whenever possible. Without a source, an answer should claim less.
- In solutions review, it is placed **above** the teacher's `SolutionBlock` and explains the student's mistake. It never replaces the solution.
- Never shown during a live test.
