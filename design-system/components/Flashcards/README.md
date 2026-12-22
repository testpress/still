**Flashcards** is a deck for revision: one card at a time. The student turns it over, then sorts it into Still learning or Knew it. The summary follows the last card.

**Provide** `cards` (`{ front, back }`). Optional: `onFinish(results)`, `onView(pile)`, `lang`.

- `onPractise(cards)` receives the cards still being learnt.
- `next` (`{ label, onClick }`) is the step after the deck, usually "Take the quiz".
- To control the deck from outside, pass `index`, `flipped` and `results`.


- The whole card is the button that turns it over. **Show answer** below does the same, for students who don't think to tap the card.
- The question side is `surface-secondary`; the answer side is `surface-accent`, labelled "Answer".
- The card turns over in `duration-medium`. With reduced motion it crossfades instead.
- **Still learning** and **Knew it** are both `tonal` and the same size, so neither answer is nudged. They appear only after the answer is shown.
- "Card 6 of 14" and a `ProgressBar` sit above the card.
- Write cards in `.st-content`, so maths and Indian scripts render as in lessons.

### `Flashcards.Summary`

- "Deck finished", the two piles with counts, and View for each.
- **Practise the 5 again** is the primary action and repeats only the cards still being learnt. With none left, `next` becomes the primary action.
- No celebration screen, confetti or "Yay". The counts say how it went.
