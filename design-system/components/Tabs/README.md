**Tabs** switch between sections of one screen, such as a course page's Overview, Lessons, Notes, Tests and Doubts.

**Provide** `items` (`value`, `label`, optional `count`), `value`, `onChange`, `label`, and an `id` shared with each `TabPanel`.

- Text tabs on `surface`, with a 1px `border-subtle` line under the whole bar. **No pills or boxes**, so the content below stays the focus.
- Labels use the `label` size: **Regular `ink-secondary` when not selected, Medium `ink` when selected.** Each tab reserves its Medium width, so nothing shifts when switching.
- The selected tab has a **3px `accent` underline** the width of its text. It slides to the new tab over `duration-medium`.
- `count` follows the label in `ink-tertiary` tabular figures ("Lessons 48"). Use it for content that grows; leave it off Overview and About.
- The bar runs edge to edge, and the first label aligns with `margin-screen`.
- **When the tabs don't fit, they scroll sideways**, and the cut-off edge fades out over 32px to show there are more. The selected tab scrolls into view.
- 48px tall. Each tab is a 48px-high tap target with 12px on each side of the text.
- `sticky` keeps the bar under the top bar while the content scrolls (`layer-sticky`).
- **Swipe between tabs:** give each `TabPanel` an `onSwipe` handler, so the tab bar at the top doesn't have to be reached.
- Keyboard: ← → move and select; Home and End go to the first and last tabs. Screen readers announce "tab, 2 of 5, selected".

### Tabs, segmented control or chips?

| Use | When |
| --- | --- |
| `Tabs` | Different **kinds** of content on one screen (lessons vs notes vs doubts). 2–7 sections. |
| `SegmentedControl` | The **same list**, divided (Upcoming / Attempted / Missed). 2–4 short options that always fit. |
| `Chip`s | **Filters that combine** (Physics + Hindi + Free). |

Never put tabs inside tabs, and never use tabs as the app's main navigation; use `BottomNav` / `NavRail` for that.
