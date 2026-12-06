**LiveChat** — chat under a live class.

**Provide** `messages` (`{name, text, role: student|teacher|me}`), `onSend`; optional `pinned` (`{name, text}`), `slowMode` (seconds), `disabled`, `onRaiseHand` + `handRaised`.

- One line per message: name in Medium, then the text. Teachers: name in `accent-ink` plus a small "Teacher" label — not a coloured bubble. Your own: "You".
- A pinned note from the teacher sits on top in `surface-secondary` with a pin.
- The box says the rules before you hit them: "Slow mode · 10s", "Chat is off for this class".
- **Raise hand** is a tonal round button beside the box; raised, it turns `highlight` (macaw yellow) — the same colour that means "flagged for attention" elsewhere.
- Newest at the bottom; auto-scrolls only when you're already at the bottom.
