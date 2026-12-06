const { TestTimer, TopBar } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div className="pv-row" style={{ gap: 24 }}>
        <div><p className="pv-cap">Plenty of time</p><TestTimer seconds={1934} running={false} /></div>
        <div><p className="pv-cap">Last 5 minutes</p><TestTimer seconds={272} running={false} /></div>
        <div><p className="pv-cap">Last minute — live</p><TestTimer seconds={58} /></div>
      </div>
      <div className="pv-phone"><p className="pv-cap">In the test's top bar</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ flex: 1 }}><TopBar title="Weekly test 14" onBack={() => {}} /></div><TestTimer seconds={1934} running={false} />
        </div></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
