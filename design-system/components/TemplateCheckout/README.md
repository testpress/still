**Buying a course** — plan, checkout, then the outcome. The payment itself happens in the gateway's sheet (Razorpay, PhonePe…), which we don't restyle.

### Plan
The course as a `ListRow`, `PlanOption`s, what's included as a quiet ticked list. The `ActionBar` holds the live price (`PriceTag size="sm"`) and **Continue**, so the price is never out of sight.

### Checkout
Course and validity, `CouponField`, `OrderSummary` with GST noted and what happens next. One button: **Pay ₹4,499** — the amount is in the button.

### Paid
`ResultPanel` success: "You're in", details, **Start learning** (opens the course), View receipt.

### Pending
`ResultPanel` pending: "Confirming your payment", **Please don't pay again**, the reference, notify on confirmation. Contact support as the second action.

### Rules
- The total on the Pay button always matches the summary.
- No countdown timers, fake scarcity or pre-ticked add-ons.
- Receipts are downloadable PDFs from Profile → Purchases.
