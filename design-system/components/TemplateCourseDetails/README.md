**Course details template:** one course, with its description, the student's progress (or the price) and the syllabus.

### Phone · enrolled

1. **TopBar** standard: back, Save (`bookmark-simple`), Share. The bar shows no title until the course title scrolls away.
2. **Cover:** `Media` 16:9, `radius-md`, inside the screen margin.
3. **Head:**
   - The title in `title-l` and the teacher (`Avatar` 32 + name and experience).
   - The facts in `body-s` ("48 lessons · 12 tests · 18 h · English and हिन्दी").
   - **Your progress** as a `ProgressBar` with the percentage.
4. **Tabs**, sticky: Overview · Lessons 48 · Tests 12 · Notes · Doubts 3. Opens on Lessons.
5. **Lessons:** `ChapterGroup`s of `LessonRow`s. The current chapter is open, and the playing lesson is selected.
6. **ActionBar:** one tactile button, "Continue · Velocity and speed". The BottomNav is hidden on this screen.

### Tablet · not yet bought

- Two panes. The **360px side pane** has the cover, the head and a **buy block** (`surface-secondary`, `radius-lg`).
- The buy block shows the price in `title-l` with the old price struck through, the terms in `body-s`, **Buy course** (tactile) and **Watch a free lesson** (secondary).
- The side pane stays fixed while the syllabus scrolls.
- The syllabus shows **free previews as available** ("Free preview · 9 min") and paid lessons with a lock.
- Locked lessons are tappable, so they can explain how to unlock them.

### Rules

- Enrolled: show progress and Continue. Not enrolled: show the price and Buy. Never both.
- Exactly one tactile button: Continue or Buy.
- On phones, the main action is in the `ActionBar`. On tablets, it is in the side pane.
