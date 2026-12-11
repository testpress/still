**SegmentedControl** switches between 2–4 views of the same content, such as Upcoming / Attempted / Missed.

**Provide** `options` (strings or `{value, label}`), `value` and `onChange`. Use `fullWidth` to span the content width.

- The selected segment uses `surface-accent-strong` with `accent-ink`; the track is `surface-secondary`.
- Use it for views. Use `Chip`s for filters that combine, and `Tabs` for different kinds of content on one screen.
- Give it a `label` ("Tests"). Keyboard: ← → move and select; Home and End go to the first and last segments.
