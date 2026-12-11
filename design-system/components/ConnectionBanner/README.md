**ConnectionBanner** is a thin line under the top bar that reports the connection status.

**Provide** `status` (`offline` · `slow` · `online`). Optional: `action` + `onAction`.

- **Offline:** "You're offline · Downloads still work" on `surface-secondary`. It stays while the phone is offline.
- **Slow:** `warning-subtle`, "Videos play in lower quality".
- **Back online:** `success-subtle`; it fades out after 3 seconds.
- Never show connection status as a dialog. The banner must not cover content or block features that still work.
