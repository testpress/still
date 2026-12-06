Cards for courses, and the one "continue learning" card.

### CourseCard

A course in a grid (store) or a horizontal row (Home → My courses).

**Provide** `image`, `title`, `onClick`; usually `meta` (teacher · lessons); then **either** `progress` (enrolled) **or** `price` / `wasPrice` (store); optionally `badge`.

- **No surface of its own** — the 16:9 cover (`radius-md`) is the block, and text sits on the screen below it. Grouping comes from spacing: 12px cover → text, 4px title → meta, 12px → progress or price.
- Title in `title-s` (Medium — one name per card), up to two lines. Meta in `body`/`ink-secondary`, one line.
- The text block always reserves two title lines plus meta, so **prices and progress bars line up** across a row even when titles differ in length.
- **Progress**: a 4px `accent` bar and "45% complete" / "Not started" / "Completed" in `body-s`/`ink-tertiary`.
- **Price** in `title-s` with tabular figures; an old price struck through in `ink-tertiary`. "Free" is a price.
- **Badge**: one `StatusPill` in the cover's top-left corner — New, Live, Bestseller. Never more than one.
- The whole card is one button. Pressed shows `surface-secondary` bleeding 8px around it, with corners at `radius-md` + 8 so they stay concentric with the cover.

### CardRow

Horizontal, snapping row that bleeds to the screen edges. Cards are 70% of the screen wide (at most `media-max-width`, 280px), so the next card peeks in and says "scroll me". Put a `SectionHeader` with "See all" above it. Place it directly in the screen's content (inside `margin-screen`): it reaches out to the screen edges by itself, and its 20px inner padding leaves room for the first card's 8px pressed fill. Don't put it inside a box that clips — the first card's pressed fill would lose its left edge.

### ContinueCard

The single "pick up where you left off" card at the top of Home.

**Provide** `image`, `title`, `meta` (subject · lesson n of m · time left), `progress`, `onClick`.

- `secondary` card: 112px thumbnail with watched progress, title (two lines), meta, and a 40px `accent` play disc at the end.
- The whole card resumes — one tap, no separate button to aim for.
- One per screen, at the top. If there's nothing to continue, leave it out rather than showing an empty state.
