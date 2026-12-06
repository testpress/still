The code sent by SMS during phone sign-in.

**Provide** `value`/`onChange`, `onComplete`; usually `label` and `helper` (the resend timer); `error` when the code fails.

- Six boxes by default, each up to 52 × 56px, `radius-md`, digits in `title-l` with tabular figures. Boxes share the width with `space-2` gaps.
- It's one real input under the boxes, so **SMS autofill** (`autocomplete="one-time-code"`), paste, and backspace all work like a normal field. The numeric keypad opens.
- The next empty box carries the 2px `accent` focus ring and a blinking caret.
- **Verify on the last digit** through `onComplete`. No "Verify" button to hunt for.
- Wrong code: every box rings `danger`, the message says what to do, and the field stays filled so they can fix one digit.
- Put the resend timer in `helper` ("Resend code in 0:24"); when it runs out, swap it for a text button.
- Above it: a `title-m` heading and the number the code went to, so they can spot a typo.
