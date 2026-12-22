**ResultPanel** shows the outcome of an action that took time: a payment, a submission or an upload.

**Provide** `tone` (`success` · `pending` · `failed`), `title` and children. Optional: `details` (`[label, value]` pairs), `primary` / `onPrimary`, `secondary` / `onSecondary`, `fill`.

- Layout: a 64px tinted icon circle (success · warning · danger), the title, one or two sentences, a details card, then one primary action and at most one text action.
- **Pending is a real state.** UPI and net banking often confirm minutes later. Say "Please don't pay again" and that the student will be notified.
- Never show "failed" before the payment gateway reports a failure.
- **Failed** says whether money was taken and when it will be refunded.
- **Use `fill` when it is the whole screen.** The message sits in the middle and the actions at the bottom, in the thumb's reach.
