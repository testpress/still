**TopBar** is the app bar at the top of a screen: back button, title and actions. It has no border; a shadow appears only when content scrolls under it.

**Provide** `title`. Optional: `onBack` (for inner screens), `actions` (`{icon, label, onClick}`), `variant`, `sticky` and `scrolled` (from `useScrolled`).

- `standard` for inner screens: `title-m`, one line, truncated. Without a back button, the title starts at the 20px screen margin.
- `large` for top-level destinations: the title is below the bar in `headline` and **scrolls away with the content**.
- Once the large title has scrolled away, the same title fades into the bar (`duration-short`), so the screen name is always visible.
- **Top-bar actions are for occasional tasks** (info, settings, share). Anything used often on the screen goes at the bottom, in an `ActionBar` or `ActionPill`.
- **Two icons at most.** If you pass three or more, the first stays as an icon and the rest move behind ⋮ (`Menu`). Order actions by how often they are used.
- `scrolled`: `elevation-1` appears under the bar; never a border. Use `useScrolled(scrollRef, 48)`, where 48 is about the headline's height.
- `sticky` keeps the bar at the top (`layer-nav`). Sticky `Tabs` sit directly under it.
- **Badges:** an action can have a `badge` (a dot or a count), such as the bell on Home. Keep badged actions among the two visible ones; a badge behind ⋮ can't be seen.
