Switches between 2–4 views of the same content (Upcoming / Attempted / Missed).

**Provide** `options` (strings or `{value, label}`), `value`, `onChange`; `fullWidth` to span the content width.

- The selected segment uses `surface-accent-strong` with `accent-ink`; the track is `surface-secondary`.
- Use for views, not for filters that combine — those are `Chip`s. For different kinds of content on one screen, use `Tabs`.
- Give it a `label` ("Tests"). Keyboard: ← → move and select, Home and End jump to the ends.
