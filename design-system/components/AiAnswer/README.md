**AiAnswer** — an AI-written answer or explanation. Looks like a `SolutionBlock`; the "AI" mark and its sources are the difference.

**Provide** `title`, `status` (`thinking` · `streaming` · `done` · `stopped` · `error`), children (the answer, rendered as `st-content`). Optional: `note` (after the AI mark), `thinkingText`, `sources` (`{kind: video|lesson|note|question|doubt, title, meta}`), `onStop`, `onRetry`, `prompts` + `onPrompt` (follow-up chips), `footer` (usually "Ask a teacher"), `feedback`, `onFeedback`, `onCopy`, `disclaimer`. `plain` drops the card — for chat.

Parts: `AiAnswer.Source`, `AiAnswer.Feedback`, `AiAnswer.Thinking`.

### States
- **Thinking** — plain words for what it's doing ("Reading your answer and Lesson 4…") over three soft pulsing lines.
- **Streaming** — text appears with a plain caret; **Stop** is always visible. No typewriter sound, no shimmer.
- **Done** — sources ("From your course", tap to open at that moment), follow-up chips, feedback, footer, the one-line caveat.
- **Stopped** — what came through stays, marked "Stopped".
- **Error** — "Couldn't get an answer…" and Try again. Nothing else.

### Feedback
👍 says thanks. 👎 asks *what was wrong* with one-tap chips (Wrong · Not clear · Not in my syllabus · Too long) — reports reach the teacher. Never a form.

### Rules
- Always shows where it came from when it can. An answer with no source says less, not more.
- In solutions review it sits **above** the teacher's `SolutionBlock` and explains *your* mistake; it never replaces the solution.
- Never shown during a live test.
