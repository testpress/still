**Learning template:** watching a lesson. The video comes first, with everything else below it.

### Phone · portrait

1. **VideoPlayer**, fixed at the top **edge to edge** (no corner radius, no margin), under a black status bar. It doesn't scroll away.
2. **Lesson info:** "Motion in a straight line · Lesson 2 of 7" in `body-s`, the title in `title-m`, and the teacher.
3. **Lesson actions:** a `ChipRow` 16px under the teacher.
   - Save (toggles to Fill), Download, Notes PDF and Ask a doubt.
   - These are chips, not buttons, because the main activity is watching the video.
4. **Tabs:** *Up next* · *Notes* · *Doubts 2*.
   - The bar is 8px below the chips, so the labels are about 24px away (the bar includes its own space).
   - Up next lists the rest of the chapter as `LessonRow`s. Doubts lists questions with the time they refer to ("At 06:12").
5. No bottom navigation and no ActionBar, so nothing competes with the video. When the video ends, the next lesson's row is the next step.

### Tablet · expanded

- The player is in the main column with its normal `radius-md`. Info, actions and doubts follow below it.
- A **360px side pane** shows the chapter (`ChapterGroup`) with the playing lesson selected. Tapping another lesson switches to it on the same screen.
- A thin line separates the panes.

### Phone · landscape

- **The video fills the screen**, with black around it and no app interface. Rotating back returns to the same position in portrait.

### Rules

- The player is always dark; the page around it follows the app theme.
- "Ask a doubt" in the player and in the actions do the same thing: open the doubt composer with the current time attached.
- Up next shows the rest of the chapter, not recommendations.
