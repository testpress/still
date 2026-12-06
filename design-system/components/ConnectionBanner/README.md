**ConnectionBanner** — a thin line under the top bar about the connection.

**Provide** `status` (`offline` · `slow` · `online`); optional `action` + `onAction`.

- **Offline:** "You're offline · Downloads still work" on `surface-secondary`. Stays while offline.
- **Slow:** `warning-subtle`, "Videos play in lower quality".
- **Back online:** `success-subtle`, fades away after 3 seconds.
- Never a dialog, never covers content, never blocks what still works.
