**ExamCalculator** is the on-screen calculator that some exams provide.

**Provide** `kind` (`basic` or `scientific`). Optional: `onClose`, `title`.

- **Use it only in tests whose real exam has a calculator.** CAT and GATE have one; JEE Main, NEET and the bank exams don't.
- Providing one in a JEE mock would train students to rely on a tool the real exam doesn't allow.
- **`basic` copies the TCS iON calculator used in CAT-style exams.** It calculates each step as keys are pressed.
- `basic` has memory keys (MC MR MS M+ M−) and the same `%`, `√` and `1/x` behaviour as the exam. The tall `=` key and wide `0` key match the exam layout.
- **`scientific` follows the GATE virtual calculator.** The student types the whole expression, then presses `=`.
- `scientific` has Deg/Rad, trigonometry and its inverses, log/ln, powers and roots, n!, π, e and mod. Open brackets are closed automatically.
- **Don't rearrange the keys.** Only the visual style is still.'s; the layout is the exam's.
- **"Math error"** appears for impossible results, such as division by zero. An **M** in the display means a number is stored in memory.
- It also works with a keyboard: digits, `+ − * /`, Enter, Backspace, and Esc to clear.
- **Phones:** dock it below the question, so the question stays readable. Closing it shows Previous / Save and next again.
- **Tablets:** it stays open beside the question, in place of the palette.
