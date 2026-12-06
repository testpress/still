**Downloads** — the list, choosing quality, offline, freeing up space.

### Downloads
`StorageMeter` on top, then lessons grouped by course with size. Each row says its state in words as well as the icon: downloading (ring), **Waiting for Wi-Fi**, **Couldn't finish · Tap to retry**, done (filled).

### First download
A `BottomSheet`: Data saver 240p / Standard 480p / HD 720p **with sizes**, "Download on Wi-Fi only" (on by default), and the button says the size: "Download · 180 MB". Asked once; later in Download settings.

### Offline
`ConnectionBanner` under the top bar. Downloaded lessons stay normal and tappable; everything else dims and says **Needs internet** (`LessonRow offline`). Nothing pops up.

### Free up space
`StorageMeter` with the warning, then safe groups to remove — finished lessons, not opened in 30 days, PDFs — each with its size. The button says how much: "Remove 1.8 GB" (secondary, danger). Progress and notes are never deleted.

### Rules
- Default to Standard quality and Wi-Fi only: most students are on shared mobile data.
- Downloads expire with the course; say so on the row a week before ("Expires 31 May").
