**CouponField** — enter a coupon, Apply; applied shows the saving and Remove; an invalid code says why.

**Provide** `code`, `onCode`, `onApply`, `onRemove`, `state` (`idle` · `applying` · `applied` · `invalid`); optional `saving`, `error`.

- Uppercase as you type; Apply is a text button inside the field, disabled until there's a code, with a spinner while checking.
- Applied: a `success-subtle` strip — "NEWYEAR applied · −₹500", Remove.
- Invalid: the field rings `danger` and the reason sits under it. Typing again clears the error.
- The screen talks to the server; this component only shows the states.
