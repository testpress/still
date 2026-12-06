Numerical-value answer (JEE Main section B, NEET-style integer questions): one number, optional unit.

**Provide** `value`, `onChange`; optionally `unit`, `helper`; `review: { correct, tolerance }` after submitting.

- A `TextField` labelled "Your answer", with the decimal keypad (`inputMode="decimal"`) and the unit fixed at the end.
- The helper says what's accepted: "Enter a number, up to 2 decimal places".
- **Review** uses the same blocks as `AnswerOptions`: your value with ✓ or ×, and — if it was wrong or blank — the correct value below it. `tolerance` decides how close counts as correct.
