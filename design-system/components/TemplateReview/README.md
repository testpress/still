**Solutions review template:** after a test, it shows what the student answered, the correct answer and the explanation. It follows the Assessment template.

**Principle: the page shows the answer and the solution. Everything else is one tap away.**

### Phone

1. **TopBar** "Solutions", with All questions (`squares-four`), which opens the **overview sheet** (below).
2. `QuestionHeader` (number only), the result pill ("✕ Wrong · −1", "✓ Correct · +4", "Not answered · 0") and an **(i)** `InfoTip`.
3. The question and `AnswerOptions` in review mode: ring, filled key and an inline note, at the same height as when answering.
4. **`SolutionBlock`**, 40px below the options: the video solution (if any) as a compact row, then the worked answer.
5. **ActionBar:** plain "Previous" / "Next". They move **within the current filter**; the filter is already shown, so the buttons don't repeat it.

### Behind (i)

The question type and marking ("Single correct · +4 / −1"), the student's time against the average, and how many students answered correctly.

This is useful context but not needed to understand the answer, so it is kept off the page.

### Overview sheet (All questions)

- Filter chips with counts: All · Correct · Wrong · Not answered · Marked. The filter also controls Previous / Next.
- `QuestionPalette scheme="still"` with graded states and `filter`: the summary ("14 of 20 correct", a green/red bar, a key) and the grid.
- Questions that don't match the filter are dimmed, not removed. Tap a number to go to that question.
- The sheet opens on the current filter, with the current question outlined.

### Tablet

- The **same overview** (chips and graded palette) in a 360px pane, always visible.
- The question, (i) and solution in the reading column.

### Rules

- Review never shows a timer or a submit button, because the test is over.
- Colour on results is acceptable here, because each result is labelled ("Correct", "Wrong · −1"). The overall score elsewhere stays neutral.
- Don't hide the result or the correct answer behind (i); use it only for context.
- Explanations follow the `st-content` rules (reading width, maths scale, figures).
