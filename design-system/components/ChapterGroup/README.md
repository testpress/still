A chapter in a course: a header that says how far you've got, and a collapsible list of `LessonRow`s.

**Provide** `number`, `title`, `done`, `total`; optionally `duration`, `defaultOpen`, children.

- Header: a 40px `ProgressRing` — the same size as the lesson tiles, so the header and its lessons share one leading column — with the chapter number inside (a ✓ in `success` once all done), the title in `title-s`, and "2 of 7 done · 2 h 10 min" in `body-s`/`ink-tertiary`. A caret turns as it opens.
- The header is a 64px button with `aria-expanded`; the whole header toggles.
- Open the chapter the learner is in; keep the rest closed. Finished chapters stay closed.
- Chapters are separated by 8px — no dividers, no cards.
