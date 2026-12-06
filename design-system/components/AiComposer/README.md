**AiComposer** — the ask box for doubts and "Ask about this lesson".

**Provide** `onSend`; optional `value` / `onChange`, `onPhoto`, `onVoice`, `busy` + `onStop`, `placeholder`, `hint`, `disabled`.

- A 48px rounded `surface-secondary` box that grows to five lines. Enter sends, Shift+Enter adds a line.
- Left: camera (photo of a question). Right: the mic when empty, **Send** (accent circle) once there's text, **Stop** (ink circle) while an answer streams.
- `hint` under it states limits *before* they bite: "7 questions left today". When out, the box is disabled and the hint says what to do instead.
- Sits on `surface` at the bottom of the screen, above the keyboard; never floats over content.
- `context` (`{icon, label}`) puts a small tag above the box — "At 12:40 · Velocity and speed", "Question 7" — that travels with the question. `onClearContext` adds its ×.
