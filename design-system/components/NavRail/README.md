**NavRail** is the vertical primary navigation for medium and expanded windows (600px and wider). It replaces `BottomNav` on tablets and foldables, with the same destinations.

**Provide** `items` (`{value, label, icon, badge?}`; the same array as `BottomNav`), `value` and `onChange`. Optional: `header` (the institution's logo or one `IconButton`).

- 80px wide on `surface-secondary`, fixed to the leading edge at full height. Content starts `margin-medium` (32px) after it.
- The active item has the filled icon in `accent-ink` on a `surface-accent-strong` indicator, the same as `BottomNav`.
- Items are at the top, `space-3` apart. Only the profile item may optionally be placed at the bottom.
- Switch between `BottomNav` and `NavRail` by window width (`bp-medium`), not by device type, so split-screen and foldables work correctly.
