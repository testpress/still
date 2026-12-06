A multi-select option in forms and lists.

**Provide** `checked`, `onChange`, `label`; optionally `description`, `indeterminate`, `lang`, `disabled`.

- 22px box with `radius-sm` (6px) corners, outlined in `border-control`. Checked and partly selected fill with `accent` and an `on-accent` mark.
- **Partly selected** (`indeterminate`) shows a minus. Use it only on a parent "Select all" whose children are mixed. Tapping it selects all.
- **Every row is at least 48px tall** and the whole row — box, label and description — is the tap target. Rows stack with no gap; their 12px top and bottom padding is the rhythm.
- A checkbox with no label (in a table or a selectable row) is still a 48px square. Give it an `aria-label`.
- Description sits under the label in `body-s`, `ink-tertiary`. Keep it to one line: size, count, a short hint.
- Indent children by 34px (box + gap) so their boxes line up under the parent's label.
- Disabled: ring and fill go to `border-default`, text to `ink-disabled`.
- Use `Switch` for settings that apply immediately; use checkboxes for choices submitted later.
