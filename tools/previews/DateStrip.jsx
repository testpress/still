const { DateStrip, ScheduleRow } = window.Still;
const TODAY = new Date(2026, 11, 11);
const k = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const MARKS = { '2026-12-08': 2, '2026-12-09': 1, '2026-12-11': 3, '2026-12-12': 1, '2026-12-14': 2, '2026-12-16': 1 };
function Demo() {
  const [d, setD] = React.useState(TODAY);
  const n = MARKS[k(d)] || 0;
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 360 }}><p className="pv-cap">This week — dots mean something is on</p>
        <DateStrip value={d} onChange={setD} today={TODAY} marks={MARKS} />
        <div style={{ marginTop: 8 }}>
          {n ? [
            <ScheduleRow key="a" time="4:00 PM" end="5:30 PM" kind="live" status="now" title="Rotational motion — torque" detail="Arjun Menon · Physics" action="Join" onAction={() => {}} onClick={() => {}} />,
            <ScheduleRow key="b" time="7:00 PM" end="8:00 PM" kind="live" title="Organic chemistry — doubts hour" detail="Priya R · Chemistry" onClick={() => {}} />,
            <ScheduleRow key="c" time="11:59 PM" kind="deadline" title="Assignment 6 — Thermodynamics" detail="Upload answer sheets" onClick={() => {}} />,
          ].slice(0, n) : <p className="body ink2" style={{ margin: '16px 0' }}>Nothing scheduled. Good day to revise.</p>}
        </div></div>
      <div className="sp-col" style={{ width: 360 }}><p className="pv-cap">Another week — “Today” returns to this week</p>
        <DateStrip value={new Date(2026, 11, 17)} today={TODAY} marks={MARKS} onChange={() => {}} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
