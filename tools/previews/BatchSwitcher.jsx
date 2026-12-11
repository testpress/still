const { BatchSwitcher, ListRow, SectionHeader } = window.Still;
const BATCHES = [
  { id: 'n27', name: 'NEET 2027 · Target batch', detail: 'Apex Academy · till May 2027' },
  { id: 'cr', name: 'NEET crash course', detail: 'Apex Academy · starts 5 Jan' },
  { id: 'n26', name: 'NEET 2026 · Repeaters', detail: 'Ended 30 Apr 2026', ended: true },
];
function Home({ open }) {
  const [v, setV] = React.useState('n27');
  return (
    <div className="sp-phone">
      <div className="sp-pad" style={{ display: 'grid', gap: 4 }}>
        <span className="body-s ink2">Good evening, Meera</span>
        <BatchSwitcher batches={BATCHES} value={v} onChange={setV} defaultOpen={open} inline />
      </div>
      <div style={{ padding: '0 var(--margin-screen)' }}>
        <SectionHeader title="Continue" />
        <ListRow leadingIcon="play-circle" title="Rotational motion — part 3" subtitle="18 min left" onClick={() => {}} />
        <ListRow leadingIcon="file-text" title="Laws of Motion — Notes" subtitle="Page 12 of 32" onClick={() => {}} />
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="sp">
      <div className="sp-col"><p className="pv-cap">Home — the batch is the heading; tap to switch</p><Home /></div>
      <div className="sp-col"><p className="pv-cap">Switching — ended batches stay for revision</p><Home open /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
