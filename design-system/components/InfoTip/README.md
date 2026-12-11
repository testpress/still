**InfoTip** shows secondary information on request: an (i) `IconButton` that opens a small raised card below it.

**Provide** `label` (for screen readers, for example "About this question") and children as `InfoTip.Line` (`icon`, text).

Use `align="start"` when the (i) is on the left. `defaultOpen` is for previews.

### When to use it

- For context that helps but isn't needed to act: the marking scheme, time taken, class averages, how a number was calculated.
- Not for information needed to make a decision, errors or actions. Use inline text, a `Snackbar` or a `Menu` instead.
- Use one per region. If a screen needs three, it has too much information.

### Behaviour

- Tap (i) to open or close it. A tap outside or Escape closes it, and focus returns to (i).
- Mobile has no hover, so it always opens on tap, never as a hover tooltip.
- `surface-raised`, `elevation-3`, `radius-md`, 280px max width.
- Lines are 15px with an 18px icon in `ink-secondary`. Secondary text uses `.st-infotip__soft`.
