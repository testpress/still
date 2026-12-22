**Mistakes and saved questions template:** one place to revise every question a student got wrong, left unanswered or saved. It shows five phone screens.

- **Mistakes:** a `SegmentedControl` for Mistakes and Saved with counts, subject `Chip`s, then a `ListSection` per chapter with a `SavedQuestionRow` for each question.
- **Retry button at the bottom:** "Retry 17 Physics mistakes", in an `ActionBar`. It retries only the questions not yet understood, for the subject chosen.
- **One mistake:** the student's answer and the correct one (`AnswerOptions` in review), then the `SolutionBlock`.
- At the bottom, **Still unclear** and **Understood** are two equal `tonal` buttons, so neither answer is nudged. Save sits in the top bar, as it is used occasionally.
- **Retry:** the question again without the answer, with **Check answer** at the bottom. No timer: this is revision, not a test.
- **After retrying:** a `ResultPanel` with `fill`, stating what was marked as understood and what stays. **Retry the 5 again** is the primary action.
- **Saved:** questions bookmarked anywhere in the app, grouped the same way, with a note on how to save more.

**Rules**

- Questions are added automatically after every test and quiz: wrong and not answered. Students don't have to collect them.
- Getting a question right on retry marks it as understood. The student can also mark it from the solution.
- Never delete a mistake without the student's action. Understood questions move out of the retry set but stay findable.
