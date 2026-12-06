A test in a list. It answers three questions: **what is it, when, and what do I do now?**

**Provide** `status`, `title`; usually `kind`, `subject`, `questions`, `minutes`, `marks`; then the fields for the status (below) and its handler.

### Anatomy
- `secondary` card, `radius-lg`, 20px padding — a test is genuinely one object.
- Top line: "Mock test · Physics" in `body-s`/`ink-secondary`, and a `StatusPill` at the end.
- Title in `title-s`, two lines at most.
- Facts: "30 questions · 90 min · 120 marks", tabular. Negative marking is shown on the instructions screen and in `QuestionHeader`, not on the list card.
- Footer: **when** on the left (with an icon), **one action** on the right.

### States
| `status` | Pill | When | Action |
| --- | --- | --- | --- |
| `upcoming` | Upcoming (neutral) | Opens Mon 8 Dec, 6 PM | Remind me → Reminder set |
| `open` | Open (accent) | Closes in 2 days | **Start test** |
| `inprogress` | In progress (warning) | 32 min left, plus "18 of 30 answered" bar | **Resume** |
| `pending` | Submitted | Results on 10 Dec | — |
| `result` | — | — | View solutions; the score leads |
| `missed` | Missed | Closed on 2 Dec | Practise anyway (if allowed) |

- **Start and Resume are tonal in a list.** Pass `featured` on the single most urgent test on a screen to make it the tactile primary — one per screen.
- **Results** lead with the score in `title-l` ("86 / 120", the total in `ink-tertiary`), then Rank, Accuracy and Time as small label/value pairs. No green or red for a score — a number isn't good or bad on its own.
- Missed tests dim their title to `ink-secondary`; nothing is red. Missing a test isn't an error.
