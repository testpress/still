**Solutions review** — after a test: what you answered, what was right, and why. The other half of Assessment.

**Principle: the answer and the solution are the page. Everything else is one tap away.**

### Phone
1. **TopBar** "Solutions", with All questions (`squares-four`) — opens the **overview sheet** (below).
2. `QuestionHeader` (number only), the result pill — "✕ Wrong · −1", "✓ Correct · +4", "Not answered · 0" — and an **(i)** `InfoTip`.
3. The stem and `AnswerOptions` in review mode — ring, filled key and an inline note; same height as when answering.
4. **`SolutionBlock`** — 40px below the options; video solution (if any) as a compact row, then the worked answer.
5. **ActionBar** — plain "Previous" / "Next". They move **within the current filter**; the filter already says which, so the buttons don't repeat it.

### Behind (i)
Question type and marking ("Single correct · +4 / −1"), your time against the average, and how many got it right. Useful, but not needed to understand the answer — so off the page.

### Overview sheet (All questions)
- Filter chips — All · Correct · Wrong · Not answered · Marked, with counts. The filter also drives Previous / Next.
- `QuestionPalette scheme="still"` with graded states and `filter`: the summary ("14 of 20 correct", green/red bar, key) and the grid. Non-matching questions dim, never disappear. Tap a number to jump.
- Opens on the current filter, current question outlined.

### Tablet
- The **same overview** (chips + graded palette) in a 360px pane, always visible.
- The question, (i) and solution in the reading column.

### Rules
- Review never shows a timer or a submit — the test is over.
- Colour on results is fine here: each one is labelled ("Correct", "Wrong · −1"). The overall score elsewhere stays neutral.
- Don't hide the result or the correct answer behind (i) — only context.
- Explanations are content — `st-content` rules apply (reading width, maths scale, figures).
