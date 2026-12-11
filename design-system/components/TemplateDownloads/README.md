**Downloads template:** the downloads list, choosing quality, offline use, and freeing space.

### Downloads

`StorageMeter` at the top, then lessons grouped by course, with sizes.

Each row shows its state in words as well as with the icon: downloading (ring), **Waiting for Wi-Fi**, **Couldn't finish · Tap to retry**, done (filled).

### First download

- A `BottomSheet` with Data saver 240p / Standard 480p / HD 720p, **with sizes**, and "Download on Wi-Fi only" (on by default).
- The button shows the size: "Download · 180 MB".
- It is asked once; after that the choice is in Download settings.

### Offline

- A `ConnectionBanner` under the top bar.
- Downloaded lessons look normal and can be opened. Everything else is dimmed and shows **Needs internet** (`LessonRow offline`). No pop-ups.

### Free up space

- `StorageMeter` with the warning, then groups that are safe to remove, each with its size: finished lessons, lessons not opened in 30 days, PDFs.
- The button states the amount: "Remove 1.8 GB" (secondary, danger). Progress and notes are never deleted.

### Rules

- Default to Standard quality and Wi-Fi only, because most students use shared mobile data.
- Downloads expire with the course. Show this on the row a week before ("Expires 31 May").
