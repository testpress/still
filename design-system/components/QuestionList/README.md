**QuestionList** shows every question of a practice quiz as a list: number, status in words, the first two lines of the question, and a flag when marked. Filters with counts sit above.

**Provide** `questions` (`{ stem, state, marked }`), `current` and `onJump`. Optional: `filter` / `onFilterChange`, `filters={false}`, `lang`.

- States during a quiz: `answered`, `unanswered`, `unvisited`. After grading: `correct`, `wrong`, `skipped`. The filters change with them.
- **Use it for practice quizzes and chapter tests.** For full mocks of a real exam, use `QuestionPalette`, which follows the exam's own screen.
- Each row is one button; there is no separate "Go to question" button. The current question has a `surface-accent` fill.
- Status is always a word with an icon. Correct and wrong also use `success` and `danger`.
- Rows are separated by `border-subtle` lines, because a quiz list is long and dense.
- Show it full screen with the timer in the bar and **Submit quiz** in an `ActionBar`.
