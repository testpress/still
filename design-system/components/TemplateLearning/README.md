**Learning** — watching a lesson. The video leads; everything else waits below it.

### Phone · portrait
1. **VideoPlayer**, pinned at the top **edge to edge** (no corner radius, no margin), under a black status bar. It doesn't scroll away.
2. **Lesson info** — "Motion in a straight line · Lesson 2 of 7" in `body-s`, the title in `title-m`, the teacher.
3. **Lesson actions** — 16px under the teacher, a `ChipRow`: Save (toggles to Fill), Download, Notes PDF, Ask a doubt. Chips, not buttons: none of them is *the* action — watching is.
4. **Tabs** — the bar 8px below the chips, so the labels sit about 24px away (the bar carries its own space) — *Up next* · *Notes* · *Doubts 2*. Up next lists the rest of the chapter as `LessonRow`s; Doubts lists questions with the second they were asked ("At 06:12").
5. No bottom nav and no ActionBar — nothing competes with the video. When the video ends, the next lesson's row is the next step.

### Tablet · expanded
- The player sits in the main column with its normal `radius-md`; info, actions and doubts flow below it.
- A **360px side pane** holds the chapter (`ChapterGroup`) with the playing lesson selected — tap another to switch without leaving. A hairline separates the panes.

### Phone · landscape
- **The video takes the whole screen** — black around it, no app chrome. Rotating back returns to portrait exactly where you were.

### Rules
- The player is always dark; the page around it follows the app theme.
- "Ask a doubt" in the player and in the actions do the same thing: open the doubt composer with the current second attached.
- Up next shows what's left in the chapter, not recommendations.
