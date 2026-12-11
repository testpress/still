**Snackbar** shows a brief, non-blocking confirmation at the bottom of the screen.

**Provide** `message`. Optional: one `action` with `onAction`.

- It uses `surface-inverse`. The action uses the accent's light tint so it stays readable on the dark fill.
- Place it `space-4` above the bottom navigation, inset by `margin-screen`.
- It enters with `duration-medium`/`ease-enter` and leaves after about 4 seconds.
- Keep it to one line where possible. Errors that need a decision belong in a `Dialog`.
