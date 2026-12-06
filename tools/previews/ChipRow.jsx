const { ChipRow, Chip } = window.Still;
function Demo() {
  const [f, setF] = React.useState('All');
  return (
    <div style={{ overflow: 'hidden', boxSizing: 'border-box', width: 360, padding: '0 var(--margin-screen)', margin: '0 calc(-1 * var(--margin-screen))' }}>
      <p className="pv-cap">Scrolls sideways; first chip lines up with the margin</p>
      <ChipRow label="Filter results">{['All', 'Lessons', 'Tests', 'Notes', 'Doubts', 'Live classes'].map((c) => <Chip key={c} selected={f === c} onClick={() => setF(c)}>{c}</Chip>)}</ChipRow>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
