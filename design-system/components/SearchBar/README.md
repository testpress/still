**SearchBar** is the search screen. Tapping the `SearchField` on Home (or the search icon in a `TopBar`) opens it, with the field focused and the keyboard open.

**Parts:** `SearchBar` (back + focused field), `SearchSuggestions` (recent searches or suggestions) and a `ChipRow` of `Chip` filters.

Results are grouped `ListRow`s with `Highlight`, and `EmptyState` covers no results.

### 1 · Empty field: recent searches

- Up to 5 recent searches, newest first, each with `clock-counter-clockwise`. **×** removes one; **Clear all** is on the "Recent" line.
- Tapping a recent search runs it.
- If there are no recent searches, show nothing: no tips and no illustration.

### 2 · Typing: suggestions

- Suggestions appear after the first character and update about 250ms after typing stops. Up to 5.
- **The typed part is in `ink-tertiary`** and the rest of each suggestion is in `ink`, so the added text stands out without extra weight.
- Tapping a row runs that search. **↖** (`arrow-up-left`) copies the suggestion into the field to continue typing ("kinematics " → "kinematics graphs").

### 3 · Results

- The query stays in the field, and the keyboard closes.
- **Filters** are in a `ChipRow` directly under the bar: All, then the kinds that have results. One is selected at a time; All is the default.
- **Results are grouped by kind:** Lessons, Tests, Notes, Doubts. Each group has a `caption` line such as "Lessons · 6".
- Under All, each group shows at most 3 rows, with "See all 6" when there are more. A filter shows the full list.
- Matched words are in **Medium** (`Highlight`), so it is clear why each result matched.

### 4 · No results

- An `EmptyState` that **repeats the query** and the active filter, gives the likely reason, and offers one next step.
- The next step is "Search everything" when a filter is on; otherwise, suggest checking the spelling or using fewer words.
- Always offer a next step. No illustrations.

### Behaviour

- Back from results returns to suggestions, keeping the query. Back again leaves search.
- Search supports Indian scripts. Pass `lang` on results so the line heights are correct.
