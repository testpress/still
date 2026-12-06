Primary navigation between 3–5 top-level destinations, on `surface-secondary`.

**Provide** `items` (`{value, label, icon, badge?}`), `value`, `onChange`.

- The active item gets the fill icon in `accent-ink` on a `surface-accent-strong` indicator, and its label turns `ink`.
- Labels are one word: Home, Courses, Tests, Doubts, You.
- `badge: true` shows a small `danger` dot — **something new** (a reply to your doubt, new lessons).
- `badge: 2` shows a count — **things waiting for you to act on** (2 tests due today). 16px `danger` pill, `on-danger` figures, 99+ above 99. Never count things that only need reading.
- Phones only (below `bp-medium`, 600px). From 600px use `NavRail` with the same items.
