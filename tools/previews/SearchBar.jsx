const { SearchBar, SearchSuggestions, ChipRow, Chip, EmptyState, ListRow, Highlight, Button, SectionHeader } = window.Still;
const frame = { overflow: 'hidden', boxSizing: 'border-box', width: 360, padding: '0 var(--margin-screen) 8px', boxShadow: 'inset 0 0 0 1px var(--border-subtle)', borderRadius: 16 };
const ALL = ['kinematics', 'kinematics in one dimension', 'kinetic energy', 'kinetic theory of gases', 'kirchhoff laws'];
function Live() {
  const [q, setQ] = React.useState('');
  const [recent, setRecent] = React.useState(['rotational motion', 'organic chemistry mock test', 'thermodynamics notes']);
  return (
    <div style={frame}>
      <p className="pv-cap" style={{ marginTop: 12 }}>1 · Empty field shows recent — type “kin” to see suggestions</p>
      <SearchBar value={q} onChange={setQ} onBack={() => setQ('')} autoFocus={false} />
      <SearchSuggestions query={q} recent={recent} suggestions={ALL.filter((s) => s.includes(q.toLowerCase())).slice(0, 5)}
        onSelect={setQ} onFill={(t) => setQ(t + ' ')} onRemove={(t) => setRecent(recent.filter((r) => r !== t))} onClearRecent={() => setRecent([])} />
    </div>
  );
}
function Typing() {
  return (
    <div style={frame}>
      <p className="pv-cap" style={{ marginTop: 12 }}>2 · Suggestions — the typed text is lighter; ↖ fills the field</p>
      <SearchBar value="kin" onChange={() => {}} onBack={() => {}} autoFocus={false} />
      <SearchSuggestions query="kin" suggestions={ALL} onSelect={() => {}} onFill={() => {}} />
    </div>
  );
}
function Results() {
  const [f, setF] = React.useState({ all: true });
  const q = 'kinematics';
  return (
    <div style={frame}>
      <p className="pv-cap" style={{ marginTop: 12 }}>3 · Results — filters, then groups; matches are Medium</p>
      <SearchBar value={q} onChange={() => {}} onBack={() => {}} autoFocus={false} />
      <ChipRow label="Filter results">
        {['All', 'Lessons', 'Tests', 'Notes', 'Doubts'].map((c) => (
          <Chip key={c} selected={!!f[c.toLowerCase()]} onClick={() => setF({ [c.toLowerCase()]: true })}>{c}</Chip>
        ))}
      </ChipRow>
      <div style={{ marginTop: 16 }}>
        <p className="caption" style={{ margin: '0 0 4px', color: 'var(--ink-secondary)' }}>Lessons · 6</p>
        <ListRow leadingIcon="play-circle" title={<Highlight text="Kinematics in one dimension" query={q} />} meta="Physics · 18 min" onClick={() => {}} />
        <ListRow leadingIcon="play-circle" title={<Highlight text="Graphs in kinematics" query={q} />} meta="Physics · 22 min" onClick={() => {}} />
        <p className="caption" style={{ margin: '16px 0 4px', color: 'var(--ink-secondary)' }}>Tests · 2</p>
        <ListRow leadingIcon="exam" title={<Highlight text="Chapter test: Kinematics" query={q} />} meta="20 questions · 30 min" onClick={() => {}} />
      </div>
    </div>
  );
}
function Empty() {
  return (
    <div style={frame}>
      <p className="pv-cap" style={{ marginTop: 12 }}>4 · No results — say why and offer a next step</p>
      <SearchBar value="kinemattics" onChange={() => {}} onBack={() => {}} autoFocus={false} />
      <ChipRow label="Filter results"><Chip>All</Chip><Chip selected>Tests</Chip><Chip>Notes</Chip></ChipRow>
      <EmptyState title="No tests match “kinemattics”" body="Check the spelling, or search everything instead of just tests."
        action={<Button size="md" variant="secondary">Search everything</Button>} />
    </div>
  );
}
function Demo() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 360px)', gap: 32, alignItems: 'start' }}>
      <Live /><Typing /><Results /><Empty />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
