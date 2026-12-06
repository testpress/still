**App states** — what the app does when things go wrong.

1. **Offline, on a normal screen:** a `ConnectionBanner` line; downloaded things work, others say "Needs internet". No dialogs.
2. **Opening something that needs the internet:** `SystemState kind="offline"` — Try again, Go to downloads.
3. **Our error:** `SystemState kind="error"` — "Something went wrong on our side", progress saved, error code for support.
4. **Update required:** `SystemState kind="update"` — the only screen without a back arrow.

Also in `SystemState`: maintenance, signed out, not found.

### Rules
- Blame the system, not the student.
- Never lose work: answers, notes and progress are saved locally first and synced later. Say so when it matters ("your progress is saved").
- Retry on its own when the connection returns; don't make them tap.
