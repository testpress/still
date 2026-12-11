**Moments** shows festival and national-day backgrounds. Each one switches on automatically for a few days around the date, then switches off.

`Moments` is a `PatternSurface` that selects its pattern from the date. On other days, it uses the institute's own pattern, or no pattern.

### What to provide

- **`regions`**: the institute's state codes, for example `['TN']`. Regional moments show only in those regions. Without `regions`, only all-India moments show.
- **`skip`** or **`only`**: the moments the institute has turned off or on. Religious moments should be a setting the institute controls.
- **`fallback`**: the pattern to use on other days, for example `"study"`. Without it, the surface is plain.
- **`children`**: content, or a function `(moment) => …` to show the greeting.

```jsx
<Moments regions={['TN']} skip={institute.hiddenMoments} fallback="study" fade="bottom">
  {(m) => (<>
    <Moments.Greeting moment={m} />
    <span className="title-m">{student.name}</span>
  </>)}
</Moments>
```

### The 20 moments

| Moment | When it shows | Where |
|---|---|---|
| New Year | 31 Dec – 1 Jan | All India |
| Makar Sankranti | 2 days before – the day | All India |
| Pongal | 2 days before Bhogi – Mattu Pongal | Tamil Nadu, Puducherry |
| Republic Day | 25 – 26 Jan | All India |
| Holi | 2 days before Holika Dahan – Holi | All India |
| Eid al-Fitr | day before – a day after (depends on the moon sighting) | All India |
| International Women's Day | 7 – 8 Mar | All India |
| Tamil New Year | 13 – 14 Apr | Tamil Nadu, Puducherry |
| Easter | Good Friday – Easter Sunday | All India |
| Eid al-Adha | day before – Eid | All India |
| Independence Day | 14 – 15 Aug | All India |
| Onam | 3 days before First Onam – Thiruvonam | Kerala |
| Ganesh Chaturthi | 2 days before – the day | All India |
| Teachers' Day | 4 – 5 Sep | All India |
| Navratri · Dussehra | day before – Dussehra | All India |
| Ayudha · Saraswati Puja | day before – the day | South India |
| Diwali | 3 days before Naraka Chaturdashi – Diwali | All India |
| Guru Nanak Jayanti | day before – the day | All India |
| Children's Day | 13 – 14 Nov | All India |
| Christmas | 23 – 25 Dec | All India |

When two moments overlap, the one with the nearer day is shown; then a regional one; then the shorter one.

For example, in Tamil Nadu, Ayudha Puja is shown during Navratri, and Pongal is shown instead of Sankranti.

### Rules

- **One colour.** The drawings are filled with the accent, like every pattern. Never add festival colours.
- **No deities or people.** The drawings show objects associated with the day: diyas, kites, the pongal pot, lanterns, the pookalam.
- **Keep the window short.** A background that stays for weeks loses its meaning.
- **One-line greeting.** `Moments.Greeting` is one line of text, such as "Happy Diwali". No banners or pop-ups.
- **Use only in the drawer header and the Home greeting band.** Never behind a test, a question, a video or a form.
- **Use the device's local date.**

### Dates are data

- Lunar festivals change date every year. The two Eids depend on the moon being sighted and can shift by a day.
- Holi 2027 is listed as 22 Mar by some calendars and 23 Mar by others.
- This file contains dates for 2027 and 2028, and marks the uncertain ones with `verify`.
- Confirm the dates each year, and send them from the backend with `Moments.setCalendar([...])` when the app starts.
- `exports/moments.json` contains the same calendar for native apps and backends.
- When a year has no dates, that festival doesn't show. Nothing breaks.

### Native apps

Each tile is in `assets/Moments/<id>.svg`. It is black and 400 × 400. Tint it with the accent and repeat it, in the same way as `PatternSurface`.
