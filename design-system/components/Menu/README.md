Overflow actions behind a ⋮ button — the third and later actions of a `TopBar`, or extra actions on a row or card.

**Provide** `items` (`{label, icon?, onClick, disabled?, tone?}` or `{divider: true}`); optionally `label`, `align`.

- `surface-raised`, `radius-md`, `elevation-3`; 200–280px wide; rows 48px with the label in `body-l` and an optional 20px icon in `ink-secondary`.
- Opens below the button, lined up with its end; flips above when there's no room. Grows in from the corner in `duration-short`.
- **Choosing closes it.** So do Escape, Tab and a tap outside; focus returns to ⋮.
- Keyboard: focus lands on the first item; ↑ ↓ move, Home and End jump.
- **Destructive goes last**, after a divider, in `danger` ("Remove from my courses"). If it can't be undone, it opens a `Dialog` to confirm.
- Icons are all-or-nothing within one menu.
- 2–6 items. More than that, or items that need descriptions, belong in a `BottomSheet`.
- Not for choosing a value — that's `SelectField`.
