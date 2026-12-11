**StepIndicator** shows the current step in a short flow such as sign-up, checkout or profile setup.

**Provide** `steps` (names) and `current` (1-based).

- It shows "**Step 2 of 4** · Mobile number" in `body-s`, then one 4px segment per step.
- Completed and current segments use `accent`; the rest use `surface-tertiary`.
- Use 2–5 steps. If a flow needs more, split it.
- Back always returns to the previous step and keeps the answers.
