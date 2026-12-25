**ContentCover** is the drawing shown when an item has no picture of its own. There is one for each type of content.

Tests, notes and quizzes rarely come with a picture. The drawing fills the space and tells students what the item is before they read the title.

**Provide** `type`: `video`, `live`, `notes`, `test`, `quiz`, `assignment`, `post`, `audio`, `flashcards` or `course` (the default).

You rarely place it yourself. `CourseCard`, `ContinueCard`, `Thumbnail` and `Media` show it when the picture is missing or fails to load. Set their `cover` to the type. `LessonRow` uses its own `type`.

- **A real picture always wins.** If the institute uploads a cover or a video has a poster frame, show that.
- **Write the type in the text too**, for example "Test · 142 of 180". Screen readers skip the drawing.
- Use the 16:9 proportion. At 3:4 and 1:1 the sides of the drawing are cut off.
- Don't put text on it. A `StatusPill` or a duration can sit in a corner, as on any picture.
- In a list where every item is the same type, use the 40px icon tile. A column of identical drawings tells students nothing.
- Posts without a picture can show the title on a `surface-accent-strong` block instead. Use the drawing when the title already sits below the cover.

### Colour

Grounds use the chart hues, and the course cover uses the institute's accent. Two types can share a hue, so the drawing tells them apart.

| Ground | Types |
| --- | --- |
| `accent` | Course |
| `chart-1` | Video, assignment |
| `chart-2` | Quiz |
| `chart-3` | Notes, audio |
| `chart-4` | Test, flashcards |
| `chart-5` | Live class, post |

In the dark theme the ground is mixed with black, because the dark chart hues are too light behind white drawings.

### Files

Native apps and the backend can use the same drawings from `assets/Covers/<type>.svg`. The files use light-theme colours, and the course cover uses Still's default blue.

### Adding a type

1. Draw it at 320 × 180 in `components/src/covers-data.js`: a plain ground, one large circle, and one bold object that is still clear at 96px.
2. Use the colour classes listed at the top of that file.
3. Give the type a ground in `components/bundle.css`, and add it to `ContentType` in `index.d.ts`.
4. Run `pnpm build`, which also writes the file in `assets/Covers`.
