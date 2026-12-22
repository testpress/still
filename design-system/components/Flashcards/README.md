**Flashcards** is a deck for revision, used with one thumb: one card at a time, swiped right for Knew it or left for Still learning. The summary follows the last card.

**Provide** `cards` (`{ front, back }`). Optional: `fill`, `onFinish(results)`, `onView(pile)`, `lang`.

- `onPractise(cards)` receives the cards still being learnt.
- `next` (`{ label, onClick }`) is the step after the deck, usually "Take the quiz".
- To control the deck from outside, pass `index`, `flipped` and `results`.


- **Built for one thumb.** Swipe the card right for **Knew it**, left for **Still learning**. Swiping works with either hand, before or after turning the card over.
- As the card moves, it tilts and shows "Knew it" or "Still learning" in words. Released past about a third of its width, it flies off; short of that, it springs back.
- **The same two answers are equal buttons at the bottom**, each on the side of its swipe: Still learning on the left, Knew it on the right. Swiping is never the only way.
- **Undo** sits beside "Card 6 of 14". It is used occasionally, so it stays out of the bottom row.
- Tap the card to turn it over. The question side is `surface-secondary`; the answer side is `surface-accent`, labelled "Answer".
- Arrow keys sort the focused card: → Knew it, ← Still learning.
- The next card waits behind the current one and shows as the top card is swiped away.
- The card turns over in `duration-medium` and flies off in `duration-short`. With reduced motion it crossfades and sorts without moving.
- A light haptic tap confirms each sort.
- "Card 6 of 14", Undo and a `ProgressBar` sit above the card.
- **Use `fill`** so the deck fills the screen below the top bar and the buttons land at the bottom, in the thumb's reach.
- Write cards in `.st-content`, so maths and Indian scripts render as in lessons.

### `Flashcards.Summary`

- "Deck finished", the two piles with counts, and View for each. With `fill`, the actions sit at the bottom of the screen.
- **Practise the 5 again** is the primary action and repeats only the cards still being learnt. With none left, `next` becomes the primary action.
- No celebration screen, confetti or "Yay". The counts say how it went.
