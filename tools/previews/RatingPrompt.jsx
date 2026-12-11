const { RatingPrompt } = window.Still;
function Demo() {
  const [done, setDone] = React.useState(false);
  return (
    <div className="sp">
      <div className="sp-col"><p className="pv-cap">Asked once, right after the class</p>
        <div className="rp-card"><RatingPrompt subject="Rotational motion — torque · Arjun Menon" onSkip={() => {}} onSubmit={() => {}} /></div></div>
      <div className="sp-col"><p className="pv-cap">2 stars — what went wrong (optional)</p>
        <div className="rp-card"><RatingPrompt subject="Rotational motion — torque · Arjun Menon" value={2} onChange={() => {}} onSkip={() => {}} onSubmit={() => setDone(true)} /></div></div>
      <div className="sp-col"><p className="pv-cap">Sent</p>
        <div className="rp-card"><RatingPrompt done doneNote="Ratings are shared without your name." /></div></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
