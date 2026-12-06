const { SearchSuggestions, SearchField } = window.Still;
const frame = { overflow: 'hidden', boxSizing: 'border-box', width: 360, padding: '12px var(--margin-screen) 8px', boxShadow: 'inset 0 0 0 1px var(--border-subtle)', borderRadius: 16 };
const ALL = ['kinematics', 'kinematics in one dimension', 'kinetic energy', 'kinetic theory of gases', 'kirchhoff laws'];
function Demo() {
  const [recent, setRecent] = React.useState(['rotational motion', 'organic chemistry mock test', 'thermodynamics notes']);
  const [q, setQ] = React.useState('kin');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 360px)', gap: 32, alignItems: 'start' }}>
      <div style={frame}><p className="pv-cap">Empty field — recent; × removes one</p>
        <SearchSuggestions query="" recent={recent} onSelect={() => {}} onRemove={(t) => setRecent(recent.filter((r) => r !== t))} onClearRecent={() => setRecent([])} />
        {recent.length === 0 ? <p className="body-s" style={{ color: 'var(--ink-tertiary)' }}>Cleared — nothing shows.</p> : null}
      </div>
      <div style={frame}><p className="pv-cap">Typing — edit the text; ↖ fills the field</p>
        <SearchField value={q} onChange={setQ} />
        <SearchSuggestions query={q} suggestions={ALL.filter((s) => s.includes(q.trim().toLowerCase())).slice(0, 5)} onSelect={setQ} onFill={(t) => setQ(t + ' ')} />
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
