**StatusPill** is a short status label: Completed, Due today, Overdue, New.

**Provide** `children` (one or two words). Optional: `tone`, `icon`.

- Always use a word. Add an icon for status tones, so the meaning never depends on colour alone.
- Tones: `neutral` (draft, locked), `accent` (new, live), `success`, `warning`, `danger`. Status tones don't follow the institution.
- 28px tall, 12px side padding, 13px Medium (`body-s` size at 500) with a 16px icon.
- It uses Medium because the colour is in the text; at Regular, the strokes are too thin to show the hue. The height and padding keep it from looking cramped.
- Place pills at the end of a row or beside a title. Use at most one per row.
