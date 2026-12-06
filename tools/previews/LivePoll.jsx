const { LivePoll } = window.Still;
function Demo() {
  const [v, setV] = React.useState(null);
  const q = 'At what angle is the range maximum?'; const o = ['30°', '45°', '60°', '90°']; const r = [96, 812, 140, 22];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 320px)', gap: 24, alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 8 }}><p className="pv-cap">Open — tap to vote</p><LivePoll question={q} options={o} voted={v} onVote={setV} results={r} secondsLeft={18} /></div>
      <div style={{ display: 'grid', gap: 8 }}><p className="pv-cap">Voted — results right away</p><LivePoll question={q} options={o} voted={2} results={r} /></div>
      <div style={{ display: 'grid', gap: 8 }}><p className="pv-cap">Answer revealed</p><LivePoll question={q} options={o} voted={2} results={r} correct={1} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
