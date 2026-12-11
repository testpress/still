**Menu** shows overflow actions behind a ⋮ button: the third and later actions of a `TopBar`, or extra actions on a row or card.

**Provide** `items` (`{label, icon?, onClick, disabled?, tone?}` or `{divider: true}`). Optional: `label`, `align`.

- `surface-raised`, `radius-md`, `elevation-3`, 200–280px wide. Rows are 48px, with the label in `body-l` and an optional 20px icon in `ink-secondary`.
- It opens below the button, aligned with its end, and opens above when there isn't room. It grows from the corner in `duration-short`.
- **Choosing an item closes it.** Escape, Tab and a tap outside also close it, and focus returns to ⋮.
- Keyboard: focus starts on the first item; ↑ ↓ move; Home and End go to the first and last items.
- **Destructive actions go last**, after a divider, in `danger` ("Remove from my courses"). If the action can't be undone, it opens a `Dialog` to confirm.
- Within one menu, either every item has an icon or none do.
- Use 2–6 items. For more items, or items that need descriptions, use a `BottomSheet`.
- Don't use it to choose a value; use `SelectField`.
