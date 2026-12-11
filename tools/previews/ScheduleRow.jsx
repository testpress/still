const { ScheduleRow } = window.Still;
function Demo() {
  return (
    <div className="sp"><div className="sp-col" style={{ width: 360 }}>
      <ScheduleRow time="8:00 AM" end="9:00 AM" kind="lesson" status="done" title="Units and dimensions — recap" detail="Recorded · 52 min" onClick={() => {}} />
      <ScheduleRow time="10:00 AM" end="11:30 AM" kind="live" status="missed" title="Chemical bonding — VSEPR" detail="Priya R · recording ready" onClick={() => {}} />
      <ScheduleRow time="4:00 PM" end="5:30 PM" kind="live" status="now" title="Rotational motion — torque" detail="Arjun Menon · Physics" action="Join" onAction={() => {}} onClick={() => {}} />
      <ScheduleRow time="6:00 PM" end="9:00 PM" kind="test" title="Weekly test 14 — full syllabus" detail="180 questions · 720 marks" onClick={() => {}} />
      <ScheduleRow time="11:59 PM" kind="deadline" title="Assignment 6 — Thermodynamics" detail="Upload answer sheets" onClick={() => {}} />
    </div></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
