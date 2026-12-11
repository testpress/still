**TextField** is a labelled text input. It covers single-line, phone, password, units, read-only and multi-line input.

**Provide** `label`, and `value`/`onChange` or `defaultValue`. Optional: `placeholder`, `helper`, `error`, `icon`, `prefix`, `suffix`, `type`, `multiline`, `maxLength`, `readOnly`, `disabled`.

- The label is above the box in `caption` (Regular, `ink-secondary`). Never use a floating label inside the box.
- The box is 48px (`button-height`), `radius-md`, with a 1px `border-control` outline. On focus, the outline becomes 2px `accent`.
- `error` replaces the helper, changes the outline and message to `danger`, and adds a warning icon, so it never relies on colour alone.
- Show errors after the student leaves the field or submits, not while they are typing.
- Stack fields `space-6` apart.

**Recipes**

- **Phone:** `prefix="+91" inputMode="tel" autoComplete="tel-national" maxLength={11}`. Group the digits as 5 + 5.
  The prefix is fixed text in `ink-secondary`, not part of the value.
- **Password:** `type="password"`. A 48px eye button at the end shows and hides it. Never block paste.
- **Units:** `suffix="minutes"`. Keep the number in the value and the unit outside it.
- **Read-only** (set by the institute): `surface-secondary` fill, no outline, and a helper that says why.
- **Multi-line** (doubts, written answers): `multiline`. It grows from 3 to 8 lines, then scrolls.
- With `maxLength`, a multi-line field shows an `n / max` counter at the bottom right, in tabular figures.
- **Trailing action:** pass `trailing` a 48px square element; it sits flush with the field's end.
