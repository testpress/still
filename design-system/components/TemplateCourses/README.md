**Course listing** — the Courses tab: your courses, and courses to explore or buy.

### Phone (compact)
1. **TopBar** `large` — "Courses", with a search icon (opens `SearchBar`).
2. **Tabs** — *My courses 3* · *Explore*. Explore is shown here.
3. **ChipRow** — a "Filters" chip with `funnel-simple` first (opens a `BottomSheet` with every filter and a pinned "Show 48 courses"), then quick subject chips. One subject at a time.
4. **Count and sort** — "48 courses" in `body-s`, and the current sort as a text link ("Popular ▾") that opens a sheet of `RadioGroup` options.
5. **Two-column grid** of `CourseCard`s with price, 16px across, 24px down.
6. **BottomNav**, Courses active.

### Tablet (expanded)
- Headline and a `SearchField` share the top row; Tabs below run edge to edge of the pane.
- **Filters move into a 240px side pane** — Checkboxes for subjects, a RadioGroup for sort, "Clear filters". It stays put while the grid scrolls. The sort link disappears (it's in the pane).
- **Three-column grid**, 24px gutters.

### Rules
- *My courses* shows progress cards (no prices); *Explore* shows price cards. Never mix the two in one grid.
- Changing a filter updates the count and the grid straight away — no "Apply" on tablet. On phone the filter sheet's button carries the count ("Show 48 courses").
- No results → `EmptyState` naming the filters, with "Clear filters".
