**Callout** — a message inside the page.

**Provide** `tone` (`info` · `success` · `warning` · `danger`) and `title` and/or `children`. Optional: `action` + `onAction`, `onClose`.

- **For things the student must know on this screen:** "This test can be taken only once", "Fees due on 10 January", "Couldn't submit — saved on this phone".
- **Not for connection problems** (use `ConnectionBanner`) or quick confirmations (use `Snackbar`).
- **Every tone has its own icon**, so colour is never alone.
- **At most one per screen**, and at most one action, as a text button.
- **Only `info` can be dismissed.** Warnings and errors stay until they're dealt with.
