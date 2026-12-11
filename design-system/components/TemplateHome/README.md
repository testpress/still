**Home template:** the first screen after sign-in. It shows the student what to do next.

### Phone (compact)

From top to bottom, on `surface`, with `margin-screen` on both sides:

1. **Greeting:** "Good evening, Priya" in `title-l`, the batch in `body`/`ink-secondary`, and an `Avatar` at the end (opens You). 28px from the top.
2. **SearchField**, 20px below. Tapping it opens the search screen (`SearchBar`).
3. **ContinueCard**, `space-10` below. Only when there is something to continue.
4. **Quick actions:** four `QuickAction`s, `space-6` below. Counts are badges ("2" live classes).
5. **Up next:** a `SectionHeader`, then the most urgent `ExamCard` (`featured`, the screen's one tactile button) and the next live class as a `LessonRow`.
6. **My courses:** a `SectionHeader` and a `CardRow` of `CourseCard`s, extending to the edges.
7. `space-16` of space, then the **BottomNav** (Home active).

Sections are `space-10` apart. Nothing is in a card unless it is one object.

### Tablet (expanded, 840px+)

- A **NavRail** replaces the bottom navigation. The content margin is `margin-expanded` (40px).
- **Two columns:** the main column holds Continue and Up next; a 360px side column holds Shortcuts and **Live today**.
- **My courses** becomes a three-column grid instead of a scrolling row.
- Nothing gets larger; the extra width is used for columns.

### Rules

- **One tactile button on the screen:** the featured test. Everything else is tonal or a card.
- Leave out empty sections (for example, no Live today section when there are no live classes) instead of showing empty states on Home.
- The order is fixed: continue, then act, then browse. Institutes can hide sections but not reorder them.
