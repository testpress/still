Vertical primary navigation for medium and expanded windows (600px and wider). It replaces `BottomNav` on tablets and foldables; the destinations are the same.

**Provide** `items` (`{value, label, icon, badge?}` — the same array you give `BottomNav`), `value`, `onChange`; optionally `header` (the institution's logo or one `IconButton`).

- 80px wide on `surface-secondary`, pinned to the leading edge, full height. Content starts `margin-medium` (32px) after it.
- The active item gets the fill icon in `accent-ink` on a `surface-accent-strong` indicator, exactly like `BottomNav`.
- Items sit at the top, `space-3` apart; nothing pinned to the bottom except, optionally, the profile item.
- Switch between `BottomNav` and `NavRail` by window width (`bp-medium`), not by device type, so split-screen and foldables behave correctly.
