**ResultSummary** is the top section of a test result.

**Provide** `score`, `total`, `correct`, `wrong` and `skipped`. Optional: `rank`, `candidates`, `percentile`, `resultsOn` (when the rank isn't available yet), `accuracy`, `time`, `sections` (`{ name, score, total }`).

- **The score is the largest element on the screen**, shown out of the total. Negative scores use a true minus sign (−4).
- **Rank and percentile are together** in one `surface-secondary` box.
- If they are published later, say when: "Rank and percentile on Sunday, 21 Dec, after everyone finishes." Never show a blank or a dash.
- **Right, wrong and skipped:** one bar plus a legend with icons and numbers, so the meaning never depends on colour alone.
- **Each section** has a thin accent bar and a score. A negative section shows an empty bar and its negative score.
- No confetti, trophies or "Great job!" messages. Show the numbers, and put advice below in `InsightCard`.
- Indian number grouping: 38,560 and 1,20,450.
