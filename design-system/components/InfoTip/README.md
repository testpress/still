**InfoTip** — secondary facts one tap away: an (i) `IconButton` that opens a small raised card anchored below it.

**Provide** `label` (for screen readers, e.g. "About this question"), children as `InfoTip.Line` (`icon`, text). `align="start"` when the (i) is at the left. `defaultOpen` for previews.

### When
- Context that helps but isn't needed to act: marking scheme, time taken, class averages, how a number was worked out.
- Not for anything the person must read to decide, errors, or actions — use inline text, a Snackbar, or a Menu.
- One per region. If you need three (i)s on a screen, the screen has too much.

### Behaviour
- Tap (i) to toggle; tap outside or Escape closes; focus returns to (i).
- Mobile has no hover — it's always a tap, never a hover tooltip.
- `surface-raised`, `elevation-3`, `radius-md`, 280px max. Lines are 15px with an 18px icon in `ink-secondary`; soft text uses `.st-infotip__soft`.
