**Skeleton** shows grey placeholders in the shape of content while it loads.

**Provide** `ListRowSkeleton` with `leading` and `count` for lists, or `Skeleton` with `width`, `height`, `radius` or `circle` for anything else.

- Blocks are `surface-tertiary` with a slow pulse (1.4s, to half opacity and back). With reduced motion, they don't pulse.
- **Match the real layout:** the same row height, the same leading shape (icon tile, avatar circle, 16:9 thumbnail), and text bars at title and subtitle height.
- Nothing should move when the content arrives.
- Show at most one screen of placeholders, 4 to 6 rows. Don't use a skeleton for a button or heading that is already known.
- Wrap the group in an element with `aria-busy="true"` and the label "Loading" (`ListRowSkeleton` does this), so screen readers announce it once.
- Under 300ms, show nothing. A brief flash of skeleton is worse than a short wait.
