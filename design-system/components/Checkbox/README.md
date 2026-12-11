**Checkbox** is a multi-select option in forms and lists.

**Provide** `checked`, `onChange` and `label`. Optional: `description`, `indeterminate`, `lang`, `disabled`.

- 22px box with `radius-sm` (6px) corners, outlined in `border-control`. Checked and partly selected states are filled with `accent`, with an `on-accent` mark.
- **Partly selected** (`indeterminate`) shows a minus. Use it only on a parent "Select all" whose children are mixed. Tapping it selects all.
- **Every row is at least 48px tall**, and the whole row (box, label and description) is the tap target.
- Rows stack with no gap; their 12px top and bottom padding sets the spacing.
- A checkbox without a visible label (in a table or a selectable row) is still a 48px square. Give it an `aria-label`.
- The description is under the label in `body-s`, `ink-tertiary`. Keep it to one line: a size, a count or a short hint.
- Indent child checkboxes by 34px (box + gap) so their boxes line up under the parent's label.
- Disabled: the outline and fill change to `border-default`, and the text to `ink-disabled`.
- Use `Switch` for settings that apply immediately. Use checkboxes for choices that are submitted later.
