**Leaderboard** — ranks for one test, one batch or one week.

**Provide** `rows` (`{ rank, name, detail, score, change, you, photo }`). Optional: `you` (your row, when it isn't in `rows`), `total`, `scoreLabel`.

- **Open on "Around you", not the top.** Most students are nowhere near rank 1. Seeing the five people just above you is something you can act on. A top 10 mostly tells everyone else they're losing. Offer "Top" as the second option (a `SegmentedControl` above).
- **You always see yourself.** If your rank isn't in the rows shown, your row is pinned at the bottom after a gap.
- **Your row:** accent tint, accent rank and a "You" tag. Colour is never the only signal.
- **No podium, crowns or medals.** The top three get bolder rank numbers, and that's all.
- **Movement since last time:** a small caret and number, green up and grey down. Falling isn't an error, so it's never red.
- Indian number grouping (1,204 · 38,560).
- **Privacy:** show first name and last initial unless the student opts in to their full name. Never show phone numbers. Let a student hide themselves from public boards and still see their own rank.
- One scope at a time (this test, this batch, this week). Say which in the screen title.
