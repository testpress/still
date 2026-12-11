const M = ({ tex, d }) => {
  const ref = React.useRef(null);
  React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false, displayMode: !!d }) : setTimeout(go, 50)); go(); }, [tex]);
  return d ? <div ref={ref}>{tex}</div> : <span ref={ref}>{tex}</span>;
};
const { AiAnswer, Button } = window.Still;
const SRC = [{ kind: 'video', title: 'Equations of motion', meta: '12:30' }, { kind: 'note', title: 'Your notes · Kinematics', meta: 'p. 3' }];
function Done() {
  return (
    <AiAnswer title="Why your answer was wrong" sources={SRC} prompts={['Explain simpler', 'Similar question']}
      footer={<Button variant="text" size="md" icon="chalkboard-teacher">Ask a teacher</Button>}>
      <p>You used <M tex="s = at" />. That treats the speed as if it were already <M tex="2\,\text{m/s}" /> from the start, but the particle starts from rest and speeds up.</p>
      <p>With constant acceleration, use <M tex="s = ut + \tfrac12 at^2" />, which gives <b>25 m</b>.</p>
    </AiAnswer>
  );
}
function Live() {
  const [st, setSt] = React.useState('streaming');
  return (
    <AiAnswer title="Why your answer was wrong" status={st} onStop={() => setSt('stopped')}>
      <p>You used <M tex="s = at" />. That treats the speed as if it were already</p>
    </AiAnswer>
  );
}
function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '360px 360px', gap: 32, alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 12 }}><p className="pv-cap">Done — sources, follow-ups, feedback, teacher handoff</p><Done /></div>
      <div style={{ display: 'grid', gap: 24 }}>
        <div style={{ display: 'grid', gap: 12 }}><p className="pv-cap">Thinking — says what it's doing</p><AiAnswer title="Why your answer was wrong" status="thinking" thinkingText="Reading your answer and Lesson 4…" /></div>
        <div style={{ display: 'grid', gap: 12 }}><p className="pv-cap">Streaming — Stop is always there</p><Live /></div>
        <div style={{ display: 'grid', gap: 12 }}><p className="pv-cap">Error — plain words and one next step</p><AiAnswer title="Why your answer was wrong" status="error" onRetry={() => {}} /></div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
