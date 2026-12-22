**App states template:** how the app behaves when something goes wrong.

1. **Offline, on a normal screen:** a `ConnectionBanner` line. Downloaded content works; everything else shows "Needs internet". No dialogs.
2. **Opening something that needs the internet:** `SystemState kind="offline"`, with Try again and Go to downloads.
3. **Server error:** `SystemState kind="error"`: "Something went wrong on our side", a note that progress is saved, and an error code for support.
4. **Update required:** `SystemState kind="update"`. It is the only screen without a back arrow.

`SystemState` also covers maintenance, signed out and not found. Full-screen states use `fill`, so their buttons sit at the bottom.

### Rules

- Errors take responsibility; they never blame the student.
- Never lose work: answers, notes and progress are saved on the phone first and synced later. Say so when it matters ("your progress is saved").
- Retry automatically when the connection returns; don't make the student tap.
