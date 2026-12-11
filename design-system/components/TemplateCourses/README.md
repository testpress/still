**Course listing template:** the Courses tab, with the student's courses and courses to explore or buy.

### Phone (compact)

1. **TopBar** `large`: "Courses", with a search icon that opens `SearchBar`.
2. **Tabs**: *My courses 3* · *Explore*. Explore is shown here.
3. **ChipRow**: first a "Filters" chip with `funnel-simple`, which opens a `BottomSheet` with every filter and a pinned "Show 48 courses" button. Then quick subject chips, one subject at a time.
4. **Count and sort**: "48 courses" in `body-s`, and the current sort as a text link ("Popular ▾") that opens a sheet of `RadioGroup` options.
5. **Two-column grid** of `CourseCard`s with prices, 16px gaps across and 24px down.
6. **BottomNav**, with Courses active.

### Tablet (expanded)

- The headline and a `SearchField` share the top row. Tabs below run the full width of the pane.
- **Filters move into a 240px side pane:** Checkboxes for subjects, a RadioGroup for sort, and "Clear filters".
- The side pane stays fixed while the grid scrolls. The sort link is removed, because sort is in the pane.
- **Three-column grid**, with 24px gutters.

### Rules

- *My courses* shows progress cards (no prices); *Explore* shows price cards. Never mix the two in one grid.
- Changing a filter updates the count and the grid immediately; tablets have no Apply button.
- On phones, the filter sheet's button shows the count ("Show 48 courses").
- When nothing matches, show an `EmptyState` that names the filters, with "Clear filters".
