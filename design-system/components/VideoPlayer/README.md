The lesson video player.

**Provide** `src` (or `poster` for previews), `title`, `chapters`, `onBack`, `onDoubt`; optionally `captionsText`, `onFullscreen`.

### Always dark
The player sets `data-theme="dark"` on itself, whatever the app theme — the picture sets the light. Controls sit on soft top and bottom gradients, never on boxes. The seek fill and thumb use the dark `accent`, so they follow the institution.

### Controls
- **Top:** back, title (one line), and **"Ask a doubt at 12:40"** — a translucent pill that captures the exact second. On narrow players it shortens to the icon and time.
- **Centre:** −10s, a 64px play/pause on a frosted disc, +10s.
- **Bottom:** "12:40 / 18:42 · chapter name", then speed, captions (Fill when on), settings and full screen; below, the seek bar.
- **Seek bar:** 4px track (6px while dragging) with loaded-ahead in a lighter grey, **chapter gaps**, and a 14px thumb. Dragging shows a bubble with the time and chapter. The whole 24px strip is the target. Keyboard: ← → 5s, Page Up/Down 30s, Home/End.

### Behaviour
- **Controls fade after 3 seconds of playback**; a tap brings them back, another tap hides them. While hidden, a 2px progress line stays on the bottom edge.
- **Double-tap the left or right third** to skip 10s, with a soft "10s" ripple.
- **Paused, controls stay.** Dragging the seek bar keeps them up.
- Captions sit above the controls and drop to the bottom edge when controls hide.
- Keyboard: Space or K play/pause, J/L skip, C captions.
- Play and pause use Phosphor **Fill** — the one exception to "Fill means on": transport controls are solid everywhere people watch video.

### Live
Pass `live` (`{viewers, behind, onGoLive}`) for a live class: the time becomes "● Live · 1,240 watching", the speed control and forward skip go away, the seek bar fills red to the edge. When `behind` (seconds) is set, the row reads "0:42 behind · Go live" and tapping it returns to the edge.
