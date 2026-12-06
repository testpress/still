const { ProgressBar } = window.Still;
function Demo() {
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 24 }}>
      <ProgressBar value={62} label="Course progress" showValue />
      <ProgressBar value={18} label="Syllabus covered" showValue />
      <ProgressBar value={85} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
