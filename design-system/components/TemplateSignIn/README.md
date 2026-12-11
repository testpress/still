**Sign-in template:** phone number, one-time code, and first-time setup.

### Phone number

The institute's logo and name, "Sign in", one line on what happens next, a `TextField` with a `+91` prefix (`type="tel"`), the terms line, and **Send code** as the screen's one primary button.

### Code

- "Enter the code", the number it was sent to with **Change**, a 6-box `OtpField` and `ResendCode`.
- The code fills in automatically from the SMS (Android SMS Retriever / iOS one-time-code).
- Verify stays disabled until all six digits are entered. It rarely needs tapping, because a complete code is verified automatically.

### Wrong code

The boxes get a `danger` ring, the message says what to do ("Check the SMS and try again"), and Resend is available immediately.

### First-time setup

- `StepIndicator` (Your exam · Your class · Language), one question per step as radio `ListRow`s, **Skip** and **Continue**.
- Three steps at most. Everything can be changed later in Profile.

### Rules

- No passwords: phone and code only. Offer email as an alternative only where the institute needs it.
- Never ask for information that setup doesn't use.
