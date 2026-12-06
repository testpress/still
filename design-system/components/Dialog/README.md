A centred decision that blocks the screen until answered: submit a test, discard answers, sign out.

**Provide** `title`, `children` (body text), `actions` — up to two `Button`s, size `md` — and `onClose`.

- Title in `title-m`, body in `body`/`ink-secondary`, actions right-aligned: a dismissive `text` button first, then the confirming button (`primary`, or `tone="danger"` when it destroys something).
- `surface-raised`, `radius-xl`, `elevation-3`, over `scrim`.
- **Focus starts on the first button — the safe choice** — so a stray Enter never submits or deletes. Tab stays inside; focus returns to what opened it. The page behind doesn't scroll.
- Escape and a tap on the scrim call `onClose`, the same as the dismissive button. Use `persistent` only when there's no safe way out.
- Leaves with a quick fade (`duration-exit`).
- Use only for decisions with consequences. Information goes in a `Snackbar` or inline.
