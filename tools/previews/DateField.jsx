const { DateField } = window.Still;
function Demo() {
  const [d, setD] = React.useState('2027-05-02'); const [t, setT] = React.useState('16:30'); const [e, setE] = React.useState('');
  return (
    <div className="sp"><div className="sp-col" style={{ width: 340, gap: 20 }}>
      <DateField label="Exam date" value={d} onChange={setD} min="2026-12-11" helper="We’ll plan your revision backwards from this day." />
      <DateField label="Remind me at" type="time" value={t} onChange={setT} />
      <DateField label="Date of birth" value={e} onChange={setE} max="2012-12-31" />
      <DateField label="Reschedule to" value="2026-12-07" onChange={() => {}} error="Choose a day from today onwards." />
    </div></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
