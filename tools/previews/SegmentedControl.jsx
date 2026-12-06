const { SegmentedControl } = window.Still;
function Demo() {
  const [a, setA] = React.useState('upcoming');
  const [b, setB] = React.useState('Week');
  return (
    <div className="pv">
      <div className="pv-phone"><SegmentedControl fullWidth value={a} onChange={setA}
        options={[{ value: 'upcoming', label: 'Upcoming' }, { value: 'attempted', label: 'Attempted' }, { value: 'missed', label: 'Missed' }]} /></div>
      <div><SegmentedControl value={b} onChange={setB} options={['Day', 'Week', 'Month']} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
