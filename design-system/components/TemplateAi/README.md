**AI template:** where AI is used in the app, built from the AI components.

### Test analysis

- After the result: the score (not AI-generated), then "What stood out", with the AI mark on the section.
- Two or three `InsightCard`s (finding · evidence chips · one action), then **Next steps** as `ListRow`s (a lesson, a practice set, a retake).
- One caveat line at the end, and View solutions at the bottom.

### Solutions: why the answer was wrong

- In solutions review, an `AiAnswer` titled "Why your answer was wrong" sits between the options and the teacher's solution. It appears only for wrong answers.
- It explains the mistake and links to the lesson at the point that covers it.
- It offers "Explain simpler" / "Similar question", and "Ask a teacher".

### Doubt chat

- `ChatMessage`s: the student on the right, AI answers at full width with sources and feedback, and teachers with their name and photo.
- `AiComposer` at the bottom shows the daily limit. Every AI answer has "Ask a teacher".

### Lesson

Under the player, tabs: **Summary** (`KeyMoments`) · **Transcript** (`Transcript`, following the video) · Up next · Doubts.

### Ask about this moment

- Tapping the doubt pill on the player pauses the video and opens a sheet with a line on what happens and quick prompts.
- The sheet has an `AiComposer` with a context tag, "At 12:40 · Velocity and speed", so the answer can refer to what was on screen. The tag can be removed.

### Practice

A practice question with `NumericAnswer`, and `HintSteps` below it: nudge → method → answer, each opened on request. "Check answer" stays the primary action.

### Rules

- Never during a live test.
- AI never replaces teacher content; it appears beside it, marked.
- See *AI* in the brand book.
