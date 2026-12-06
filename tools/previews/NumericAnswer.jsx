const { NumericAnswer } = window.Still;
function Demo() {
  const [v, setV] = React.useState('');
  return (
    <div className="pv-cols" style={{ alignItems: 'start' }}>
      <div><p className="pv-cap">Answering</p><NumericAnswer value={v} onChange={setV} unit="m/s" helper="Enter a number, up to 2 decimal places" /></div>
      <div><p className="pv-cap">Review — wrong, with the correct value</p><NumericAnswer value="12.5" unit="m/s" review={{ correct: 14.7, tolerance: 0.05 }} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
