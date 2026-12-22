**Icon** renders an icon from the curated Phosphor set, at 24px, in the current text colour.

**Provide** `name` (see `IconName`). Optional: `size`, `color` (a token), `weight`.

- Use the Regular weight everywhere. `fill` means "on": the active item in `BottomNav` / `NavRail`, and a toggled-on `IconButton`.
- Fill versions exist for house, book-open, exam, chats-circle, user-circle, storefront, bookmark-simple, flag and star.
- Sizes: 24 in bars and rows; 28 inside 64px quick-action tiles; 20 inside large buttons and fields; 16 inside chips and pills.
- The colour follows the adjacent text: `ink` beside titles, `ink-secondary` for supporting icons, `accent-ink` on accent surfaces.
- Don't use a status colour on an icon unless it is in a status pill or a destructive button.
- Decorative icons need no `title`. An icon that is the only content of a control goes in an `IconButton` with a `label`.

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
| `storefront` | The store: courses and test series to buy | A single course |
| `shopping-cart-simple` | The cart: items chosen to buy | Purchases already made |
| `shopping-bag` | My purchases and orders | The store, the cart |
| `tag` | Price, or a price change | A label or category |
| `seal-percent` | Offer, discount or coupon | A score or percentage result |
| `credit-card` / `wallet` | Payment method / institute wallet balance | — |

### Adding an icon

1. Check the existing set first. Reuse an icon instead of adding a near-duplicate.
2. Take it from phosphoricons.com (or `@phosphor-icons/core`) in **Regular**. Add a Fill version only if it will be a toggle or a navigation item.
3. Save the SVG unchanged to `assets/Icons/<name>.svg` (256 × 256, `currentColor`).
4. Add its path to `components/src/icons-data.js` under the same name, add the name to `IconName` in `index.d.ts`, and rebuild the bundle.
5. Add a row to the table above if its meaning could be confused with another icon.

Don't add icons from other families, redraw icons, or change their stroke.
