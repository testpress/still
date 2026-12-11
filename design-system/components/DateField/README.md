**DateField** — a date or time, picked with the phone's own picker.

**Provide** `value` (`'YYYY-MM-DD'`, or `'HH:MM'` in 24-hour time with `type="time"`) and `onChange`. Optional: `label`, `type`, `min`, `max`, `placeholder`, `helper`, `error`.

- **The phone's own picker opens.** Students already know it, and it handles screen readers, locales and keyboards. We don't draw our own calendar.
- **Shown the Indian way:** "Sun, 2 May 2027" and "4:30 PM".
- **Use `min` and `max`** to stop impossible dates, like an exam in the past or a birth date this year. Still check on submit, and explain in `error`.
- **It looks like every other field:** the same box, label, helper and error.
