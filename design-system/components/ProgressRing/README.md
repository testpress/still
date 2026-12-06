Circular progress — course completion, a chapter's progress, a download.

**Provide** `value` (0–100), `size`, `label`; optionally `stroke`, `tone` (`accent` or `success`), and centre content.

- Track in `surface-tertiary`, fill in `accent` with round ends, starting at 12 o'clock. Moves in `duration-medium`.
- `success` only for "complete" (a finished chapter).
- Sizes: 64 for a course summary (percentage inside in `label`), 32 for chapter headers (number inside), 24 for downloads (× inside).
- Always give it a `label` — "Course 45% complete".
- For a long single value across the width, use `ProgressBar`.
