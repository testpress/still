**BatchSwitcher** lets students who are in more than one batch choose which batch the app shows.

**Provide** `batches` (`{ id, name, detail, ended }`), `value` and `onChange`.

- **It appears only with two or more batches.** With one batch it renders nothing, so no fallback is needed.
- **The batch name is the Home heading**, with a small caret. Tapping it opens a sheet listing the batches.
- **The current batch is selected and shows a check.**
- Ended batches are listed under "Ended — still available to revise", because students return to old notes and tests.
- Switching changes Home, Courses, Tests and Schedule together. Keep the student on the same tab.
- Remember the last batch chosen.
