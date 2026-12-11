**Radio** selects exactly one option from a short list. Use `RadioGroup`; use a single `Radio` only in a custom layout.

**Provide** `RadioGroup` with `label` (the question), `options`, `value` and `onChange`. Optional: `error`.

- 22px circle outlined in `border-control`. When selected, it is filled with `accent` and has an 8px `on-accent` centre, matching a checked `Checkbox`.
- Rows work like `Checkbox` rows: 48px minimum, the whole row is tappable, an optional `description` in `body-s`, and no gap between rows.
- The group's `label` is the question, in `caption`, `ink-secondary`. It is a real `<fieldset>`/`<legend>`, so screen readers announce it.
- **Use for 2–6 options.** For more than six, or options that need search (states, colleges), use `SelectField`.
- **Don't pre-select** when the answer is personal (which exam, which batch). Pre-select a sensible default for settings (video quality).
- **Show the error only after the student tries to continue.** Every circle gets a `danger` ring, and the message appears below with an icon.
- Pass `lang` on options in Indian scripts so they get the taller line heights.
- Test questions use `AnswerOptions`, not Radio. Radio is for forms and settings.
