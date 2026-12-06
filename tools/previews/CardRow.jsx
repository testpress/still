const cover = (a, b, shape) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/>${shape || ''}</svg>`);
const C1 = cover('#4f74b3', '#243a63', '<circle cx="118" cy="30" r="18" fill="#fff" opacity=".18"/><path d="M20 70 L60 40 L90 62 L120 48 L140 70Z" fill="#fff" opacity=".14"/>');
const C2 = cover('#5f8c7f', '#294a42', '<rect x="96" y="18" width="40" height="54" rx="4" fill="#fff" opacity=".16"/>');
const C3 = cover('#a07548', '#4d3220', '<circle cx="40" cy="45" r="22" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const C4 = cover('#7d6aa8', '#352a57', '<path d="M100 66 q20 -44 40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".25"/>');
const { CardRow, CourseCard, SectionHeader } = window.Still;
function Demo() {
  return (
    <div style={{ overflow: 'hidden', boxSizing: 'border-box', width: 360, padding: '0 var(--margin-screen)', margin: '0 calc(-1 * var(--margin-screen))' }}>
      <SectionHeader title="My courses" action="See all" />
      <CardRow label="My courses">
        <CourseCard image={C1} title="JEE Main 2027 — Physics complete course" meta="Dr. Anitha Rao · 48 lessons" progress={45} onClick={() => {}} />
        <CourseCard image={C3} title="Organic chemistry crash course" meta="Karthik S · 22 lessons" progress={0} onClick={() => {}} />
        <CourseCard image={C4} title="Maths: calculus foundations" meta="Meera N · 30 lessons" progress={100} onClick={() => {}} />
      </CardRow>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
