const { TopBar, ActionBar, Button, Checkbox, SelectField, QuestionHeader, AnswerOptions, NumericAnswer, QuestionPalette, TestTimer, IconButton, Tabs, BottomSheet, ExamCalculator, Callout, Icon } = window.Still;
const OPTS = [{ value: 'a', content: '2.5 rad/s²' }, { value: 'b', content: '5 rad/s²' }, { value: 'c', content: '10 rad/s²' }, { value: 'd', content: '20 rad/s²' }];
const PAL = ['answered','answered','unanswered','answered','marked','answered','answered-marked','answered','unanswered','answered','answered','answered','marked','answered','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited','unvisited'];
function Bar({ title, seconds, onCalc, onPalette, wide }) {
  return (
    <div className={'tpl-testbar' + (wide ? ' tpl-testbar--wide' : '')}>
      <IconButton icon="x" label="Exit test" />
      <span className="title-s tpl-testbar__t">{title}</span>
      <TestTimer seconds={seconds} running={false} />
      {onCalc ? <IconButton icon="calculator" label="Calculator" onClick={onCalc} /> : null}
      {onPalette ? <IconButton icon="squares-four" label="All questions" onClick={onPalette} /> : null}
    </div>
  );
}
function Instructions() {
  const [ok, setOk] = React.useState(false); const [lang, setLang] = React.useState('en');
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Instructions" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <p className="body-s ink2" style={{ margin: 0 }}>Full mock · JEE Main pattern</p>
          <h1 className="title-l" style={{ margin: '4px 0 0' }}>JEE Main mock 6 — Paper 1</h1>
          <div className="tpl-facts"><Fact k="Questions" v="75" /><Fact k="Time" v="3 hours" /><Fact k="Marks" v="300" /><Fact k="Wrong answer" v="−1" /></div>
          <p className="title-s" style={{ margin: '28px 0 8px' }}>Sections</p>
          <table className="mt-table body-s">
            <thead><tr><th>Subject</th><th>Section A<br /><span>MCQ</span></th><th>Section B<br /><span>Numerical</span></th></tr></thead>
            <tbody>{['Physics', 'Chemistry', 'Mathematics'].map((s) => <tr key={s}><td className="item">{s}</td><td>20</td><td>5</td></tr>)}</tbody>
          </table>
          <p className="body-s ink2" style={{ margin: '8px 0 0' }}>All questions: +4 for correct, −1 for wrong, 0 if not answered.</p>
          <p className="title-s" style={{ margin: '28px 0 8px' }}>What the question colours mean</p>
          <QuestionPalette states={[]} legend />
          <p className="title-s" style={{ margin: '28px 0 8px' }}>Before you start</p>
          <ul className="tpl-rules body">
            <li>The timer runs on our server. It keeps going if you leave the app or lose the internet.</li>
            <li>Your answers are saved on this phone as you go, and sent when you’re online.</li>
            <li>Switch subjects at the top at any time. The test submits itself at 3:00:00.</li>
            <li>No calculator — the real exam doesn’t have one.</li>
          </ul>
          <div style={{ height: 20 }} />
          <SelectField label="Question language" value={lang} onChange={setLang} options={[{ value: 'en', label: 'English' }, { value: 'hi', label: 'हिंदी', lang: 'hi' }, { value: 'ta', label: 'தமிழ்', lang: 'ta' }]} helper="You can switch on any question." />
          <div style={{ height: 16 }} />
          <Checkbox checked={ok} onChange={setOk} label="I have read the instructions and I’m ready" description="I will not use another device or anyone’s help during the test." />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button disabled={!ok}>Start test</Button></ActionBar>
    </div>
  );
}
function Fact({ k, v }) { return <div className="tpl-fact"><span className="body-s ink3">{k}</span><span className="label-l">{v}</span></div>; }
function Sections({ value, onChange }) {
  return <Tabs label="Subjects" value={value} onChange={onChange} items={[{ value: 'p', label: 'Physics', count: '18/25' }, { value: 'c', label: 'Chemistry', count: '9/25' }, { value: 'm', label: 'Mathematics', count: '0/25' }]} />;
}
function Question() {
  const [sec, setSec] = React.useState('p'); const [v, setV] = React.useState('b');
  return (
    <div className="tpl-phone">
      <Bar title="JEE Main mock 6" seconds={6234} onPalette={() => {}} />
      <Sections value={sec} onChange={setSec} />
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 16 }}>
          <QuestionHeader number={19} total={25} kind="Section A · Single correct" marks={4} negative={1} onFlag={() => {}} />
          <p className="body-l" style={{ margin: '12px 0 20px' }}>A wheel starts from rest and reaches 50 rad/s in 10 s with uniform angular acceleration. What is its angular acceleration?</p>
          <AnswerOptions options={OPTS} value={v} onChange={setV} onClear={() => setV(null)} />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button variant="secondary">Previous</Button><Button>Save and next</Button></ActionBar>
    </div>
  );
}
function WithCalculator() {
  const [n, setN] = React.useState('');
  return (
    <div className="tpl-phone">
      <Bar title="CAT mock 3 · QA" seconds={1712} onCalc={() => {}} onPalette={() => {}} />
      <div className="tpl-scroll">
        <div className="tpl-pad" style={{ paddingTop: 12 }}>
          <QuestionHeader number={8} total={22} kind="Type in the answer" marks={3} onFlag={() => {}} />
          <p className="body-l" style={{ margin: '12px 0 20px' }}>A shopkeeper marks an item 40% above cost and gives a 15% discount. What is the profit percentage?</p>
          <NumericAnswer value={n} onChange={setN} unit="%" />
        </div>
      </div>
      <div className="mt-dock"><ExamCalculator kind="basic" onClose={() => {}} /></div>
    </div>
  );
}
function Tablet() {
  const [v, setV] = React.useState('');
  return (
    <div className="tpl-tablet" style={{ flexDirection: 'column' }}>
      <Bar wide title="GATE CS mock 2 — General Aptitude + CS" seconds={7420} onCalc={() => {}} />
      <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: 'minmax(0,1fr) 392px' }}>
        <div className="tpl-scroll"><div className="tpl-qcol">
          <QuestionHeader number={31} total={65} kind="Numerical answer" marks={2} onFlag={() => {}} />
          <p className="body-l" style={{ margin: '12px 0 20px' }}>A cache has a hit time of 2 ns, a miss penalty of 80 ns and a hit rate of 97%. What is the average memory access time in ns? (Round to 2 decimals.)</p>
          <NumericAnswer value={v} onChange={setV} unit="ns" />
        </div></div>
        <aside className="tpl-palside"><ExamCalculator kind="scientific" onClose={() => {}} /></aside>
      </div>
      <div className="tpl-tbar"><Button variant="secondary" size="md">Previous</Button><span style={{ flex: 1 }} /><Button variant="text" size="md">Submit test</Button><Button size="md">Save and next</Button></div>
    </div>
  );
}
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 40 }}>
      <div className="tpl-four" style={{ gridTemplateColumns: 'repeat(3, 360px)' }}>
        <div><p className="pv-cap">1 · Instructions — sections, marks, colours, language, then Start</p><Instructions /></div>
        <div><p className="pv-cap">2 · Subjects as tabs, answered out of total</p><Question /></div>
        <div><p className="pv-cap">3 · Calculator docked below — the question stays readable (CAT has one; JEE doesn’t)</p><WithCalculator /></div>
      </div>
      <div><p className="pv-cap">Tablet — GATE: the scientific calculator stays open beside the question</p><Tablet /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
