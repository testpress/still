**Streak** shows the number of consecutive days with study.

**Provide** `days`, `week` (seven entries from Monday: `done` · `rest` · `missed` · `today` · `future`) and `todayDone`. Optional: `best`, `goal`.

- **The flame is lit when today's study is done.** It is drawn in three layers (`flame-outer`, `flame-mid`, `flame-core`).
- Each layer flickers slightly at its own interval, so the animation doesn't visibly repeat.
- When today's study is done, the flame appears with a grow-in over `duration-long`.
- It then flickers faster and taller for one second before returning to its normal flicker.
- **Before that, it is a grey outline of the same flame**, with one line saying what counts as study: "Watch a lesson or answer 10 questions".
- **Reduced motion:** when the phone requests less motion, the flame is lit but doesn't move. Native apps follow the same setting.
- **`Streak.Flame`** can also be placed on Home or the You tab next to the day count, at most once per screen. The flame colours are never used for anything else.
- **The week shows ticks, not flames.** A rest day shows a dash and keeps the streak.
- **Let institutes allow one rest day a week.**
- When a streak breaks, say so once ("Start a streak today"), and keep showing the best streak.
- Don't send notifications such as "You lost your 30-day streak!", and don't make students feel guilty.
- **Only real study counts:** a lesson watched past halfway, a test, or 10 questions. Opening the app doesn't count.
- **Never show it during a test or live class.** It belongs on Home or the You tab.
- No emoji, sparks, glow or sound. The flicker is the only motion.
