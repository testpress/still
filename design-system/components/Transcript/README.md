**Transcript** shows the lesson's spoken text, synchronised with the video.

**Provide** `segments` (`{t: seconds, text}`), `current` (playhead) and `onSeek`.

Optional: `query` (highlights matches and fades the rest), `follow` (keeps the current line in view; on by default), `generated` (shows "AI · Auto transcript · may have errors"; on by default).

- Times on the left in tabular figures. The current line is `ink` on a `surface-secondary` fill, with its time in `accent`; other lines are `ink-secondary`.
- Tapping a line seeks the video to it.
- Search is a `SearchField` above it. Matches are bold; other lines fade to 45% but stay visible for context.
- It is a tab under the player ("Summary · Transcript · Up next · Doubts").
