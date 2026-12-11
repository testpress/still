**DateField** is a field for a date or a time, using the phone's own picker.

**Provide** `value` (`'YYYY-MM-DD'`, or `'HH:MM'` in 24-hour time with `type="time"`) and `onChange`. Optional: `label`, `type`, `min`, `max`, `placeholder`, `helper`, `error`.

- **It opens the phone's own picker.** Students already know it, and it supports screen readers, locales and keyboards. still. doesn't draw its own calendar.
- **Values are shown in Indian format:** "Sun, 2 May 2027" and "4:30 PM".
- **Use `min` and `max`** to prevent impossible dates, such as an exam in the past or a birth date this year. Also validate on submit, and explain the problem in `error`.
- **It looks like every other field:** the same box, label, helper and error.
