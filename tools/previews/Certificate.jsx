const { Certificate } = window.Still;
const CERT = { institute: 'Apex Academy', name: 'Meera Krishnan', course: 'NEET 2027 · Physics — Mechanics', detail: '48 lessons · 12 tests · average score 81%', date: '11 December 2026', signer: 'Dr. R. Subramanian', signerRole: 'Academic Director, Apex Academy', id: 'APX-2026-104857', verifyUrl: 'apexacademy.in/verify' };
function Demo() {
  return (
    <div className="sp" style={{ display: 'grid', gap: 24 }}>
      <div><p className="pv-cap">The document — A4 landscape, the institute’s pattern and colour down the left edge</p><Certificate {...CERT} /></div>
      <div><p className="pv-cap">Another institute — only the accent and pattern change</p>
        <div><Certificate {...CERT} accent="#0b7a55" institute="Vidya Coaching Centre" pattern="campus" signerRole="Founder, Vidya Coaching Centre" verifyUrl="vidya.in/verify" /></div></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
