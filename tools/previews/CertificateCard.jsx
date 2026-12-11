const { CertificateCard } = window.Still;
const CERT = { institute: 'Apex Academy', name: 'Meera Krishnan', course: 'NEET 2027 · Physics — Mechanics', detail: 'Average score 81%', date: '11 Dec 2026', signer: 'Dr. R. Subramanian', signerRole: 'Academic Director', id: 'APX-2026-104857', verifyUrl: 'apexacademy.in/verify' };
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 340 }}><p className="pv-cap">Earned — preview, Download PDF, Share</p>
        <CertificateCard cert={CERT} onOpen={() => {}} onDownload={() => {}} onShare={() => {}} /></div>
      <div className="sp-col" style={{ width: 340 }}><p className="pv-cap">Not yet — what’s left, no preview</p>
        <CertificateCard cert={{ course: 'NEET 2027 · Chemistry — Organic' }} progress={64} left="Finish 9 lessons and the final test" /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
