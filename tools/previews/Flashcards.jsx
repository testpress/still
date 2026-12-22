const { Flashcards } = window.Still;
const CARDS = [
  { front: 'What is the RMS value of an alternating current with peak value I₀?', back: 'I_rms = I₀ / √2, about 0.707 I₀. It is the steady current that gives the same heating in a resistor.' },
  { front: 'In a purely inductive circuit, how does the current lag the voltage?', back: 'By π/2 (90°). The current reaches its peak a quarter of a cycle after the voltage.' },
  { front: 'What is the average power in a purely capacitive AC circuit?', back: 'Zero. The capacitor stores energy for half a cycle and returns it in the next.' },
];
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 360 }}>
        <p className="pv-cap">Question side — tap to turn over; drag or swipe to sort</p>
        <Flashcards cards={CARDS} />
      </div>
      <div className="sp-col" style={{ width: 360 }}>
        <p className="pv-cap">Answer side — right for Knew it, left for Still learning</p>
        <Flashcards cards={CARDS} index={1} flipped />
      </div>
      <div className="sp-col" style={{ width: 360 }}>
        <p className="pv-cap">End of the deck</p>
        <Flashcards.Summary learning={5} knew={9} onView={() => {}} onPractise={() => {}} next={{ label: 'Take the quiz', onClick: () => {} }} />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
