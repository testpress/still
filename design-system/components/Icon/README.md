Renders an icon from the curated Phosphor set at 24px, in the current text colour.

**Provide** `name` (see `IconName`), optionally `size`, `color` (a token), `weight`.

- Regular weight everywhere. `fill` means "on": the active item in `BottomNav` / `NavRail`, and a toggled-on `IconButton`. Fill exists for house, book-open, exam, chats-circle, user-circle, bookmark-simple, flag and star.
- Sizes: 24 in bars, rows and tiles' contexts; 28 inside 64px quick-action tiles; 20 inside large buttons and fields; 16 inside chips and pills.
- Colour follows the text it sits with: `ink` beside titles, `ink-secondary` for supporting icons, `accent-ink` on accent surfaces. Never colour an icon with a status colour unless it sits in a status pill or a destructive button.
- Decorative icons need no `title`. An icon that is the only content of a control goes in `IconButton` with a `label`.

### One meaning per icon

| Icon | Means | Not |
| --- | --- | --- |
| `flag` | Mark a question for review | Report a problem |
| `bookmark-simple` | Save to revisit later | Mark for review |
| `star` | Rate a course or teacher | Favourite, important |
| `arrow-clockwise` | Retry after a failure, reload | Redo, replay a video |
| `wifi-slash` | Offline / no connection | Downloads off |
| `translate` | Change content language | Change app settings |
| `pencil-simple` | Edit something you wrote | Take a test |
| `paperclip` / `camera` / `image` | Attach a file / take a photo / pick from gallery | — |

### Adding an icon

1. Check the set first — reuse beats a near-duplicate.
2. Take it from phosphoricons.com (or `@phosphor-icons/core`) in **Regular**. Add a Fill version only if it will be a toggle or a nav item.
3. Save the SVG unchanged to `assets/Icons/<name>.svg` (256 × 256, `currentColor`).
4. Add its path to `components/src/icons-data.js` under the same name, add the name to `IconName` in `index.d.ts`, rebuild the bundle.
5. Add a row to the table above if its meaning could be confused with another icon.

Never mix in another family, redraw an icon, or change its stroke.
