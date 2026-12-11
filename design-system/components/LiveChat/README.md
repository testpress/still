**LiveChat** is the chat under a live class.

**Provide** `messages` (`{name, text, role: student|teacher|me}`) and `onSend`. Optional: `pinned` (`{name, text}`), `slowMode` (seconds), `disabled`, `onRaiseHand` + `handRaised`.

- One line per message: the name in Medium, then the text. The student's own messages are labelled "You".
- Teachers' names are in `accent-ink` with a small "Teacher" label, not a coloured bubble.
- A pinned note from the teacher is at the top on `surface-secondary`, with a pin icon.
- The input states the rules in advance: "Slow mode · 10s", "Chat is off for this class".
- **Raise hand** is a tonal round button beside the input. When raised, it is `highlight` (macaw yellow), the colour used elsewhere for items flagged for attention.
- Newest messages are at the bottom. It scrolls automatically only when the student is already at the bottom.
