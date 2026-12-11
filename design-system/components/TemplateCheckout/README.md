**Buying a course template:** choose a plan, check out, then see the outcome.

The payment itself happens in the gateway's sheet (Razorpay, PhonePe…), which still. doesn't restyle.

### Plan

The course as a `ListRow`, then `PlanOption`s, then what's included as a ticked list.

The `ActionBar` holds the current price (`PriceTag size="sm"`) and **Continue**, so the price is always visible.

### Checkout

Course and validity, `CouponField`, and `OrderSummary` with GST noted and what happens next.

One button: **Pay ₹4,499**, with the amount in the button.

### Paid

`ResultPanel` success: "You're in", the details, **Start learning** (opens the course) and View receipt.

### Pending

`ResultPanel` pending: "Confirming your payment", **Please don't pay again**, the reference, and a note that the student will be notified on confirmation.

Contact support is the second action.

### Rules

- The total on the Pay button always matches the summary.
- No countdown timers, false scarcity or pre-ticked add-ons.
- Receipts are downloadable PDFs in Profile → Purchases.
