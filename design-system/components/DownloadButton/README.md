Download control for lessons and notes. Used at the end of `LessonRow`.

- **Idle:** `download-simple` in `ink-secondary`. Tap to download.
- **Downloading:** a 24px `ProgressRing` with an × inside. The label reads "Downloading, 60%. Cancel"; tap cancels.
- **On the phone:** `arrow-circle-down` in Fill, `accent` — Fill means "on". Tap offers to remove it.
- Downloads happen in the background; the ring is only progress, never a blocker.

### More states
- `queued` — clock, "Waiting to download".
- `paused` — Wi-Fi off icon, "Waiting for Wi-Fi" (with Wi-Fi only on).
- `failed` — retry arrow in `danger`, `onRetry`.
Each also says it in words in the row's meta.
