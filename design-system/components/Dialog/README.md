**Dialog** is a centred decision that blocks the screen until answered: submit a test, discard answers, sign out.

**Provide** `title`, `children` (body text), `actions` (up to two `Button`s, size `md`) and `onClose`.

- Title in `title-m`, body in `body`/`ink-secondary`. Actions are right-aligned: a dismissive `text` button first, then the confirming button.
- The confirming button is `primary`, or `tone="danger"` when it destroys something.
- `surface-raised`, `radius-xl`, `elevation-3`, over `scrim`.
- **Focus starts on the first button, the safe choice**, so pressing Enter by mistake never submits or deletes.
- Tab stays inside the dialog, and focus returns to the element that opened it. The page behind doesn't scroll.
- Escape and a tap on the scrim call `onClose`, the same as the dismissive button. Use `persistent` only when there is no safe way to dismiss.
- It closes with a quick fade (`duration-exit`).
- Use it only for decisions with consequences. Put information in a `Snackbar` or inline.
- **On phones, choices between options go in a `BottomSheet`**, which is in the thumb's reach. Keep `Dialog` for short yes-or-no confirmations.
