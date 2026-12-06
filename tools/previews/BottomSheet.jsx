const { BottomSheet, ListRow, Button, RadioGroup, ChipRow, Chip } = window.Still;
function Filters({ inline, open, onClose }) {
  const [sort, setSort] = React.useState('new');
  const [subj, setSubj] = React.useState({ Physics: true });
  return (
    <BottomSheet inline={inline} open={open} onClose={onClose} title="Filter tests" expandable
      footer={[<Button key="r" variant="secondary" onClick={() => { setSort('new'); setSubj({}); }}>Reset</Button>, <Button key="a" onClick={onClose}>Show 24 tests</Button>]}>
      <p className="caption" style={{ margin: '0 0 8px', color: 'var(--ink-secondary)' }}>Subject</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 20 }}>
        {['Physics', 'Chemistry', 'Maths', 'Biology'].map((s) => <Chip key={s} selected={!!subj[s]} onClick={() => setSubj({ ...subj, [s]: !subj[s] })}>{s}</Chip>)}
      </div>
      <div style={{ display: 'grid', gap: 24 }}>
      <RadioGroup label="Sort by" value={sort} onChange={setSort} options={[
        { value: 'new', label: 'Newest first' }, { value: 'due', label: 'Due soonest' }, { value: 'score', label: 'Lowest score first' }, { value: 'az', label: 'Name, A to Z' }]} />
      <RadioGroup label="Status" value="all" options={[{ value: 'all', label: 'All' }, { value: 'pending', label: 'Not attempted' }, { value: 'done', label: 'Attempted' }]} />
      </div>
    </BottomSheet>
  );
}
function Demo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 360px)', gap: 32, padding: 20 }}>
      <div><p className="pv-cap">Actions — rows close the sheet</p>
        <div className="stage">
          <BottomSheet inline title="Download lesson" onClose={() => {}}>
            <ListRow leadingIcon="video-camera" title="Video · 720p" subtitle="312 MB" onClick={() => {}} />
            <ListRow leadingIcon="video-camera" title="Video · 480p" subtitle="148 MB" onClick={() => {}} />
            <ListRow leadingIcon="file-text" title="Notes PDF" subtitle="2.4 MB" onClick={() => {}} />
          </BottomSheet>
        </div>
      </div>
      <div><p className="pv-cap">Form — footer stays pinned while the body scrolls</p>
        <div className="stage"><Filters inline open /></div>
        <div style={{ marginTop: 16 }}><Button variant="tonal" icon="funnel-simple" onClick={() => setOpen(true)}>Try it — drag the handle</Button></div>
      </div>
      <Filters open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
