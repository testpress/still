**Home** — the first screen after sign-in. It answers one question: *what should I do next?*

### Phone (compact)
Top to bottom, on `surface`, with `margin-screen` either side:

1. **Greeting** — "Good evening, Priya" in `title-l`, batch in `body`/`ink-secondary`, `Avatar` at the end (opens You). 28px from the top.
2. **SearchField** — 20px below. Tapping opens the search screen (`SearchBar`).
3. **ContinueCard** — `space-10` below. Only if there's something to continue.
4. **Quick actions** — four `QuickAction`s, `space-6` below. Counts as badges ("2" live classes).
5. **Up next** — `SectionHeader` + the most urgent `ExamCard` (`featured`, the screen's one tactile button) and the next live class as a `LessonRow`.
6. **My courses** — `SectionHeader` + `CardRow` of `CourseCard`s, bleeding to the edges.
7. `space-16` of space, then **BottomNav** (Home active).

Sections are `space-10` apart; nothing sits in a card unless it is one object.

### Tablet (expanded, 840px+)
- **NavRail** replaces the bottom nav; content margin `margin-expanded` (40px).
- **Two columns:** the main column holds Continue and Up next; a 360px side column holds Shortcuts and **Live today**.
- **My courses** becomes a three-column grid instead of a scrolling row.
- Nothing gets bigger — the extra width buys columns.

### Rules
- **One tactile button on the screen** — the featured test. Everything else is tonal or a card.
- Leave sections out when they're empty (no live classes today → no Live today), rather than showing empty states on Home.
- Order is fixed: continue → act → browse. Institutes can hide sections, not reorder them.
