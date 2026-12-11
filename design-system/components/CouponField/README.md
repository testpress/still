**CouponField** lets the student enter and apply a coupon. When applied, it shows the saving and a Remove action; an invalid code shows the reason.

**Provide** `code`, `onCode`, `onApply`, `onRemove` and `state` (`idle` · `applying` · `applied` · `invalid`). Optional: `saving`, `error`.

- Text is uppercased as it is typed. Apply is a text button inside the field: disabled until there is a code, with a spinner while checking.
- **Applied:** a `success-subtle` strip: "NEWYEAR applied · −₹500", Remove.
- **Invalid:** the field gets a `danger` ring and the reason appears under it. Typing again clears the error.
- The screen handles the server call; this component only shows the states.
