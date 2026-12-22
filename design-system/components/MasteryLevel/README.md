**MasteryLevel** shows how well a student knows a topic: three short segments, filled up to the level, and the level in words.

**Provide** `level` (0–3). Optional: `labels` (one word per level, from 0), `max`, `showLabel`.

- Default words: Not started, Learning, Practising, Mastered. An institute may rename them, for example Bronze, Silver and Gold. Keep one set across the app.
- Fill means "on": filled segments are `accent-ink`, empty ones `surface-tertiary`. The top level also sets the word in `accent-ink`.
- Levels are earned by quiz scores, never by time spent or cards viewed. State the target where the next level is earned: "Score 9 of 14 to reach Practising".
- Keep the word visible. Use `showLabel={false}` only where the level is written next to it.
- Screen readers hear "Practising, level 2 of 3".
