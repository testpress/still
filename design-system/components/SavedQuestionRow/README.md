**SavedQuestionRow** is one question kept for revision: a mistake from a test, or a question the student saved.

It says why the question is here and where it came from, shows the start of the question, and whether it's understood now.

**Provide** `stem` and `reason` (`wrong` · `skipped` · `saved`). Optional: `from` ("Mock test 3"), `when`, `subject`, `understood`, `onClick`, `divider`, `lang`.

- **Why it is here, in words:** Wrong (`danger`, with a cross), Not answered, or Saved (a filled bookmark). Colour is never the only signal.
- **Understood** adds a `success` tick at the end of the top line, and the question text turns `ink-secondary`.
- Understood questions stay in the list until the student clears them, so nothing disappears without notice.
- The whole row is one button that opens the question. There are no buttons inside the row.
- Group rows by chapter in a `ListSection` titled with the chapter and its count, such as "Kinematics · 2". Use `subject` only in lists that mix subjects without grouping.
- Rows are separated by `border-subtle` lines, because the list is long and dense.
- Write the question in `.st-content`, so maths and Indian scripts render as in tests.
