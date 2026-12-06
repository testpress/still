**SystemState** — whole-screen states when a screen can't show its content.

**Provide** `kind` (`offline` · `error` · `update` · `maintenance` · `signedout` · `notfound`); override `title`, `body`, `primary`, `secondary` and their handlers; `code` for errors.

Every one answers three things: **what happened**, **whether it's the student's fault** (rarely), **the one thing to do**.

| Kind | Says | Action |
| --- | --- | --- |
| offline | This needs the internet; downloads still work | Try again · Go to downloads |
| error | Something went wrong on our side; progress is saved | Try again · Contact support, plus an error code |
| update | This version is too old; downloads stay | Update now (the only screen with no way back) |
| maintenance | Back by a time; downloads still play | Go to downloads |
| signedout | Signed out for security, and why | Sign in |
| notfound | Moved or removed by the teacher | Go to home |

- No illustrations, no jokes, no "Oops!". A 64px icon circle, title, one or two sentences.
- Errors never say "Error 500" alone; the code sits small at the bottom for support.
