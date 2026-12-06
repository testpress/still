const { Transcript, SearchField } = window.Still;
const SEG = [
  { t: 0, text: 'Today we look at motion with constant acceleration.' },
  { t: 14, text: 'Remember, velocity changes by the same amount every second.' },
  { t: 31, text: 'So if a car starts from rest and accelerates at two metres per second squared…' },
  { t: 47, text: 'after one second it moves at two, after two seconds at four.' },
  { t: 62, text: 'Now, how far does it go? We can’t just multiply speed by time.' },
  { t: 80, text: 'That’s where the second equation of motion comes in.' },
  { t: 96, text: 'Displacement equals u t plus half a t squared.' },
];
function Demo() {
  const [now, setNow] = React.useState(52);
  const [q, setQ] = React.useState('');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '360px 360px', gap: 32, alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 12 }}><p className="pv-cap">Following the video — tap a line to jump</p><Transcript segments={SEG} current={now} onSeek={setNow} /></div>
      <div style={{ display: 'grid', gap: 12 }}><p className="pv-cap">Searching — matches stay, the rest fade</p>
        <SearchField placeholder="Search transcript" value={q || 'second'} onChange={setQ} />
        <Transcript segments={SEG} current={now} onSeek={setNow} query={q || 'second'} generated={false} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
