**NotificationRow** is one notification.

**Provide** `kind` (`live` · `doubt` · `result` · `lesson` · `test` · `payment` · `notice` · `download`), `title` and `time`. Optional: `body` (two lines at most), `unread`, `action` + `onAction`, `onClick`.

- The icon tile shows the kind. Live is the only red icon.
- Unread: the title is in Medium, with an accent dot. Opening a notification marks it as read.
- **Add one action only when it is time-sensitive**, such as "Join" for a class that is live now. It sits under the text, aligned with it.
- Group notifications under Today and Earlier, newest first. "Mark all as read" is on the Today header.
