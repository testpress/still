**Leaderboard** shows ranks for one test, one batch or one week.

**Provide** `rows` (`{ rank, name, detail, score, change, you, photo }`). Optional: `you` (the student's own row when it isn't in `rows`), `total`, `scoreLabel`.

- **Open on "Around you", not the top.** Most students are far from rank 1, and the five ranks just above them are a realistic target.
- A top-10 view mainly shows most students how far behind they are. Offer "Top" as the second option (a `SegmentedControl` above).
- **Students always see their own row.** If their rank isn't among the rows shown, their row is pinned at the bottom after a gap.
- **The student's row:** accent tint, accent rank and a "You" tag, so it doesn't rely on colour alone.
- **No podium, crowns or medals.** The top three have bolder rank numbers only.
- **Change since last time:** a small caret and number, green for up and grey for down. Moving down isn't an error, so it is never red.
- Indian number grouping (1,204 · 38,560).
- **Privacy:** show the first name and last initial unless the student opts in to their full name. Never show phone numbers.
- Let students hide themselves from public boards while still seeing their own rank.
- Show one scope at a time (this test, this batch, this week), and name it in the screen title.
