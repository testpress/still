**Transcript** — the lesson's words, synced to the video.

**Provide** `segments` (`{t: seconds, text}`), `current` (playhead), `onSeek`. Optional `query` (highlights matches, fades the rest), `follow` (keeps the current line in view, default on), `generated` (shows "AI · Auto transcript · may have errors", default on).

- Time on the left in tabular figures; the current line in `ink` on a soft `surface-secondary` fill with its time in `accent`; other lines `ink-secondary`.
- Tap a line to jump the video there.
- Search sits above it as a `SearchField`. Matches are bolded; non-matches fade to 45% but stay, so context is never lost.
- Lives as a tab under the player ("Summary · Transcript · Up next · Doubts").
