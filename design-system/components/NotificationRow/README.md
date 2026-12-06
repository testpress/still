**NotificationRow** — one notification.

**Provide** `kind` (`live` · `doubt` · `result` · `lesson` · `test` · `payment` · `notice` · `download`), `title`, `time`; optional `body` (two lines max), `unread`, `action` + `onAction`, `onClick`.

- The icon tile says what kind it is; live is the only red one.
- Unread: title in Medium, accent dot. Opening it marks it read.
- **One action, only when it's time-sensitive** ("Join" for a class that's live now). It sits under the text, aligned with it.
- Grouped Today / Earlier, newest first. "Mark all as read" sits on the Today header.
