const { Streak } = window.Still;
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 330 }}><p className="pv-cap">Today done — the flame is lit and flickers</p>
        <Streak days={12} best={21} todayDone week={['done', 'done', 'rest', 'done', 'today', 'future', 'future']} /></div>
      <div className="sp-col" style={{ width: 330 }}><p className="pv-cap">Not done today — what counts as study</p>
        <Streak days={12} best={21} week={['done', 'done', 'rest', 'done', 'today', 'future', 'future']} /></div>
      <div className="sp-col" style={{ width: 330 }}><p className="pv-cap">Streak broken — starting again</p>
        <Streak days={0} best={21} week={['done', 'missed', 'missed', 'today', 'future', 'future', 'future']} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
