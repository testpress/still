const { Chip } = window.Still;
function Demo() {
  const subjects = ['All', 'Physics', 'Chemistry', 'Biology', 'Maths'];
  const [sel, setSel] = React.useState('Physics');
  return (
    <div className="pv">
      <div><p className="pv-cap">Single choice filter</p><div className="pv-row" style={{ gap: 8 }}>
        {subjects.map((s) => <Chip key={s} selected={s === sel} onClick={() => setSel(s)}>{s}</Chip>)}
      </div></div>
      <div><p className="pv-cap">With icon · disabled</p><div className="pv-row" style={{ gap: 8 }}>
        <Chip icon="funnel-simple">Filters</Chip><Chip icon="calendar-blank">This week</Chip><Chip disabled>Archived</Chip>
      </div></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
