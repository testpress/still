**ListRow** is the general-purpose list row: a leading visual, a title, an optional subtitle and meta line, and a trailing value or control.

**Provide** `title`. Optional: `leadingIcon`, `thumbnail` or `leading`, `subtitle`, `meta`, `trailing`, `chevron`, `divider`, and at most one of `onClick` or `control`.

### Text

- Title in `item` (16/22, **Regular**)/`ink`. Rows repeat, so Medium would be too heavy. Subtitle in `body`/`ink-secondary`; meta in `body-s`/`ink-tertiary`.
- Trailing values (amounts, scores) are Regular, `ink`, in tabular figures.
- Rows are separated by their own padding (8px top and bottom), with a 56px minimum height.
- Add `divider` only in long, dense lists such as payments. The line starts at the text.

### Interaction (never nested)

- **Opens something** (`onClick`): the whole row is one button. Use a chevron only when it opens another screen.
- **Toggles something** (`control="switch" | "checkbox" | "radio"`): the whole row is the control's label.
  The switch is at the end; checkboxes and radios are at the start.
- **Static:** no `onClick` and no `control`.
- A row that opens something may have **one** trailing `IconButton` (bookmark, download). It works independently and doesn't open the row.
- Never put a Switch or Checkbox in `trailing`; use `control` instead.

### States

- **Pressed:** `surface-secondary`, extending 8px past the content on each side, the same as the row's top and bottom padding, so the content is evenly inset.
- The pressed fill's corners are `radius-md` + 8 (20px), concentric with the icon tile. The icon tile changes to `surface-tertiary` so it stays visible on the fill.
- Tapping a trailing `IconButton` presses only that button, never the row.
- **Selected** (`selected`): the current item, such as the playing lesson or the current chapter. `surface-accent` fill, title in `accent-ink`. One per list.
- **Disabled:** items that are not available yet (not released). Text in `ink-disabled`, thumbnail at half opacity, not tappable.
- **Locked content that can be bought stays enabled**, with a `lock-simple` icon, so tapping it can explain how to unlock it.

### Leading visuals

- `leadingIcon`: a 40px `surface-secondary` tile, `radius-md`.
- `thumbnail`: 16:9 at 96 × 54, `radius-sm`. The duration is bottom-right on `media-scrim`; watched progress is a 3px `accent` bar along the bottom.
- Titles next to thumbnails may wrap to two lines. If the image fails to load, a `surface-tertiary` block with a play icon replaces it.
- `leading`: anything else, usually an `Avatar`.

While a list is loading, show `ListRowSkeleton` with the same leading shape.

### Current value

`detail` shows a value on the right, before the chevron ("English", "Standard", "2 of 2"). Use it for settings rows.
