A surface block for content that is genuinely one object: a course summary, a live class, a fee due. No border, no shadow.

**Provide** `children`; optionally `tone`, `padding`, `onClick` (makes the whole card one tap target).

- For courses use `CourseCard`; for resuming use `ContinueCard`. `Card` is for everything else that is one object.
- `secondary` for neutral clusters; `accent` for the one featured item on a screen.
- Don't wrap sections in cards — a section is a `SectionHeader` plus content on `surface`.
- Children with their own surface use `radius-sm` (inner = outer − padding).
