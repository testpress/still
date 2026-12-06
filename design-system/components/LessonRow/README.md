One item in a course's chapter list: a video, notes, a test, a live class or audio. It says **what it is, how long, whether you've done it, and whether it's on your phone.**

**Provide** `type`, `title`, `onClick`; usually `index` and `meta` (duration, pages, questions); then any of `thumbnail`, `status`, `progress`, `playing`, `download`, `live`, `locked`.

Built on `ListRow`, so pressed, selected and disabled behave the same.

### What it is
- Videos with a cover use a 16:9 `thumbnail`; everything else gets a 40px tile with the type's icon: `play-circle` video, `file-text` notes, `exam` test, `video-camera` live, `headphones` audio.
- The meta line starts with the type in words — "Notes · PDF · 6 pages" — so it never relies on the icon alone.
- `index` ("3.") sits before the title in the title's own colour, tabular — it's part of the name.
- **One leading style per list.** Inside a `ChapterGroup`, use tiles: they're the same 40px as the chapter ring, so header and lessons share one column and the text lines up. Use thumbnails only for lists that are all videos (recently watched, search results) — never mix the two.

### Done, in progress, playing
- **Done** (`status="done"`): one signal only — a 16px `success` tick on the bottom-right corner of the leading visual, ringed in `surface` so it reads as sitting on top. Tiles and thumbnails get the same tick; a watched thumbnail drops its duration and progress bar, since both are finished. Screen readers hear "Done." before the details. No extra "Done" text in the meta line — the tick says it.
- **In progress**: videos show watched progress on the thumbnail; other types show "40% ·" in the meta line.
- **Playing** (`playing`): the row is selected — `surface-accent` fill, title in `accent-ink`, meta "Playing · 11 min left". One per list.

### On the phone
- `download` adds a `DownloadButton` at the end: ↓ to download → a ring with the percentage (tap to cancel) → a filled `arrow-circle-down` in `accent` once it's on the phone (tap to remove).

### Live classes
- **Upcoming**: meta leads with the time ("Today, 6:00 PM"); a 🔔 toggle at the end sets a reminder.
- **Live now**: a `danger` "Live" pill at the end; meta "Live now".
- **Recorded**: becomes a normal video.

### Locked
- `locked="buy"` — part of a paid plan: stays tappable (to explain how to unlock), with a lock icon. Say it in the meta: "Pro · 16 min".
- `locked="release"` + `releaseDate` — not out yet: disabled, meta "Releases 8 December".

### Offline
`offline` — when there's no connection, a lesson that isn't downloaded dims, says **Needs internet** and can't be opened. Downloaded lessons stay normal.
