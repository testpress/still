**TopicRow** is one topic of a chapter, with its mastery level. It opens to show the steps that raise the level.

**Provide** `index`, `title`, `level` and `steps`. Optional: `tag` (a `StatusPill`, such as "High weightage"), `labels`, `defaultOpen`, `open` / `onToggle`, `divider`.

- Each step is `{ icon, title, subtitle, onClick, done }`. Usually two: study the material (`cards` icon), then the quiz (`clipboard-text`).
- **The quiz subtitle states the target**, such as "Score 9 of 14 to reach Practising". Students should know the bar before they start.
- A finished step shows a `success` tick with "Done" for screen readers.
- Topics are rows on `surface`, separated by `border-subtle` lines, not cards. Open one topic at a time on phones.
- Titles use sentence case and wrap to two lines.
- Put the chapter's summary above the list: a `ProgressRing` and "3 of 16 topics mastered".
