const { TopBar, IconButton, TestTimer, ProgressRing, StatusPill, TopicRow, Flashcards, QuestionList, ResultSummary, Callout, Button, ActionBar, MasteryLevel } = window.Still;
const STEPS = (target) => [
  { icon: 'cards', title: 'Learn with flashcards', subtitle: '14 cards', done: true, onClick: () => {} },
  { icon: 'clipboard-text', title: 'Take the quiz', subtitle: target, onClick: () => {} },
];
function Chapter() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Alternating current" onBack={() => {}} actions={[{ icon: 'info', label: 'How mastery works' }]} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <div className="tpl-mastery">
            <ProgressRing value={19} size={64} stroke={5}><span className="label">19%</span></ProgressRing>
            <div style={{ display: 'grid', gap: 6 }}>
              <p className="title-s" style={{ margin: 0 }}>3 of 16 topics mastered</p>
              <StatusPill>High weightage</StatusPill>
            </div>
          </div>
          <div style={{ height: 24 }} />
          <TopicRow index={1} title="Definition and properties of AC" level={1} defaultOpen steps={STEPS('Score 9 of 14 to reach Practising')} />
          <TopicRow index={2} title="Peak, RMS and average values" level={2} steps={[]} />
          <TopicRow index={3} title="Circuits with only a resistor" level={3} steps={[]} />
          <TopicRow index={4} title="Circuits with only an inductor" level={0} steps={[]} />
          <TopicRow index={5} title="Circuits with only a capacitor" level={0} steps={[]} divider={false} />
          <div style={{ height: 24 }} />
        </div>
      </div>
    </div>
  );
}
const CARDS = Array.from({ length: 14 }, (_, i) => ({
  front: 'In a purely inductive circuit, how does the current lag the voltage?',
  back: 'By π/2 (90°). The current reaches its peak a quarter of a cycle after the voltage.',
}));
function Card() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Definition and properties of AC" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <Flashcards cards={CARDS} index={5} flipped />
        </div>
      </div>
    </div>
  );
}
function Deck() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Definition and properties of AC" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 16 }}>
          <Flashcards.Summary learning={5} knew={9} onView={() => {}} onPractise={() => {}} next={{ label: 'Take the quiz', onClick: () => {} }} />
        </div>
      </div>
    </div>
  );
}
const STEMS = [
  'The phase difference between current and voltage in an AC circuit is π/4 radian. If the frequency is 50 Hz, the phase difference is equivalent to a time difference of',
  'The voltage across a pure inductor is shown in the diagram. Which of the following diagrams represents the current?',
  'The phase difference between the voltage and the current in an AC circuit is π/4. If the frequency is 50 Hz, this is equivalent to a time difference of',
  'An AC source of 220 V, 50 Hz is connected to a 100 Ω resistor. Find the RMS current.',
  'In a series LCR circuit at resonance, the impedance is equal to',
  'The power factor of a purely inductive circuit is',
];
function List() {
  const qs = ['answered', 'answered', 'unanswered', 'answered', 'unvisited', 'unvisited'].map((s, i) => ({ stem: STEMS[i], state: s, marked: i === 2 }));
  return (
    <div className="tpl-phone">
      <div className="tpl-testbar">
        <IconButton icon="arrow-left" label="Back to the question" />
        <span className="title-s tpl-testbar__t">All questions</span>
        <TestTimer seconds={817} running={false} />
      </div>
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <QuestionList questions={qs} current={3} />
          <div style={{ height: 16 }} />
        </div>
      </div>
      <ActionBar><Button fullWidth>Submit quiz</Button></ActionBar>
    </div>
  );
}
function Result() {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Quiz result" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <p className="body ink2" style={{ margin: '0 0 16px' }}>Definition and properties of AC</p>
          <ResultSummary score={4} total={14} correct={4} wrong={7} skipped={3} time="4 s per question" />
          <div style={{ height: 24 }} />
          <Callout tone="info" title="9 correct reaches Practising">You got 4. Review the solutions, then try again.</Callout>
          <div className="tpl-level"><span className="body-s ink2">Your level</span><MasteryLevel level={1} /></div>
        </div>
      </div>
      <ActionBar>
        <div style={{ display: 'grid', gap: 12 }}>
          <Button fullWidth>Retake quiz</Button>
          <Button fullWidth variant="secondary">Review solutions</Button>
        </div>
      </ActionBar>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(5, 360px)' }}>
      <div><p className="pv-cap">Chapter — mastery per topic, the next step and its target</p><Chapter /></div>
      <div><p className="pv-cap">Flashcards — one card at a time, sorted by the student</p><Card /></div>
      <div><p className="pv-cap">End of the deck — practise what's still being learnt</p><Deck /></div>
      <div><p className="pv-cap">Quiz — every question with its status</p><List /></div>
      <div><p className="pv-cap">Result — the score, the target and what to do next</p><Result /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
