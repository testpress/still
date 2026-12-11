**Mock test template:** a full-length mock that follows the real exam's conventions: instructions, subjects, and a calculator only where the exam provides one.

It shows three phone screens and the tablet test screen. For short chapter tests, use the **Assessment** template.

### 1 · Instructions

- The pattern in `body-s` ("Full mock · JEE Main pattern"), the test name in `title-l`, and the four facts.
- **A sections table:** each subject, with the number of questions of each type. The marking scheme is one line under it.
- **"What the question colours mean":** the `QuestionPalette` legend in the exam's own scheme (NTA here), so students learn it before the timer starts.
- **"Before you start":** the timer runs on the server; answers are saved on the phone; how to switch subjects; auto-submit. State whether there is a calculator.
- **Question language:** a `SelectField`. It can be changed later on any question.
- **A `Checkbox` declaration.** Start test stays disabled until it is ticked.

### 2 · Subjects

- **`Tabs` under the test bar, one per subject.** Each count shows answered out of total ("18/25"), so students can see how their attempts are spread.
- The question kind names the section: "Section A · Single correct".

### 3 · Calculator (CAT, GATE)

- A **calculator** button appears in the test bar only when the exam has a calculator.
- **Phone:** `ExamCalculator kind="basic"`, docked below the question.
- **Tablet:** `kind="scientific"`, open in the side pane beside the question.
