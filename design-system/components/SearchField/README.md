**SearchField** is a fully round search input on `surface-secondary`, with no outline until it is focused.

**Provide** `placeholder`, `value` and `onChange`. Optional: `onClear`.

- The placeholder names what can be searched: "Search courses, tests and notes".
- On focus, a 2px `accent` ring appears inside the edge.
- When there is text, a clear button (×, `ink-tertiary`, 48px target) appears at the end. Clearing keeps the focus in the field.
- The keyboard shows a Search key (`enterKeyHint`).
- It is usually the first element under a large `TopBar`, with `margin-screen` on both sides.
