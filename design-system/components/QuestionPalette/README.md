The question palette of an exam — **in the language students already know from NTA (JEE, NEET, CUET) and IBPS / SBI exam screens.** Someone who has practised on the official mock should read it without thinking. Tap a number to jump.

**Provide** `states` (one per question, in order), `current`, `onJump`, and `scheme` for the exam family; `legend={false}` when space is tight.

### Pick the scheme your students sit

| `scheme` | Exams | Language |
| --- | --- | --- |
| `still` | Any — offered to students as a choice in settings | still.'s own: soft circles, a flag badge, a proportion bar (below) |
| `nta` (default) | NTA (JEE Main, NEET, CUET), JEE Advanced, IBPS, SBI, GATE, CAT — the TCS iON family | Five shapes and colours (below) |
| `bluebook` | SAT, PSAT (College Board's Bluebook app) | Dashed box = unanswered, filled = answered, red bookmark = for review, pin above = current |
| `review` | GRE, GMAT Focus | A list: question number, status in words (Answered / Not answered / Not seen), bookmark when marked |

Each is drawn in still.'s calm colours — tinted fills, no solid walls — but **the meanings and marks follow the real exam**, so practice here transfers to test day. One scheme per test; never mix.

**The legend lives in the sheet**, above the grid, every time — students check it, especially under pressure.

### `nta` in detail

| State | Shape | Colour |
| --- | --- | --- |
| Not visited | Rounded square | `surface-secondary` fill, `border-default` outline, `ink-secondary` number |
| Not answered | Shield pointing down | `danger-subtle` fill, `danger` outline and number |
| Answered | House pointing up | `success-subtle` fill, `success` outline and number |
| Marked for review | Circle | `review-subtle` fill, `review` outline and number |
| Answered & marked for review | Circle **with a green tick badge** | as marked, plus a solid `success` tick |

- **Softened, not solid.** Each cell is a tinted fill with a 1.5px outline and the number in the state's colour — the official shapes and hues, without a wall of saturated blocks. The only solid mark is the small green tick.
- **Shape and colour both carry the state**, as on the official screens — so it still works for colour-blind students.
- The shapes are drawn in still.'s colours with softened corners; the meanings are not ours to change. Don't invent new states or reorder them.
- **Current question:** a 2px `accent` ring around the cell.
- **Legend:** all five states always, in the official order, each shape showing its count — exactly how students scan it before submitting.
- Cells 48 × 44, five to a row on phones (more from 600px). Numbers in white (`surface`), tabular.
- In a `BottomSheet` ("All questions"; Bluebook calls it by the section and module), legend on top, **Submit test** pinned in the footer. Sections go in `Tabs` above the grid.
- Screen readers hear "Question 5, Marked for review".

### `still` in detail

For students who'd rather have something calmer than the official look. Offer it in **Settings → Test appearance**, next to the exam's own scheme; the exam's scheme stays the default.

| State | Look |
| --- | --- |
| Answered | Soft `surface-accent-strong` circle, `accent-ink` number |
| Not answered | Empty circle with a 1.5px `border-control` ring |
| Not visited | Faint `surface-secondary` circle, `ink-tertiary` number |
| Marked for review | Not-answered ring **plus a flag badge in `highlight`** |
| Answered & marked | Soft answered circle **plus the same flag badge** |
| Current | Solid `accent` with a soft `surface-accent` halo |

- **Summary on top:** "**10** of 20 answered", a 6px bar showing answered (accent) and seen-but-unanswered (grey) as parts of the whole, then a two-column key with counts.
- **Fill = answered, flag = marked.** The two stack, so "answered & marked" needs no extra state to learn.
- The flag badge uses `highlight` — macaw yellow for most brands, a deep shade of the brand when the brand is yellow-orange (see Institutional theming). The icon is always there; never a bare yellow dot.
- Pair it with `QuestionHeader scheme="still"`, whose Mark for review toggle becomes the same yellow badge.

### After grading
**`still`, graded** — the same soft circles, in solutions review. Correct: soft green circle. Wrong: soft red circle **with a red ring** (shape as well as hue). Not answered: empty ring. Marked keeps its flag badge. Current looks exactly as in the exam — solid `accent` with a halo, no result colour: the result is on the question itself, one tap away. Summary reads "**14** of 20 correct" over a green/red bar.
- `filter` (`all` · `correct` · `wrong` · `skipped` · `marked`) **dims** the rest to 32% instead of hiding them — the grid never reflows, so "where are my wrong ones" is visible at a glance.

**`review` list** — in solutions review, pass `correct`, `wrong` (or `-marked` variants) instead of `answered`. The `review` scheme then reads "14 correct · 4 wrong · 2 not answered", with Correct in `success`, Wrong in `danger` and Not answered in `ink-secondary` — each labelled in words.
