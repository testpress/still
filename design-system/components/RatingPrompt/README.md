**RatingPrompt** asks the student to rate a class: one tap, then optional reasons.

**Provide** `onSubmit({ rating, reasons, comment })`. Optional: `question`, `subject`, `onSkip`, `value` + `onChange`, `reasons` (replaces the default chips), `done`, `doneNote`.

- **Ask once, right after a live class ends.** Never during a class or a test, and never twice for the same class.
- **Five stars, each with a word:** Poor, Not good, Okay, Good, Excellent. A filled star means selected, and the word confirms the choice.
- **Reasons are optional.** Three stars or fewer asks "What went wrong?" (audio, video, pace). Four or more asks "What went well?".
- **"Not now" is always available.** Don't repeat the request or pressure the student.
- **After sending, say who sees the rating.** Set `doneNote` (for example, "Ratings are shared without your name") only if it is true.
- Show it in a `BottomSheet`, not as a full screen.
