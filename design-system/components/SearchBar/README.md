The search screen. Tapping the `SearchField` on Home (or the search icon in a `TopBar`) opens it; the field is focused and the keyboard is up.

**Pieces:** `SearchBar` (back + focused field), `SearchSuggestions` (recent or suggestions), `ChipRow` of `Chip` filters, results as grouped `ListRow`s with `Highlight`, and `EmptyState` for no results.

### 1 · Empty field → recent searches

- Up to 5 recent searches, newest first, each with `clock-counter-clockwise`. A **×** removes one; **Clear all** sits on the "Recent" line.
- Tapping a recent search runs it.
- Nothing recent? Show nothing — no tips, no illustration.

### 2 · Typing → suggestions

- Appear after the first character, updated about 250ms after typing pauses. Up to 5.
- **What they've typed steps back to `ink-tertiary`**; the rest of the suggestion stays `ink`. The eye lands on what each suggestion adds — no extra weight in a repeated list.
- Tapping a row searches it. The **↖** (`arrow-up-left`) copies it into the field so they can keep typing ("kinematics " → "kinematics graphs").

### 3 · Results

- The query stays in the field; the keyboard closes.
- **Filters** in a `ChipRow` right under the bar: All, then the kinds that have results. One selected at a time; All is the default.
- **Grouped by kind** — Lessons, Tests, Notes, Doubts — each with a `caption` line "Lessons · 6" and at most 3 rows under All, with "See all 6" when there are more. A filter shows the full list.
- Matched words are **Medium** (`Highlight`), so people see why each result is there.

### 4 · No results

- `EmptyState` that **repeats the query** and the active filter, says the likely reason, and offers one way out: "Search everything" when a filter is on, otherwise suggestions to check spelling or use fewer words.
- Never a dead end and never a cartoon.

### Behaviour

- Back from results returns to suggestions with the query kept; back again leaves search.
- Search covers Indian scripts: pass `lang` on results so line heights are right.
