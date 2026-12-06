Pick exactly one from a short list. Use `RadioGroup`; reach for a single `Radio` only when building a custom layout.

**Provide** `RadioGroup` with `label` (the question), `options`, `value`, `onChange`; optionally `error`.

- 22px circle outlined in `border-control`. Selected fills with `accent` and an 8px `on-accent` centre — the same filled language as a checked `Checkbox`.
- Same row as `Checkbox`: 48px minimum, whole row tappable, optional `description` in `body-s`, rows stacked with no gap.
- The group's `label` is the question, in `caption`, `ink-secondary`. It's a real `<fieldset>`/`<legend>`, so screen readers announce it.
- **2–6 options.** More than six, or options that need searching (states, colleges) → a select field that opens a bottom sheet.
- **Don't pre-select** when the answer is the person's own (which exam, which batch). Pre-select a sensible default for settings (video quality).
- **Error only after they try to continue.** Every circle rings in `danger` and the message sits below with an icon.
- Pass `lang` on options in Indian scripts so they get the taller line heights.
- Test questions use the answer-option card (coming later), not this. Radio is for forms and settings.
