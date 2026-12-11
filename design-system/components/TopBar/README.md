The app bar at the top of a screen: back, title, actions. No border; a soft shadow only once content scrolls under it.

**Provide** `title`; `onBack` for inner screens; `actions` (`{icon, label, onClick}`); `variant`; `sticky` and `scrolled` (from `useScrolled`).

- `standard` for inner screens: `title-m`, single line, truncated. The title starts at the 20px screen margin when there's no back button.
- `large` for top-level destinations: the title sits below the bar in `headline` and **scrolls away with the content**. Once it's gone, the same title fades into the bar (`duration-short`) so you always know where you are.
- **Two icons at most.** Pass three or more and the first stays as an icon while the rest go behind ⋮ (`Menu`) automatically. Order actions by how often they're used.
- `scrolled`: `elevation-1` appears under the bar — never a border. Wire it with `useScrolled(scrollRef, 48)`, where 48 is roughly the headline's height.
- `sticky` keeps the bar at the top (`layer-nav`). Sticky `Tabs` sit right under it.
- **Badges:** an action can carry `badge` (a dot or a count), such as the bell on Home. Keep badged actions among the two shown, because a badge behind ⋮ can't be seen.
