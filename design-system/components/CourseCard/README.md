**CourseCard**, **CardRow** and **ContinueCard** are the cards for courses and for resuming a lesson.

### CourseCard

A course in a grid (store) or a horizontal row (Home → My courses).

**Provide** `image`, `title` and `onClick`, usually with `meta` (teacher · lessons). Then **either** `progress` (enrolled) **or** `price` / `wasPrice` (store). Optional: `badge`, `cover`.

- **It has no surface of its own.** The 16:9 cover (`radius-md`) is the block, and the text sits on the screen below it.
- **Without an image,** it shows the `ContentCover` for `cover`. The default is `course`; set it when the card shows a test, notes or another type.
- Spacing groups the content: 12px from cover to text, 4px from title to meta, and 12px to the progress or price.
- Title in `title-s` (Medium; one name per card), up to two lines. Meta in `body`/`ink-secondary`, one line.
- In a row or grid, the text block leaves room for two title lines plus meta, so **prices and progress bars line up** even when one title is shorter.
- A card on its own has no extra room. The price or progress sits 12px below the meta, for one-line and two-line titles.
- `CardRow` lines up its cards for you. In a grid, put the cards directly next to each other, or wrap each one once, in a list item or a link. Cards nested deeper than that won't line up.
- **Progress:** a 4px `accent` bar and "45% complete" / "Not started" / "Completed" in `body-s`/`ink-tertiary`.
- **Price:** in `title-s` with tabular figures. An old price is struck through in `ink-tertiary`. "Free" counts as a price.
- **Badge:** one `StatusPill` in the cover's top-left corner: New, Live, Bestseller. Never more than one.
- The whole card is one button. When pressed, `surface-secondary` extends 8px around it, with corners at `radius-md` + 8 so they stay concentric with the cover.

### CardRow

- A horizontal, snapping row that extends to the screen edges.
- Cards are 70% of the screen width (at most `media-max-width`, 280px), so part of the next card is visible, showing the row scrolls.
- Put a `SectionHeader` with "See all" above it.
- Place it directly in the screen's content (inside `margin-screen`). It extends to the screen edges by itself.
- Its 20px inner padding leaves room for the first card's 8px pressed fill. Don't put it inside a container that clips, or the first card's pressed fill loses its left edge.

### ContinueCard

The single card at the top of Home for resuming the last lesson.

**Provide** `image`, `title`, `meta` (subject · lesson n of m · time left), `progress` and `onClick`. Without an image it shows the video cover; set `cover` if the lesson is another type.

- A `surface-raised` card with `elevation-1` (white with a soft shadow in light theme): 112px thumbnail with watched progress, the title (two lines), meta, and a 40px `accent` play disc at the end.
- Tapping anywhere on the card resumes the lesson; there is no separate button.
- One per screen, at the top. If there is nothing to continue, leave it out instead of showing an empty state.
