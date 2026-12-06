const { InfoTip, QuestionHeader, StatusPill } = window.Still; const InfoLine = InfoTip.Line;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24, padding: 24, maxWidth: 360 }}>
      <p className="pv-cap">Secondary facts behind (i) — tap to open, tap outside or Escape to close</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 140 }}>
        <div style={{ flex: 1 }}><QuestionHeader number={7} total={20} /></div>
        <StatusPill tone="danger" icon="x-circle">Wrong · −1</StatusPill>
        <InfoTip label="About this question" defaultOpen>
          <InfoLine icon="clipboard-text">Single correct · +4 / −1</InfoLine>
          <InfoLine icon="timer">You took 1:42 <span className="st-infotip__soft">· average 1:10</span></InfoLine>
          <InfoLine icon="users">62% got this right</InfoLine>
        </InfoTip>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
