**BottomNav** is the primary navigation between 3–5 top-level destinations, on `surface-secondary`.

**Provide** `items` (`{value, label, icon, badge?}`), `value` and `onChange`.

- The active item has the filled icon in `accent-ink` on a `surface-accent-strong` indicator, and its label changes to `ink`.
- Labels are one word: Home, Courses, Tests, Doubts, You.
- `badge: true` shows a small `danger` dot for something new (a reply to a doubt, new lessons).
- `badge: 2` shows a count of items waiting for action (2 tests due today): a 16px `danger` pill with `on-danger` figures, 99+ above 99.
- Don't count items that only need to be read.
- Phones only (below `bp-medium`, 600px). From 600px, use `NavRail` with the same items.
