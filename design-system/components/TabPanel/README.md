**TabPanel** holds the content for one `Tabs` section.

**Provide** the same `tabsId` as the `Tabs` `id`, the panel's own `value`, and the current value.

- Only the active panel is rendered, unless you set `keepMounted`. Use `keepMounted` to keep a video or a scroll position.
- **Pass `onSwipe`** so students can swipe the content left or right to change tab with one thumb, without reaching the tab bar. It receives `'next'` or `'prev'`.
- Rows that scroll sideways (`ChipRow`, `CardRow`, `Banners`) keep their own swipe, and so does anything marked `data-no-swipe`.
- The rules are in **Tabs**.
