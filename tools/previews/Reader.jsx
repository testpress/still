const { Reader, BottomSheet } = window.Still;
function NotesPage({ n }) {
  return (
    <div className="rp-page">
      <p className="rp-run">Physics · Laws of Motion · {n}</p>
      {n === 12 ? (<>
        <h2 className="rp-h">4.3 Newton’s second law</h2>
        <p className="rp-p">The rate of change of momentum of a body is proportional to the applied force and takes place in the direction of the force.</p>
        <p className="rp-eq">F = dp/dt = m·a</p>
        <p className="rp-p">For a body of constant mass, the acceleration produced is directly proportional to the net force and inversely proportional to the mass.</p>
        <div className="rp-box"><b>Remember</b><br />Use the net force — add all forces as vectors first, then divide by mass.</div>
        <p className="rp-p">Example 4.4 — A 2 kg block on a smooth floor is pulled by a 10 N force at 37° above the horizontal. Find its acceleration.</p>
      </>) : (<>
        <h2 className="rp-h">4.4 Impulse</h2>
        <p className="rp-p">When a large force acts for a very short time, we measure its effect by the impulse: the product of force and time.</p>
        <p className="rp-eq">J = F·Δt = Δp</p>
        <p className="rp-p">A cricketer pulls the hands back while catching a ball to increase Δt, which lowers the force on the hands.</p>
      </>)}
    </div>
  );
}
const pages = [12, 13].map((n) => <NotesPage key={n} n={n} />);
const TOC = [{ title: '4.1 Force and inertia', page: 1 }, { title: '4.2 Newton’s first law', page: 5 }, { title: '4.3 Newton’s second law', page: 9 }, { title: '4.4 Impulse', page: 13 }, { title: '4.5 Newton’s third law', page: 17 }, { title: 'Practice questions', page: 24 }];
function Demo() {
  const [page, setPage] = React.useState(12); const [bm, setBm] = React.useState([12, 3]); const [zoom, setZoom] = React.useState(1); const [dl, setDl] = React.useState(true);
  const toggle = (p) => setBm((b) => b.includes(p) ? b.filter((x) => x !== p) : [...b, p]);
  return (
    <div className="sp">
      <div className="sp-col"><p className="pv-cap">Reading — bookmark is on (fill), downloaded (fill)</p>
        <div className="sp-phone"><Reader title="Laws of Motion — Notes" pages={pages} page={page} firstPage={12} onPage={setPage} total={32} bookmarks={bm} onBookmark={toggle}
          onContents={() => {}} downloaded={dl} onDownload={() => setDl(!dl)} zoom={zoom} onZoom={setZoom} onBack={() => {}} /></div></div>
      <div className="sp-col"><p className="pv-cap">Tap the page — bars step away</p>
        <div className="sp-phone"><Reader title="Laws of Motion — Notes" pages={pages} firstPage={12} page={12} total={32} bookmarks={bm} onBookmark={toggle} chrome={false} onBack={() => {}} /></div></div>
      <div className="sp-col"><p className="pv-cap">Contents and bookmarks — in a sheet</p>
        <div className="sp-phone"><Reader title="Laws of Motion — Notes" pages={pages} firstPage={12} page={12} total={32} bookmarks={bm} onBookmark={toggle} onContents={() => {}} downloaded onDownload={() => {}} onBack={() => {}} />
          <BottomSheet inline title="Contents" onClose={() => {}}><Reader.Contents items={TOC} bookmarks={[3, 12]} page={12} onJump={() => {}} /></BottomSheet></div></div>
      <div className="sp-col"><p className="pv-cap">Not downloaded, no internet</p>
        <div className="sp-phone"><Reader title="Work, Energy and Power — Notes" state="offline" onBack={() => {}} /></div></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
