const { VideoPlayer } = window.Still;
const poster = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><rect width="160" height="90" fill="#1d3b33"/><rect x="10" y="10" width="140" height="70" rx="3" fill="#24493f"/><path d="M24 64 L60 30 L88 52 L120 24" stroke="#e8efe9" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="120" cy="24" r="2.4" fill="#f2c41a"/><text x="24" y="24" font-family="Georgia" font-size="7" fill="#e8efe9" opacity=".8">v = u + at</text></svg>');
const chapters = [{ start: 0, title: 'Introduction' }, { start: 180, title: 'Displacement' }, { start: 480, title: 'Velocity and speed' }, { start: 840, title: 'Graphs of motion' }];
function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '360px 1fr', gap: 32, alignItems: 'start' }}>
      <div><p className="pv-cap">Phone, portrait — tap to show/hide, double-tap a side to skip 10s, drag the bar</p>
        <VideoPlayer poster={poster} title="Velocity and speed" duration={1122} defaultTime={760} chapters={chapters}
          onBack={() => {}} onDoubt={() => {}} captionsText="So the slope of this line gives us the velocity." /></div>
      <div><p className="pv-cap">Wider — tablet or full screen · press play to see controls fade</p>
        <VideoPlayer poster={poster} title="Velocity and speed" duration={1122} defaultTime={500} chapters={chapters}
          onBack={() => {}} onDoubt={() => {}} captionsText="So the slope of this line gives us the velocity." /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
