const { Checkbox } = window.Still;
function Demo() {
  const items = [['ch1', 'Units and measurement', '42 MB'], ['ch2', 'Motion in a straight line', '118 MB'], ['ch3', 'Laws of motion', '96 MB']];
  const [sel, setSel] = React.useState({ ch1: true, ch2: false, ch3: true });
  const n = Object.values(sel).filter(Boolean).length;
  const all = n === items.length, some = n > 0 && !all;
  const setAll = (v) => setSel(Object.fromEntries(items.map(([k]) => [k, v])));
  return (
    <div className="pv-cols">
      <div>
        <p className="pv-cap">Select all — partly selected</p>
        <Checkbox label="All chapters" description={n + ' of ' + items.length + ' selected'} checked={all} indeterminate={some} onChange={() => setAll(!all)} />
        <div style={{ paddingLeft: 34 }}>
          {items.map(([k, l, d]) => <Checkbox key={k} label={l} description={d} checked={sel[k]} onChange={(v) => setSel({ ...sel, [k]: v })} />)}
        </div>
      </div>
      <div>
        <p className="pv-cap">States</p>
        <Checkbox label="Unchecked" />
        <Checkbox label="Checked" checked />
        <Checkbox label="Partly selected" indeterminate />
        <Checkbox label="Disabled" disabled />
        <Checkbox label="Disabled, checked" checked disabled />
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
          <Checkbox aria-label="Select row" checked />
          <span className="body-s" style={{ color: 'var(--ink-tertiary)' }}>No label — still a 48px tap area</span>
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
