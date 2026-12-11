**DateStrip** shows one week of days for choosing a day in the schedule.

**Provide** `value` (the chosen date), `onChange` and `marks` (`{ 'YYYY-MM-DD': count }`). Optional: `today`.

- **The chosen day is filled with the accent** (fill means "on"). Today shows "Today" instead of its weekday.
- **A dot under a day means something is scheduled.** Screen readers announce the count ("Thursday 11 December, today, 3 scheduled").
- **The arrows move one week.** When another week is shown, a "Today" text button returns to the current week.
- **Weeks start on Monday**, as Indian school and coaching timetables do.
- List the chosen day's items below it with `ScheduleRow`. An empty day shows a useful message, such as "Nothing scheduled. Good day to revise."
