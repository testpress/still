const { ResultSummary } = window.Still;
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 360 }}><p className="pv-cap">Results out — NEET mock, 180 questions</p>
        <ResultSummary score={512} total={720} rank={1204} candidates={38560} percentile={96.9} correct={136} wrong={20} skipped={24} accuracy={87} time="2h 51m"
          sections={[{ name: 'Physics', score: 112, total: 180 }, { name: 'Chemistry', score: 148, total: 180 }, { name: 'Botany', score: 128, total: 180 }, { name: 'Zoology', score: 124, total: 180 }]} /></div>
      <div className="sp-col" style={{ width: 360 }}><p className="pv-cap">Rank comes later — JEE Main mock with negative marks</p>
        <ResultSummary score={-4} total={300} resultsOn="Sunday, 21 Dec" correct={9} wrong={22} skipped={44} accuracy={29} time="1h 40m"
          sections={[{ name: 'Physics', score: 8, total: 100 }, { name: 'Chemistry', score: -6, total: 100 }, { name: 'Mathematics', score: -6, total: 100 }]} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
