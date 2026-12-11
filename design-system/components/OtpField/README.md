**OtpField** is the input for the code sent by SMS during phone sign-in.

**Provide** `value`/`onChange` and `onComplete`, usually with `label` and `helper` (the resend timer). Set `error` when the code is wrong.

- Six boxes by default, each up to 52 × 56px, `radius-md`, digits in `title-l` with tabular figures. The boxes share the width with `space-2` gaps.
- It is one real input under the boxes, so **SMS autofill** (`autocomplete="one-time-code"`), paste and backspace work like a normal field. The numeric keypad opens.
- The next empty box has the 2px `accent` focus ring and a blinking caret.
- **Verify on the last digit** through `onComplete`. There is no separate Verify button.
- **Wrong code:** every box gets a `danger` ring, the message says what to do, and the digits stay so the student can correct one.
- Put the resend timer in `helper` ("Resend code in 0:24"). When it runs out, replace it with a text button.
- Above it: a `title-m` heading and the number the code was sent to, so the student can spot a typo.
