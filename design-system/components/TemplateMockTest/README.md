**Mock test** — a full-length mock in the real exam's conventions: instructions, subjects, and a calculator only where the exam has one. Three phone screens and the tablet test screen. For short chapter tests, use **Assessment**.

### 1 · Instructions
- The pattern in `body-s` ("Full mock · JEE Main pattern"), the test name in `title-l`, and the four facts.
- **A sections table:** subject, then how many questions of each type. The marking scheme sits under it in one line.
- **"What the question colours mean"**: the `QuestionPalette` legend in the exam's own scheme (NTA here). Students learn it before the clock starts.
- **"Before you start"**: the timer runs on the server; answers are saved on the phone; switching subjects; auto-submit. Say whether there's a calculator.
- **Question language**: a `SelectField`, switchable on any question later.
- **A `Checkbox` declaration.** Start test stays disabled until it's ticked.

### 2 · Subjects
- **`Tabs` under the test bar, one per subject.** The count shows answered out of total ("18/25"), so the student sees their spread.
- The question kind names the section: "Section A · Single correct".

### 3 · Calculator (CAT, GATE)
- A **calculator** button appears in the test bar only when the exam has one.
- **Phone:** `ExamCalculator kind="basic"`, docked below the question.
- **Tablet:** `kind="scientific"` stays open in the side pane, beside the question.
