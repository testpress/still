**SolutionBlock** shows the worked solution under a question in review.

**Provide** children (paragraphs, maths, figures, styled as `.st-content`). Optional: `video` (`poster`, `duration`, `teacher`) and `onPlayVideo`.

- It is one object, so it has a surface: `surface-secondary`, `radius-lg`, 20px padding. The title "Solution" is in `title-s`.
- A video solution, if there is one, comes first as a compact row: 88px thumbnail, "Video solution", teacher · duration, and a play icon in `accent`.
  The whole row is the button.
- Text in `body-l`, maths at `math-scale`. Display equations scroll sideways if they are wider than the column.
- Where it helps, explain why the wrong options are wrong ("Option A ignores that velocity grows").
