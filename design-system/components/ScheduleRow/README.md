**ScheduleRow** — one thing on the timetable.

**Provide** `time`, `title`. Optional: `end`, `kind` (`live` · `test` · `lesson` · `deadline`), `status` (`upcoming` · `now` · `done` · `missed`), `detail`, `action` + `onAction`, `onClick`.

- **Time on the left, then a line, then what it is.** The line turns accent for the thing happening now.
- **Status is a word, not only a colour:** *Now* in accent, *Missed* in danger, *Done* in grey.
- **Only "now" gets a button**, such as *Join*. Everything else opens on tap.
- Missed live classes should point to the recording in `detail`.
