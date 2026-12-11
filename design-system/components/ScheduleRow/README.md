**ScheduleRow** is one item on the timetable.

**Provide** `time` and `title`. Optional: `end`, `kind` (`live` · `test` · `lesson` · `deadline`), `status` (`upcoming` · `now` · `done` · `missed`), `detail`, `action` + `onAction`, `onClick`.

- **Layout:** the time on the left, then a vertical line, then the item. The line is accent for the item happening now.
- **Status is shown as a word as well as a colour:** *Now* in accent, *Missed* in danger, *Done* in grey.
- **Only the item happening now has a button**, such as *Join*. Other items open on tap.
- For missed live classes, link to the recording in `detail`.
