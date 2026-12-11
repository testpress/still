**AiComposer** is the input for doubts and "Ask about this lesson".

**Provide** `onSend`. Optional: `value` / `onChange`, `onPhoto`, `onVoice`, `busy` + `onStop`, `placeholder`, `hint`, `disabled`.

- A 48px rounded `surface-secondary` box that grows to five lines. Enter sends; Shift+Enter adds a line.
- On the left: camera (photo of a question). On the right: the mic when empty, **Send** (accent circle) when there is text, **Stop** (ink circle) while an answer is streaming.
- `hint` below it states limits before they are reached: "7 questions left today".
- When the limit is reached, the box is disabled and the hint says what to do instead.
- It sits on `surface` at the bottom of the screen, above the keyboard. It never floats over content.
- `context` (`{icon, label}`) adds a small tag above the box, such as "At 12:40 · Velocity and speed" or "Question 7", which is sent with the question.
- `onClearContext` adds a × to the tag.
