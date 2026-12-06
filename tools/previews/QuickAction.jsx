const { QuickAction } = window.Still;
function Demo() {
  return (
    <div className="pv-phone">
      <div className="qa">
        <QuickAction icon="play-circle" label="Live classes" badge="2" />
        <QuickAction icon="exam" label="Practice tests" />
        <QuickAction icon="notebook" label="Study notes" />
        <QuickAction icon="currency-inr" label="Pay fees" />
      </div>
      <div className="qa">
        <QuickAction icon="calendar-blank" label="Timetable" />
        <QuickAction icon="chart-line-up" label="Reports" />
        <QuickAction icon="certificate" label="Certificates" />
        <QuickAction icon="question" label="Help" />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
