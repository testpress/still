**QuestionHeader** is the line above a question. It shows the question number, the marks and the Mark for review flag.

**Provide** `number` and `total`. Optional: `kind` ("Single correct", "One or more correct", "Numerical"), `marks`, `negative`, `flagged`, `onFlag`.

- "Question 7 **of 30**" in `label` ("of 30" in `ink-tertiary`), then "Single correct · +4 / −1" in `body-s`, tabular figures.
- **Mark for review** is a `flag` toggle at the end. It follows the palette's scheme.
- By default (NTA), the filled flag is `review` purple. With `scheme="still"`, it becomes the `highlight` badge: the same yellow flag as the still palette.
- Always show negative marking when it applies; students use it to decide whether to guess.
