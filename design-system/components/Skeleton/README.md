Grey placeholders that hold the shape of content while it loads.

**Provide** `ListRowSkeleton` with `leading` and `count` for lists; `Skeleton` with `width`, `height`, `radius` or `circle` for anything else.

- Blocks are `surface-tertiary` with a slow pulse (1.4s, to half opacity and back). With reduced motion they hold still.
- **Match the real layout**: same row height, same leading shape (icon tile, avatar circle, 16:9 thumbnail), text bars at title and subtitle height. Nothing should jump when content arrives.
- Show at most one screen's worth — 4 to 6 rows. Never a skeleton for a button or a heading you already know.
- Wrap the group in an element with `aria-busy="true"` and the label "Loading" (`ListRowSkeleton` does this), so screen readers hear one announcement, not every bar.
- Under 300ms, show nothing; a flash of skeleton is worse than a short wait.
