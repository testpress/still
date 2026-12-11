const { ExamCalculator } = window.Still;
function Pressed({ keys, ...p }) {
  const ref = React.useRef(null);
  React.useEffect(() => { keys.forEach((k) => { const b = [...ref.current.querySelectorAll('.st-calc__key')].find((x) => x.getAttribute('aria-label') === k); if (b) b.click(); }); }, []);
  return <div ref={ref} className="ec-panel"><ExamCalculator {...p} /></div>;
}
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col"><p className="pv-cap">Basic — CAT-style (TCS iON). Works out each step as you press.</p>
        <Pressed kind="basic" onClose={() => {}} keys={['1', '2', '5', '0', 'Multiply', '1', '8', 'Percent', 'Store in memory']} /></div>
      <div className="sp-col"><p className="pv-cap">Scientific — GATE-style. Type the whole sum, then =.</p>
        <Pressed kind="scientific" onClose={() => {}} keys={['Square root', '2', 'Close bracket', 'Multiply', 'Sine', '4', '5', 'Close bracket', 'Equals']} /></div>
      <div className="sp-col"><p className="pv-cap">Typing</p>
        <Pressed kind="scientific" keys={['Open bracket', '3', 'Plus', '4', 'Close bracket', 'Power', '2', 'Divide', '7']} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
