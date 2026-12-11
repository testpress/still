**ProgressRing** shows circular progress: course completion, a chapter's progress or a download.

**Provide** `value` (0–100), `size` and `label`. Optional: `stroke`, `tone` (`accent` or `success`), and centre content.

- Track in `surface-tertiary`; fill in `accent` with round ends, starting at 12 o'clock. Changes animate over `duration-medium`.
- Use `success` only for "complete" (a finished chapter).
- Sizes: 64 for a course summary (percentage inside, in `label`), 32 for chapter headers (number inside), 24 for downloads (× inside).
- Always give it a `label`, such as "Course 45% complete".
- For a single value across the full width, use `ProgressBar`.
