**Card** is a surface block for content that is one object, such as a course summary, a live class or a fee due. A card the student can tap is white with a soft shadow.

**Provide** `children`. Optional: `tone`, `padding`, `onClick` (makes the whole card one tap target).

- For courses, use `CourseCard`. For resuming a lesson, use `ContinueCard`. Use `Card` for any other single object.
- With `onClick`, a `secondary` card uses `surface-raised` and `elevation-1`. Without it, the card is flat `surface-secondary` grey.
- `secondary` tone for neutral groups; `accent` tone for the one featured item on a screen.
- Don't wrap sections in cards. A section is a `SectionHeader` plus content on `surface`.
- Children with their own surface use `radius-sm` (inner radius = outer radius − padding).
