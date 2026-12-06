**OrderSummary** — what you're paying, line by line, and the total.

**Provide** `lines` (`{label, amount, tone?: 'saving'}`), `total`; optional `totalLabel`, `note`.

- Labels `ink-secondary`, amounts `ink` in tabular figures; savings as "−₹3,000" in `success`.
- Total below a hairline, in Medium.
- The note says what's included (GST) and what happens next ("You'll pay by UPI, card or net banking on the next screen").
