**Banners** shows the institute's promotional banners on Home.

**Provide** `items` (`{ src, alt, onClick }`). Optional: `ratio` (`video` 16:9 by default, `square` or `cover`), `label`.

- **Students swipe between banners.** Part of the next banner is visible on the right, which shows there are more.
- **No auto-play.** A banner moves only when the student swipes. Auto-moving content distracts and fails accessibility rules.
- **Up to 5 banners.** Any after the fifth are dropped. Fewer is better.
- **Dots show the position.** The current dot is longer (a shape change, not only colour), and every dot is tappable.
- A single banner has no dots and uses the full width.
- **`alt` is required.** Banner text is part of the image, so `alt` must contain what the banner says.
- Use once per screen, on Home only. Never on learning or test screens.
- Institutes design the images themselves. Give them the size (1280 × 720) and a safe area.
