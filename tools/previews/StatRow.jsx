const { StatRow } = window.Still;
function Demo() { return <div style={{ maxWidth: 360 }}><StatRow items={[{ value: '6h 20m', label: 'learning' }, { value: '14', label: 'lessons' }, { value: '2', label: 'tests' }]} /></div>; }
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
