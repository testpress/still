const { StatusPill } = window.Still;
function Demo() {
  return (
    <div className="pv-row" style={{ gap: 8 }}>
      <StatusPill>Draft</StatusPill>
      <StatusPill tone="accent">New</StatusPill>
      <StatusPill tone="success" icon="check-circle">Completed</StatusPill>
      <StatusPill tone="warning" icon="clock">Due today</StatusPill>
      <StatusPill tone="danger" icon="warning-circle">Overdue</StatusPill>
      <StatusPill tone="neutral" icon="lock-simple">Locked</StatusPill>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
