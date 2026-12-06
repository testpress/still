const { LiveCard } = window.Still;
function Demo() {
  const [r, setR] = React.useState(false);
  return (
    <div style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <LiveCard status="live" viewers="1,240" subject="Physics" title="Projectile motion — your questions" teacher="Dr. Anitha Rao" />
      <LiveCard status="upcoming" when="6:30 pm" startsIn="in 2 h" subject="Chemistry" title="Mole concept: problem set" teacher="Karthik S" reminded={r} onRemind={() => setR(!r)} />
      <LiveCard status="ended" recording subject="Maths" title="Limits — common traps" teacher="Priya N" />
      <LiveCard status="ended" subject="Maths" title="Continuity" teacher="Priya N" />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
