const { MasteryLevel } = window.Still;
function Demo() {
  return (
    <div className="pv">
      <div>
        <p className="pv-cap">Levels 0–3 — filled segments plus the level in words</p>
        <div className="sp-col">
          <MasteryLevel level={0} />
          <MasteryLevel level={1} />
          <MasteryLevel level={2} />
          <MasteryLevel level={3} />
        </div>
      </div>
      <div>
        <p className="pv-cap">Without the word, where the level is stated nearby</p>
        <div className="pv-row"><MasteryLevel level={2} showLabel={false} /></div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
