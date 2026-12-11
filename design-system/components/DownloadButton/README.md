**DownloadButton** downloads a lesson or notes for offline use. It is used at the end of `LessonRow`.

- **Idle:** `download-simple` in `ink-secondary`. Tap to download.
- **Downloading:** a 24px `ProgressRing` with an × inside. The label reads "Downloading, 60%. Cancel"; tapping cancels.
- **Downloaded:** `arrow-circle-down` in Fill, `accent` (Fill means "on"). Tapping offers to remove the download.
- Downloads run in the background. The ring shows progress only and never blocks the screen.

### More states

- `queued`: clock, "Waiting to download".
- `paused`: Wi-Fi off icon, "Waiting for Wi-Fi" (when Wi-Fi only is on).
- `failed`: retry arrow in `danger`, `onRetry`.

Each state is also described in words in the row's meta line.
