# Moments

Festival and national-day backgrounds that switch on by themselves for a few days around the day, and switch off after.

`Moments` is a `PatternSurface` that picks its pattern from the date. On other days it falls back to the institute's own pattern, or to nothing.

## What to provide

- **`regions`**: the institute's state codes, for example `['TN']`. Regional moments show only there. Leave it out and only all-India moments show.
- **`skip`** or **`only`**: the moments the institute turned off or on. Religious moments should be a setting the institute controls.
- **`fallback`**: the pattern to wear on ordinary days, for example `"study"`. Leave it out for a plain surface.
- **`children`**: content, or a function `(moment) => …` when you want to show the greeting.

```jsx
<Moments regions={['TN']} skip={institute.hiddenMoments} fallback="study" fade="bottom">
  {(m) => (<>
    <Moments.Greeting moment={m} />
    <span className="title-m">{student.name}</span>
  </>)}
</Moments>
```

## The 20 moments

| Moment | When it shows | Where |
|---|---|---|
| New Year | 31 Dec – 1 Jan | All India |
| Makar Sankranti | 2 days before – the day | All India |
| Pongal | 2 days before Bhogi – Mattu Pongal | Tamil Nadu, Puducherry |
| Republic Day | 25 – 26 Jan | All India |
| Holi | 2 days before Holika Dahan – Holi | All India |
| Eid al-Fitr | day before – a day after (the moon decides) | All India |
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

When two overlap, the nearer day wins, then the regional one, then the shorter one. So Ayudha Puja wins inside Navratri in Tamil Nadu, and Pongal wins over Sankranti there.

## Rules

- **One colour.** The drawings are filled with the accent, the same as every pattern. Never add festival colours.
- **No deities, no people.** We draw the things of the day instead: diyas, kites, the pongal pot, lanterns, the pookalam.
- **Short.** A background that stays up for weeks stops meaning anything.
- **Quiet greeting.** `Moments.Greeting` is one line of text, like "Happy Diwali". No banners and no pop-ups.
- **Only the drawer header and the home greeting band.** Never behind a test, a question, a video or a form.
- **Use the device's local date.**

## Dates are data

Lunar festivals move every year. The two Eids depend on the moon being sighted and can shift by a day; Holi 2027 is listed as 22 Mar by some calendars and 23 Mar by others. This file carries dates for 2027 and 2028, and marks the uncertain ones with `verify`.

- Confirm the dates each year, and send them from the backend with `Moments.setCalendar([...])` when the app starts.
- `exports/moments.json` is the same calendar for native apps and backends.
- When a year has no dates, that festival simply doesn't show. Nothing breaks.

## Native

Each tile is in `assets/Moments/<id>.svg`. It is black and 400 × 400; tint it with the accent and repeat it, the same way as `PatternSurface`.
