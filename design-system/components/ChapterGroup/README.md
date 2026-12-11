**ChapterGroup** is a chapter in a course: a header showing progress, and a collapsible list of `LessonRow`s.

**Provide** `number`, `title`, `done` and `total`. Optional: `duration`, `defaultOpen`, children.

- The header has a 40px `ProgressRing`, the same size as the lesson tiles, so the header and lessons share one leading column.
- The ring shows the chapter number inside, or a ✓ in `success` once all lessons are done.
- Then the title in `title-s`, and "2 of 7 done · 2 h 10 min" in `body-s`/`ink-tertiary`. A caret rotates when the chapter opens.
- The header is a 64px button with `aria-expanded`; tapping anywhere on it toggles the chapter.
- Open the chapter the student is currently in, and keep the rest closed. Finished chapters stay closed.
- Chapters are 8px apart, with no dividers or cards.
