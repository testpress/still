Sections of one screen: a course page's Overview, Lessons, Notes, Tests, Doubts.

**Provide** `items` (`value`, `label`, optional `count`), `value`, `onChange`, `label`, and an `id` shared with each `TabPanel`.

- Text tabs on `surface` with a 1px `border-subtle` line under the whole bar. **No pills, no boxes** — the content below is the thing.
- Labels in `label` size: **Regular `ink-secondary` when idle, Medium `ink` when selected.** Each tab reserves its Medium width, so nothing shifts when you switch.
- The selected tab carries a **3px `accent` underline** the width of its text. It slides to the new tab in `duration-medium`.
- `count` sits after the label in `ink-tertiary` tabular figures ("Lessons 48"). Use it for things that grow; leave it off for Overview and About.
- The bar runs edge to edge; the first label lines up with `margin-screen`. **When tabs don't fit, they scroll sideways** and the cut-off edge fades out over 32px, so it's clear there's more. The selected tab scrolls itself into view.
- 48px tall; each tab is a 48px-high tap target with 12px either side of the text.
- `sticky` keeps the bar under the top bar while the content scrolls (`layer-sticky`).
- Keyboard: ← → move and select, Home and End jump to the ends. Screen readers hear "tab, 2 of 5, selected".

### Tabs, segmented control or chips?

| Use | When |
| --- | --- |
| `Tabs` | Different **kinds** of content on one screen (lessons vs notes vs doubts). 2–7 sections. |
| `SegmentedControl` | The **same list**, sliced (Upcoming / Attempted / Missed). 2–4 short options, always fit. |
| `Chip`s | **Filters that combine** (Physics + Hindi + Free). |

Never put tabs inside tabs, and never use tabs as the app's main navigation — that's `BottomNav` / `NavRail`.
