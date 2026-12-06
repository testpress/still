A fully round search input on `surface-secondary` — no outline at rest.

**Provide** `placeholder`, `value`, `onChange`; optionally `onClear`.

- Placeholder names what's searchable: "Search courses, tests and notes".
- On focus a 2px `accent` ring appears inside the edge.
- Once there's text, a clear button (×, `ink-tertiary`, 48px target) appears at the end. Clearing keeps focus in the field so they can type again.
- The keyboard shows a Search key (`enterKeyHint`).
- Usually the first element under a large `TopBar`, with `margin-screen` either side.
