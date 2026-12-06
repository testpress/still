Time left in a test. Calm until it matters.

**Provide** `seconds`; optionally `running`, `warnAt` (default 300 — five minutes), `onEnd`.

- **Plenty of time:** plain `ink` figures with a `timer` icon — no fill, nothing to look at.
- **Last five minutes:** a `warning-subtle` pill with `warning` figures.
- **Last minute:** `danger-subtle` with `danger` figures.
- **Never blinks, pulses or counts in red from the start.** Panic costs marks.
- The change happens once, with a light haptic tap. Screen readers hear "5 minutes left" and "1 minute left" — not every second.
- `label-l`, tabular figures, `m:ss` (or `h:mm:ss` over an hour). Sits at the end of the test's top bar.
- `onEnd` fires at zero; the test submits itself and says so.
