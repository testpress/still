**LessonRow** is one item in a course's chapter list: a video, notes, a test, a quiz, an assignment, a live class or audio.

It shows **what the item is, how long it takes, whether the student has finished it, and whether it is downloaded.**

**Provide** `type`, `title` and `onClick`, usually with `index` and `meta` (duration, pages, questions). Optional: `thumbnail`, `status`, `progress`, `playing`, `download`, `live`, `locked`.

It is built on `ListRow`, so the pressed, selected and disabled states work the same way.

### Type

- The leading visual is a 40px tile with the type's icon, or a 16:9 `thumbnail`. The icons are
  `play-circle` video, `file-text` notes, `exam` test, `clipboard-text` quiz, `upload-simple` assignment, `video-camera` live, `headphones` audio.
- With `thumbnail={{}}` the row shows the `ContentCover` for its type. With `thumbnail={{ src }}` it shows the picture.
- The meta line starts with the type in words ("Notes · PDF · 6 pages"), so it never relies on the icon alone.
- `index` ("3.") comes before the title, in the title's colour, with tabular figures; it is part of the name.
- **Use one leading style per list.** Inside a `ChapterGroup`, use tiles. They are the same 40px as the chapter ring, so the header and lessons share one column and the text aligns.
- Use thumbnails for lists of videos and for lists that mix types (recently opened, search results). Never mix tiles and thumbnails.

### Done, in progress, playing

- **Done** (`status="done"`): a 16px `success` tick on the bottom-right corner of the leading visual, with a `surface` ring so it sits on top.
- Tiles and thumbnails get the same tick. A watched thumbnail no longer shows its duration and progress bar.
- Screen readers announce "Done." before the details. The meta line doesn't repeat "Done".
- **In progress:** videos show watched progress on the thumbnail; other types show "40% ·" in the meta line.
- **Playing** (`playing`): the row is selected: `surface-accent` fill, title in `accent-ink`, meta "Playing · 11 min left". One per list.

### Downloads

- `download` adds a `DownloadButton` at the end: ↓ to download, then a ring with the percentage (tap to cancel).
- Once downloaded, it shows a filled `arrow-circle-down` in `accent` (tap to remove).

### Live classes

- **Upcoming:** the meta line starts with the time ("Today, 6:00 PM"). A bell toggle at the end sets a reminder.
- **Live now:** a `danger` "Live" pill at the end; meta "Live now".
- **Recorded:** shown as a normal video.

### Locked

- `locked="buy"`: part of a paid plan. It stays tappable (to explain how to unlock) and shows a lock icon. The meta line says so: "Pro · 16 min".
- `locked="release"` + `releaseDate`: not released yet. Disabled, with meta "Releases 8 December".

### Offline

`offline`: with no connection, a lesson that isn't downloaded is dimmed, shows **Needs internet** and can't be opened. Downloaded lessons stay normal.
