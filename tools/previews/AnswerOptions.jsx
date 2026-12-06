const { AnswerOptions, QuestionHeader } = window.Still;
const M = ({ tex }) => {
  const ref = React.useRef(null);
  React.useEffect(() => { const go = () => (window.katex ? katex.render(tex, ref.current, { throwOnError: false }) : setTimeout(go, 50)); go(); }, [tex]);
  return <span ref={ref}>{tex}</span>;
};
const opts = [
  { value: 'a', content: <M tex="10\,\text{m}" /> }, { value: 'b', content: <M tex="25\,\text{m}" /> },
  { value: 'c', content: <M tex="50\,\text{m}" /> }, { value: 'd', content: <M tex="100\,\text{m}" /> },
];
function Demo() {
  const [v, setV] = React.useState('b');
  const [flag, setFlag] = React.useState(false);
  const [m, setM] = React.useState(['a', 'c']);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 360px)', gap: '40px 48px', alignItems: 'start' }}>
      <div className="st-content" style={{ display: 'grid', gap: 12 }}>
        <p className="pv-cap">Single answer — tap to choose</p>
        <QuestionHeader number={7} total={30} kind="Single correct" marks={4} negative={1} flagged={flag} onFlag={() => setFlag(!flag)} />
        <p className="body-l" style={{ margin: 0 }}>A particle starts from rest with <M tex="a = 2\,\text{m/s}^2" />. How far does it go in the first <M tex="5\,\text{s}" />?</p>
        <AnswerOptions options={opts} value={v} onChange={setV} onClear={() => setV(null)} />
      </div>
      <div className="st-content" style={{ display: 'grid', gap: 12 }}>
        <p className="pv-cap">Review — your answer was wrong</p>
        <QuestionHeader number={7} total={30} kind="Single correct" marks={4} negative={1} />
        <p className="body-l" style={{ margin: 0 }}>A particle starts from rest with <M tex="a = 2\,\text{m/s}^2" />. How far does it go in the first <M tex="5\,\text{s}" />?</p>
        <AnswerOptions options={opts} value="a" review={{ correct: 'b' }} />
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        <p className="pv-cap">Multiple answers — rounded-square keys</p>
        <QuestionHeader number={12} total={30} kind="One or more correct" marks={4} negative={2} />
        <p className="body-l" style={{ margin: 0 }}>Which of these are vector quantities?</p>
        <AnswerOptions multiple options={[{ value: 'a', content: 'Velocity' }, { value: 'b', content: 'Speed' }, { value: 'c', content: 'Displacement' }, { value: 'd', content: 'Work done by friction on a block sliding down a rough incline' }]} value={m} onChange={setM} onClear={() => setM([])} />
      </div>
      <div style={{ display: 'grid', gap: 12 }}>
        <p className="pv-cap">Multiple answers — review</p>
        <QuestionHeader number={12} total={30} kind="One or more correct" marks={4} negative={2} />
        <p className="body-l" style={{ margin: 0 }}>Which of these are vector quantities?</p>
        <AnswerOptions multiple options={[{ value: 'a', content: 'Velocity' }, { value: 'b', content: 'Speed' }, { value: 'c', content: 'Displacement' }, { value: 'd', content: 'Work done by friction on a block sliding down a rough incline' }]} value={['a', 'b']} review={{ correct: ['a', 'c'] }} />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
