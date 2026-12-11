**LivePoll** shows a quick question from the teacher during a live class.

**Provide** `question`, `options` and `onVote`; `voted` (index) once the student has voted; `results` (counts). Optional: `correct` (index, when the teacher reveals it), `secondsLeft`.

- **Open:** lettered options and the time left. One tap votes, with no confirmation.
- **Voted:** bars fill behind each option with percentages. The student's choice is accent-tinted and labelled "Your answer".
- **Revealed:** the correct option gets a `success` ring and a ✓. Wrong votes aren't marked red, because a poll is not a graded test.
- It appears above the chat on `surface-raised` and disappears when the teacher closes it.
