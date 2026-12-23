**LiveCard** shows a live class in a schedule.

**Provide** `title` and `status` (`upcoming` · `live` · `ended`). Optional: `teacher`, `subject`, `when` ("6:30 pm"), `startsIn` ("in 2 h"), `viewers`, `reminded` + `onRemind`, `onJoin`, `recording` + `onWatch`.

- A `surface-raised` card with `elevation-1`, `radius-lg`.
- **Live:** a `LiveBadge` with the viewer count, and **Join class** as the screen's one primary button.
- **Upcoming:** the time and "in 2 h", with **Remind me** (secondary). Once set, it changes to a tonal "Reminder set" button with a ringing bell.
- **Ended:** the title changes to `ink-secondary`. It shows **Watch recording**, or "Recording ready in about 30 min".
- Group cards under Today / Tomorrow / Yesterday, with live classes first.
