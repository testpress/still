**NumericAnswer** takes a numerical answer, such as JEE Main section B or NEET-style integer questions: one number, with an optional unit.

**Provide** `value` and `onChange`. Optional: `unit`, `helper`, and `review: { correct, tolerance }` after submission.

- It is a `TextField` labelled "Your answer", with the decimal keypad (`inputMode="decimal"`) and the unit fixed at the end.
- The helper says what is accepted: "Enter a number, up to 2 decimal places".
- **Review** uses the same blocks as `AnswerOptions`: the student's value with ✓ or ×.
- If the answer was wrong or blank, the correct value is shown below it. `tolerance` sets how close an answer must be to count as correct.
