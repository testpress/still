**Course details** — one course: what it is, how far you've got (or what it costs), and its syllabus.

### Phone · enrolled
1. **TopBar** standard — back, Save (`bookmark-simple`), Share. No title until the course title scrolls away.
2. **Cover** — `Media` 16:9, `radius-md`, inside the screen margin.
3. **Head** — title in `title-l`; teacher (`Avatar` 32 + name and experience); facts in `body-s` ("48 lessons · 12 tests · 18 h · English and हिन्दी"); **Your progress** `ProgressBar` with the percentage.
4. **Tabs**, sticky — Overview · Lessons 48 · Tests 12 · Notes · Doubts 3. Opens on Lessons.
5. **Lessons** — `ChapterGroup`s of `LessonRow`s; the chapter you're in is open, the playing lesson selected.
6. **ActionBar** — one tactile button: "Continue · Velocity and speed". The BottomNav is hidden on this screen.

### Tablet · not yet bought
- Two panes: a **360px side** with the cover, head and a **buy block** (`surface-secondary`, `radius-lg`): price in `title-l` with the old price struck through, terms in `body-s`, **Buy course** (tactile) and **Watch a free lesson** (secondary). The side pane stays put while the syllabus scrolls.
- The syllabus shows **free previews open** ("Free preview · 9 min") and paid lessons with a lock — tappable, so they can explain how to unlock.

### Rules
- Enrolled → progress + Continue. Not enrolled → price + Buy. Never both.
- Exactly one tactile button: Continue or Buy.
- Phones put the main action in the `ActionBar`; tablets put it in the side pane.
