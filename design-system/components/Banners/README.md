**Banners** — the institute's promo banners on Home.

**Provide** `items` (`{ src, alt, onClick }`). Optional: `ratio` (`video` 16:9 by default, `square` or `cover`), `label`.

- **Swipe between them.** The next banner peeks in from the right, so people can tell there's more.
- **No auto-play.** A banner moves only when the student moves it. Moving content steals attention and fails accessibility rules.
- **Up to 5.** Anything after the fifth is dropped. Fewer is better.
- **The dots show where you are.** The current one is longer (a shape, not only a colour), and each dot is tappable. One banner gets no dots and takes the full width.
- **`alt` is required.** Banners carry their text inside the image, so `alt` says what the banner says.
- Once per screen, on Home only. Never on learning or test screens.
- Institutes design these images themselves. Give them the size (1280 × 720) and a safe area, and that's all.
