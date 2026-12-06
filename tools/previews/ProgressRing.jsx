const { ProgressRing } = window.Still;
function Demo() {
  return (
    <div className="pv-row" style={{ gap: 32, alignItems: 'center' }}>
      <ProgressRing value={45} size={64} stroke={4} label="Course 45% complete"><span className="label">45%</span></ProgressRing>
      <ProgressRing value={100} size={64} stroke={4} tone="success" label="Complete"><span className="label">Done</span></ProgressRing>
      <ProgressRing value={70} size={40} label="70%" />
      <ProgressRing value={30} size={24} stroke={2.5} label="Downloading 30%" />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
