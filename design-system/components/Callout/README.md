**Callout** shows a message inside the page.

**Provide** `tone` (`info` · `success` · `warning` · `danger`) and `title` and/or `children`. Optional: `action` + `onAction`, `onClose`.

- **Use it for information the student needs on this screen:** "This test can be taken only once", "Fees due on 10 January", "Couldn't submit — saved on this phone".
- **Don't use it for connection problems** (use `ConnectionBanner`) or quick confirmations (use `Snackbar`).
- **Each tone has its own icon**, so the meaning never depends on colour alone.
- **Use at most one per screen**, with at most one action, as a text button.
- **Only `info` can be dismissed.** Warnings and errors stay until they are resolved.
