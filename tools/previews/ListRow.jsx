const { ListRow, Avatar, StatusPill, Icon, IconButton } = window.Still;
const thumb = (a, b) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 9"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="16" height="9" fill="url(#g)"/><circle cx="11.5" cy="3.5" r="1.6" fill="#fff" opacity=".35"/></svg>`);
function Demo() {
  const [mobile, setMobile] = React.useState(false);
  const [dl, setDl] = React.useState({ v: true, n: false });
  const [saved, setSaved] = React.useState(false);
  return (
    <div className="pv-cols" style={{ rowGap: 32 }}>
      <div>
        <p className="pv-cap">Opens something — the whole row is one button</p>
        <ListRow leadingIcon="play-circle" title="Kinematics in one dimension" subtitle="Physics · Lesson 6 of 12" chevron onClick={() => {}} />
        <ListRow leadingIcon="exam" title="Weekly mock test 14" subtitle="42 questions · 90 min" trailing={<StatusPill tone="warning">Due today</StatusPill>} onClick={() => {}} />
        <ListRow leading={<Avatar name="Priya Raman" />} title="Priya Raman" subtitle="Replied to your doubt" meta="2 December" onClick={() => {}} />
        <ListRow leadingIcon="file-text" title="Formula sheet — Mechanics" subtitle="PDF · 1.2 MB" onClick={() => {}}
          trailing={<IconButton icon="bookmark-simple" label="Bookmark" selected={saved} onClick={() => setSaved(!saved)} />} />
        <p className="pv-cap" style={{ marginTop: 24 }}>Lessons — thumbnail · selected = playing now · disabled = not released</p>
        <ListRow thumbnail={{ src: thumb('#5b7fb8', '#2c3e63'), duration: '14:05', progress: 100 }} title="1. Units and dimensions" meta="Watched" onClick={() => {}} />
        <ListRow thumbnail={{ src: thumb('#6e8f86', '#2f4a44'), duration: '18:42', progress: 40 }} title="2. Motion in a straight line" meta="Playing · 11 min left" selected onClick={() => {}} />
        <ListRow thumbnail={{ src: thumb('#8a7cae', '#3d3460'), duration: '22:10' }} title="3. Vectors and scalars" meta="22 min" onClick={() => {}} />
        <ListRow thumbnail={{ duration: '25:30' }} title="4. Laws of motion" meta="Releases 8 December" disabled onClick={() => {}} trailing={<Icon name="lock-simple" size={18} />} />
      </div>
      <div>
        <p className="pv-cap">Dense list — hairline dividers</p>
        <ListRow leadingIcon="receipt" title="Term 2 fee" meta="30 November" trailing="₹12,500" divider />
        <ListRow leadingIcon="receipt" title="Test series" meta="12 November" trailing="₹1,499" divider />
        <ListRow leadingIcon="receipt" title="Study material" meta="2 October" trailing="₹850" />
        <p className="pv-cap" style={{ marginTop: 24 }}>With a control — the whole row toggles it</p>
        <ListRow control="switch" title="Download over mobile data" subtitle="Videos may use about 600 MB an hour" checked={mobile} onCheckedChange={setMobile} />
        <ListRow control="checkbox" leadingIcon="video-camera" title="Video · 720p" subtitle="312 MB" checked={dl.v} onCheckedChange={(v) => setDl({ ...dl, v })} />
        <ListRow control="checkbox" leadingIcon="file-text" title="Notes PDF" subtitle="2.4 MB" checked={dl.n} onCheckedChange={(v) => setDl({ ...dl, n: v })} />
        <ListRow control="switch" title="Offline mode" subtitle="Turned off by your institute" disabled />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
