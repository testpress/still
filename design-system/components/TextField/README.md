A labelled text input. One component covers single-line, phone, password, units, read-only and multi-line.

**Provide** `label`; `value`/`onChange` or `defaultValue`; optionally `placeholder`, `helper`, `error`, `icon`, `prefix`, `suffix`, `type`, `multiline`, `maxLength`, `readOnly`, `disabled`.

- The label sits above in `caption` (Regular, `ink-secondary`) — never inside as a floating label.
- The box is 48px (`button-height`), `radius-md`, 1px `border-control`. On focus it becomes 2px `accent`.
- `error` replaces the helper, turns the edge and message `danger`, and adds a warning icon — never colour alone. Show it after the person leaves the field or submits, not while they're typing.
- Stack fields `space-6` apart.

**Recipes**

- **Phone:** `prefix="+91" inputMode="tel" autoComplete="tel-national" maxLength={11}`. Group as 5 + 5 digits. The prefix is fixed text in `ink-secondary`, not part of the value.
- **Password:** `type="password"`. A 48px eye button at the end shows and hides it. Never block paste.
- **Units:** `suffix="minutes"` — keep the number in the value, the unit outside it.
- **Read-only** (set by the institute): `surface-secondary` fill, no edge, a helper saying why.
- **Multi-line** (doubts, written answers): `multiline`. Grows from 3 to 8 lines, then scrolls. With `maxLength`, a `n / max` counter sits bottom-right in tabular figures.
- **Trailing action:** pass `trailing` an element 48px square; it sits flush with the field's end.
