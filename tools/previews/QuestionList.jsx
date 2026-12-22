const { QuestionList } = window.Still;
const STEMS = [
  'The phase difference between current and voltage in an AC circuit is π/4 radian. If the frequency is 50 Hz, the phase difference is equivalent to a time difference of',
  'The voltage across a pure inductor is shown in the diagram. Which of the following diagrams represents the current?',
  'An AC source of 220 V, 50 Hz is connected to a 100 Ω resistor. Find the RMS current.',
  'In a series LCR circuit at resonance, the impedance is equal to',
  'The power factor of a purely inductive circuit is',
];
const live = ['answered', 'answered', 'unanswered', 'unvisited', 'answered'].map((s, i) => ({ stem: STEMS[i], state: s, marked: i === 2 }));
const graded = ['correct', 'wrong', 'skipped', 'correct', 'wrong'].map((s, i) => ({ stem: STEMS[i], state: s }));
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 360 }}>
        <p className="pv-cap">During a practice quiz — current question highlighted</p>
        <QuestionList questions={live} current={2} />
      </div>
      <div className="sp-col" style={{ width: 360 }}>
        <p className="pv-cap">After submitting — graded, filtered to Wrong</p>
        <QuestionList questions={graded} filter="wrong" onFilterChange={() => {}} />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
