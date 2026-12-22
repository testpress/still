**SystemState** is a full-screen state for when a screen can't show its content.

**Provide** `kind` (`offline` · `error` · `update` · `maintenance` · `signedout` · `notfound`).

You can override `title`, `body`, `primary`, `secondary` and their handlers. Set `code` for errors, and `fill` for a full screen.

Each state answers three questions: **what happened**, **whether the student caused it** (rarely), and **the one thing to do next**.

| Kind | Message | Action |
| --- | --- | --- |
| offline | This needs the internet; downloads still work | Try again · Go to downloads |
| error | Something went wrong on our side; progress is saved | Try again · Contact support, plus an error code |
| update | This version is too old; downloads are kept | Update now (the only screen with no way back) |
| maintenance | Back by a stated time; downloads still play | Go to downloads |
| signedout | Signed out for security, and why | Sign in |
| notfound | Moved or removed by the teacher | Go to home |

- Layout: a 64px icon circle, the title, and one or two sentences. No illustrations, jokes or "Oops!".
- Never show "Error 500" on its own. The error code is shown small at the bottom, for support.
- **Use `fill` when it is the whole screen.** The message sits in the middle and the actions at the bottom, in the thumb's reach.
