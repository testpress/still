**VideoPlayer** plays lesson videos.

**Provide** `src` (or `poster` for previews), `title`, `chapters`, `onBack` and `onDoubt`. Optional: `captionsText`, `onFullscreen`.

### Always dark

- The player sets `data-theme="dark"` on itself, whatever the app theme, because dark surroundings suit video.
- Controls sit on top and bottom gradient overlays, never on boxes.
- The seek fill and thumb use the dark `accent`, so they follow the institution's colour.

### Controls

- **Top:** back, the title (one line), and **"Ask a doubt at 12:40"**, a translucent pill that records the exact second. On narrow players, it shortens to the icon and time.
- **Centre:** −10s, a 64px play/pause on a translucent disc, and +10s.
- **Bottom:** "12:40 / 18:42 · chapter name", then speed, captions (Fill when on), settings and full screen. The seek bar is below.
- **Seek bar:** 4px track (6px while dragging), with buffered content in a lighter grey, **gaps between chapters** and a 14px thumb.
- While dragging, a label shows the time and chapter. The whole 24px strip is the touch target.
- Seek bar keyboard: ← → 5s, Page Up/Down 30s, Home/End.

### Behaviour

- **Controls fade after 3 seconds of playback.** A tap shows them, and another tap hides them. While hidden, a 2px progress line stays on the bottom edge.
- **Double-tap the left or right third** to skip 10s, with a "10s" ripple.
- **When paused, the controls stay visible.** They also stay visible while the seek bar is dragged.
- Captions sit above the controls, and move to the bottom edge when the controls hide.
- Keyboard: Space or K play/pause, J/L skip, C captions.
- Play and pause use the Phosphor **Fill** weight. This is the one exception to "Fill means on", because play/pause controls are solid in all video players.

### Live

- Pass `live` (`{viewers, behind, onGoLive}`) for a live class.
- The time is replaced by "● Live · 1,240 watching", the speed control and forward skip are removed, and the seek bar fills red to the end.
- When `behind` (seconds) is set, the row shows "0:42 behind · Go live", and tapping it returns to the live position.
