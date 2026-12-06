The workhorse row: leading visual, title, optional subtitle and meta, trailing value or control.

**Provide** `title`; any of `leadingIcon`, `thumbnail` or `leading`, `subtitle`, `meta`, `trailing`, `chevron`, `divider`; and at most one of `onClick` or `control`.

### Text

- Title in `item` (16/22, **Regular**)/`ink` — rows repeat, so Medium would shout; subtitle in `body`/`ink-secondary`, meta in `body-s`/`ink-tertiary`.
- Trailing values (amounts, scores) are Regular, `ink`, in tabular figures.
- Rows are separated by their own padding (8px top and bottom), 56px minimum. Add `divider` only in long, dense lists such as payments — the hairline starts at the text.

### Three ways to be interactive — never nested

- **Opens something** (`onClick`): the whole row is one button. Use a chevron only when it opens another screen.
- **Toggles something** (`control="switch" | "checkbox" | "radio"`): the whole row is the control's label. The switch sits at the end; checkbox and radio sit at the start.
- **Static**: no `onClick`, no `control`.
- A row that opens something may carry **one** trailing `IconButton` (bookmark, download). It stays tappable on its own and doesn't open the row. Never put a Switch or Checkbox in `trailing` — that's what `control` is for.

### States

- **Pressed:** `surface-secondary`, bleeding 8px past the content on each side — the same 8px as the row's own top and bottom padding, so the content sits evenly inside. Corners are `radius-md` + 8 (20px), concentric with the icon tile. The icon tile steps down to `surface-tertiary` so it doesn't vanish into the fill.
- Tapping a trailing `IconButton` presses only that button, never the row.
- **Selected** (`selected`) — the item you're on: the playing lesson, the current chapter. `surface-accent` fill, title in `accent-ink`. One per list.
- **Disabled** — genuinely unavailable (not released yet): text in `ink-disabled`, thumbnail at half strength, not tappable. **Locked content someone can buy stays enabled** with a `lock-simple` icon, so tapping it can explain how to unlock.

### Leading visuals

- `leadingIcon`: 40px `surface-secondary` tile, `radius-md`.
- `thumbnail`: 16:9 at 96 × 54, `radius-sm`. Duration bottom-right on `media-scrim`; watched progress as a 3px `accent` bar along the bottom. Titles next to thumbnails may wrap to two lines. If the image fails, a `surface-tertiary` block with a play icon stands in.
- `leading`: anything else, usually `Avatar`.

While a list loads, show `ListRowSkeleton` with the same leading shape.

### Current value
`detail` — a value on the right, before the chevron ("English", "Standard", "2 of 2"). For settings rows.
