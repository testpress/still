const { SelectField } = window.Still;
const STATES = ['Andhra Pradesh', 'Assam', 'Bihar', 'Delhi', 'Gujarat', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana', 'Uttar Pradesh', 'West Bengal'].map((s) => ({ value: s, label: s }));
const BATCHES = [
  { value: 'm', label: 'JEE 2027 · Morning', description: 'Mon–Sat · 7:00 AM' },
  { value: 'e', label: 'JEE 2027 · Evening', description: 'Mon–Sat · 6:00 PM' },
  { value: 'w', label: 'JEE 2027 · Weekend', description: 'Sat & Sun · 9:00 AM' },
];
function Demo() {
  const [st, setSt] = React.useState(null);
  const [b, setB] = React.useState('m');
  const [st2, setSt2] = React.useState('Tamil Nadu');
  return (
    <div className="pv-cols">
      <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
        <SelectField label="State" placeholder="Choose your state" options={STATES} value={st} onChange={setSt} />
        <SelectField label="Batch" options={BATCHES} value={b} onChange={setB} sheetTitle="Choose a batch" />
        <SelectField label="Target exam" placeholder="Choose an exam" options={[]} error="Choose an exam to see matching courses" />
        <SelectField label="Centre" value="cbe" options={[{ value: 'cbe', label: 'Coimbatore' }]} disabled />
      </div>
      <div>
        <p className="pv-cap">What opens — search appears above 8 options</p>
        <div style={{ position: 'relative', height: 460, borderRadius: 16, overflow: 'hidden', boxShadow: 'inset 0 0 0 1px var(--border-subtle)' }}>
          <SelectField label="State" options={STATES} value={st2} onChange={setSt2} defaultOpen inline className="pv-hidefield" />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
