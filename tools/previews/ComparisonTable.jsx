const { ComparisonTable } = window.Still;
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 360 }}>
        <p className="pv-cap">Institute against other ways to prepare</p>
        <ComparisonTable caption="How we compare" columns={[{ label: 'Local tuition' }, { label: 'Other apps' }, { label: 'Sri Vidya Academy', highlight: true }]} rows={[
          { label: 'Recorded lessons', values: [false, true, true] },
          { label: 'Doubts answered by a teacher', values: [true, false, true] },
          { label: 'All-India mock tests', note: 'NTA pattern', values: [false, true, true] },
          { label: 'Works offline', values: [false, false, true] },
          { label: 'Batch size', values: ['30–40', 'Unlimited', '60'] },
        ]} />
      </div>
      <div className="sp-col" style={{ width: 360 }}>
        <p className="pv-cap">Plans against each other</p>
        <ComparisonTable columns={[{ label: 'Basic' }, { label: 'Plus', highlight: true }, { label: 'Pro' }]} rows={[
          { label: 'Validity', values: ['6 months', '1 year', '2 years'] },
          { label: 'Live classes', values: [true, true, true] },
          { label: 'Test series', values: [false, true, true] },
          { label: 'One-to-one mentor', values: [false, false, true] },
        ]} />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
