const { CourseCard, ContinueCard, CardRow, SectionHeader, StatusPill } = window.Still;
const cover = (a, b, shape) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/>${shape}</svg>`);
const C1 = cover('#4f74b3', '#243a63', '<circle cx="118" cy="30" r="18" fill="#fff" opacity=".18"/><path d="M20 70 L60 40 L90 62 L120 48 L140 70Z" fill="#fff" opacity=".14"/>');
const C2 = cover('#5f8c7f', '#294a42', '<rect x="96" y="18" width="40" height="54" rx="4" fill="#fff" opacity=".16"/><rect x="104" y="28" width="24" height="3" fill="#fff" opacity=".4"/>');
const C3 = cover('#a07548', '#4d3220', '<circle cx="40" cy="45" r="22" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/><circle cx="40" cy="45" r="6" fill="#fff" opacity=".3"/>');
const C4 = cover('#7d6aa8', '#352a57', '<path d="M100 66 q20 -44 40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
function Demo() {
  return (
    <div className="pv-cols" style={{ alignItems: 'start' }}>
      <div className="pv-phone" style={{ overflow: 'hidden', margin: '0 calc(-1 * var(--margin-screen))', padding: '0 var(--margin-screen)', width: 'auto', maxWidth: 400 }}>
        <p className="pv-cap">Home — continue card, then a row of enrolled courses</p>
        <ContinueCard image={C2} title="Motion in a straight line" meta="Physics · Lesson 6 of 12 · 11 min left" progress={40} onClick={() => {}} />
        <div style={{ height: 32 }} />
        <SectionHeader title="My courses" action="See all" />
        <CardRow label="My courses">
          <CourseCard image={C1} title="JEE Main 2027 — Physics complete course" meta="Dr. Anitha Rao · 48 lessons" progress={45} onClick={() => {}} />
          <CourseCard image={C3} title="Organic chemistry crash course" meta="Karthik S · 22 lessons" progress={0} onClick={() => {}} />
          <CourseCard image={C4} title="Maths: calculus foundations" meta="Meera N · 30 lessons" progress={100} onClick={() => {}} />
        </CardRow>
      </div>
      <div>
        <p className="pv-cap">Store — two-column grid with price</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px 16px' }}>
          <CourseCard image={C1} badge={<StatusPill tone="accent">New</StatusPill>} title="NEET 2027 Biology" meta="Dr. Priya Menon" price="₹4,999" wasPrice="₹7,999" onClick={() => {}} />
          <CourseCard image={C3} title="Chemistry problem practice — 1,200 questions" meta="Karthik S" price="₹1,499" onClick={() => {}} />
          <CourseCard image={C4} badge={<StatusPill tone="danger" icon="video-camera">Live</StatusPill>} title="Weekend doubt clearing" meta="Every Saturday" price="Free" onClick={() => {}} />
          <CourseCard title="Image didn't load" meta="Fallback icon on the grey block" price="₹999" onClick={() => {}} />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
