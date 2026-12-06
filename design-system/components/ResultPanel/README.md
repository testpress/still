**ResultPanel** — the outcome of something that took a while: a payment, a submission, an upload.

**Provide** `tone` (`success` · `pending` · `failed`), `title`, children; optional `details` (`[label, value]` pairs), `primary` / `onPrimary`, `secondary` / `onSecondary`.

- 64px soft icon circle (success · warning · danger tint), title, one or two sentences, a details card, then one primary and at most one text action.
- **Pending is a real state.** UPI and net banking often confirm minutes later. Say "Please don't pay again" and that you'll notify them — never show "failed" before the gateway says so.
- **Failed** says whether money was taken and when it comes back.
