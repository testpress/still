**DateStrip** — one week of days, for the schedule.

**Provide** `value` (the chosen date), `onChange`, `marks` (`{ 'YYYY-MM-DD': count }`). Optional: `today`.

- **The chosen day is filled with the accent** (fill means "on"). Today says "Today" instead of its weekday.
- **A dot under a day means something is on it.** Screen readers hear the count ("Thursday 11 December, today, 3 scheduled").
- **Arrows move a week.** Away from this week, a "Today" text button brings you back.
- **Weeks start on Monday**, as Indian school and coaching timetables do.
- Under it, list the day with `ScheduleRow`. An empty day says something useful, like "Nothing scheduled. Good day to revise."
