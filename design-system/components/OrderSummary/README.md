**OrderSummary** lists what the student is paying for, line by line, and the total.

**Provide** `lines` (`{label, amount, tone?: 'saving'}`) and `total`. Optional: `totalLabel`, `note`.

- Labels in `ink-secondary`, amounts in `ink` with tabular figures. Savings show as "−₹3,000" in `success`.
- The total is below a thin line, in Medium.
- The note says what's included (GST) and what happens next ("You'll pay by UPI, card or net banking on the next screen").
