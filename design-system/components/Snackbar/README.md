A brief, non-blocking confirmation at the bottom of the screen.

**Provide** `message`; optionally one `action` with `onAction`.

- On `surface-inverse`; the action uses the accent's light tint so it stays legible on dark.
- Place `space-4` above the bottom navigation, inset by `margin-screen`. It enters with `duration-medium`/`ease-enter` and leaves after about 4 seconds.
- One line where possible. Errors that need a decision belong in a `Dialog`.
