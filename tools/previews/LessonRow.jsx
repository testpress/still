const { LessonRow, ChapterGroup } = window.Still;
const thumb = (a, b) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/><circle cx="11.5" cy="3.5" r="1.6" fill="#fff" opacity=".35"/></svg>`);
function useDownload(initial) {
  const [d, setD] = React.useState({ state: initial, progress: initial === 'downloading' ? 35 : 0 });
  React.useEffect(() => {
    if (d.state !== 'downloading') return undefined;
    const t = setInterval(() => setD((x) => (x.progress >= 100 ? { state: 'done', progress: 100 } : { ...x, progress: x.progress + 5 })), 300);
    return () => clearInterval(t);
  }, [d.state]);
  return { ...d, onDownload: () => setD({ state: 'downloading', progress: 0 }), onCancel: () => setD({ state: 'idle', progress: 0 }), onRemove: () => setD({ state: 'idle', progress: 0 }) };
}
function Demo() {
  const d1 = useDownload('done'), d2 = useDownload('downloading'), d3 = useDownload('idle'), d4 = useDownload('idle');
  const [remind, setRemind] = React.useState(false);
  return (
    <div className="pv-cols" style={{ alignItems: 'start' }}>
      <div>
        <ChapterGroup number={1} title="Units and measurement" done={5} total={5} duration="1 h 20 min" />
        <ChapterGroup number={2} title="Motion in a straight line" done={2} total={7} duration="2 h 10 min" defaultOpen>
          <LessonRow index={1} type="video" title="Position and displacement" meta="14 min" status="done" onClick={() => {}} />
          <LessonRow index={2} type="video" title="Velocity and speed" meta="11 min left" playing onClick={() => {}} />
          <LessonRow index={3} type="notes" title="Formula sheet" meta="PDF · 6 pages" status="done" download={d1} onClick={() => {}} />
          <LessonRow index={4} type="video" title="Acceleration" meta="22 min" download={d2} onClick={() => {}} />
          <LessonRow index={5} type="test" title="Chapter test" meta="20 questions · 30 min" onClick={() => {}} />
        </ChapterGroup>
      </div>
      <div>
        <p className="pv-cap">Live classes · locked</p>
        <LessonRow type="live" title="Doubt clearing: kinematics" live={{ state: 'live' }} meta="Karthik S" onClick={() => {}} />
        <LessonRow type="live" title="Graphs of motion" live={{ state: 'upcoming', time: 'Today, 6:00 PM', reminded: remind, onRemind: () => setRemind(!remind) }} meta="Dr. Anitha Rao" onClick={() => {}} />
        <LessonRow type="audio" title="Revision: equations of motion" meta="9 min" download={d3} onClick={() => {}} />
        <LessonRow type="video" title="Relative velocity" meta="Pro · 16 min" locked="buy" onClick={() => {}} />
        <LessonRow type="video" title="Motion in a plane" locked="release" releaseDate="8 December" />
        <p className="pv-cap" style={{ marginTop: 16 }}>With thumbnails — a list of videos only (never mixed with tiles)</p>
        <LessonRow type="video" title="Position and displacement" meta="14 min" status="done" thumbnail={{ src: thumb('#5b7fb8', '#2c3e63'), duration: '14:05' }} onClick={() => {}} />
        <LessonRow type="video" title="Velocity and speed" meta="11 min left" status="progress" progress={40} thumbnail={{ src: thumb('#6e8f86', '#2f4a44'), duration: '18:42' }} onClick={() => {}} />
        <p className="pv-cap" style={{ marginTop: 16 }}>Tap ↓ to download — tap the ring to cancel</p>
        <LessonRow type="video" title="Projectile motion" meta="19 min" download={d4} onClick={() => {}} />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
