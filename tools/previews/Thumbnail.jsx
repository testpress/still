const cover = (a, b, shape) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/>${shape || ''}</svg>`);
const C1 = cover('#4f74b3', '#243a63', '<circle cx="118" cy="30" r="18" fill="#fff" opacity=".18"/><path d="M20 70 L60 40 L90 62 L120 48 L140 70Z" fill="#fff" opacity=".14"/>');
const C2 = cover('#5f8c7f', '#294a42', '<rect x="96" y="18" width="40" height="54" rx="4" fill="#fff" opacity=".16"/>');
const C3 = cover('#a07548', '#4d3220', '<circle cx="40" cy="45" r="22" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const C4 = cover('#7d6aa8', '#352a57', '<path d="M100 66 q20 -44 40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const { Thumbnail } = window.Still;
function Demo() {
  return (
    <div className="pv-row" style={{ gap: 24, alignItems: 'flex-end' }}>
      <div><p className="pv-cap">Duration</p><Thumbnail src={C3} duration="22:10" /></div>
      <div><p className="pv-cap">Part watched</p><Thumbnail src={C2} duration="18:42" progress={40} /></div>
      <div><p className="pv-cap">Watched</p><Thumbnail src={C1} duration="14:05" progress={100} /></div>
      <div><p className="pv-cap">No image: default cover</p><Thumbnail duration="25:30" /></div>
      <div><p className="pv-cap">Wider — 160</p><Thumbnail src={C4} duration="1:02:40" progress={70} width={160} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
