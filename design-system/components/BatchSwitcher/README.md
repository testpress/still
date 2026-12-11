**BatchSwitcher** — for students in more than one batch.

**Provide** `batches` (`{ id, name, detail, ended }`), `value`, `onChange`.

- **It only appears with two or more batches.** With one batch it renders nothing, so don't build a fallback.
- **The batch name is the heading** of Home, with a small caret. Tap it to open a sheet of batches.
- **The current batch is selected with a check.** Ended batches sit below "Ended — still available to revise", because students go back to old notes and tests.
- Switching changes Home, Courses, Tests and Schedule together. Keep the student on the same tab.
- Remember the last batch chosen.
