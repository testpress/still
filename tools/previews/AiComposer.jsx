const { AiComposer } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24, maxWidth: 360 }}>
      <p className="pv-cap">Empty — camera and mic</p>
      <AiComposer onPhoto={() => {}} onVoice={() => {}} hint="3 questions left today" />
      <p className="pv-cap">Typing — Send appears</p>
      <AiComposer onPhoto={() => {}} onVoice={() => {}} value="Why is the range maximum at 45°?" onChange={() => {}} />
      <p className="pv-cap">While an answer is streaming — Stop</p>
      <AiComposer onPhoto={() => {}} busy onStop={() => {}} />
      <p className="pv-cap">Out of questions</p>
      <AiComposer onPhoto={() => {}} disabled hint="You've used today's 10 questions. More tomorrow, or ask a teacher." />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
