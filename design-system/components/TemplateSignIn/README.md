**Sign in** — phone number, one-time code, first-time setup.

### Phone number
The institute's mark and name, "Sign in", one line on what happens, a `TextField` with `+91` prefix (`type="tel"`), the terms line, and **Send code** — the screen's one primary.

### Code
"Enter the code", the number it went to with **Change**, a 6-box `OtpField` that auto-fills from the SMS (Android SMS Retriever / iOS one-time-code), and `ResendCode`. Verify stays disabled until all six digits are in — and usually never needs tapping, because a complete code verifies itself.

### Wrong code
The boxes ring `danger`, the message says what to do ("Check the SMS and try again"), and Resend is available immediately.

### First-time setup
`StepIndicator` (Your exam · Your class · Language), one question per step as radio `ListRow`s, **Skip** and **Continue**. Three steps at most; everything can be changed later in Profile.

### Rules
- No passwords. Phone + code only; email as an alternative only where the institute needs it.
- Never ask for anything setup doesn't use.
