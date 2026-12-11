const { Moments, PatternSurface, SegmentedControl, Avatar, ListRow, theme } = window.Still;
const BRANDS = [['blue', 'Default blue', '#1f5fd1'], ['green', 'Green', '#0b7a55'], ['orange', 'Orange', '#d9480f'], ['purple', 'Purple', '#6a3fb5']];
function brandVars(hex) {
  const mode = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const t = theme.derive(hex)[mode]; const o = {};
  Object.entries(t).forEach(([k, v]) => { o['--' + k] = v; });
  return o;
}
const fmt = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
const REGION = { TN: 'Tamil Nadu', KL: 'Kerala', PY: 'Puducherry', KA: 'Karnataka', AP: 'Andhra', TS: 'Telangana' };
function Tile({ m }) {
  const d = Moments.daysIn(m, 2027);
  const when = d ? (d[0].getTime() === d[1].getTime() ? fmt(d[0]) : `${fmt(d[0])} – ${fmt(d[1])}`) : '';
  const verify = m.verify && m.verify.includes(2027);
  return (
    <div className="pm-tile">
      <Moments moment={m.id} className="pm-swatch" />
      <span className="label">{m.name}</span>
      <span className="body-s ink2">{when} 2027{verify ? ' · date may shift' : ''}{m.regions ? ` · ${m.regions.map((r) => REGION[r] || r).slice(0, 2).join(', ')}${m.regions.length > 2 ? '…' : ''}` : ''}</span>
    </div>
  );
}
const DATES = [['2026-12-24', '24 Dec'], ['2027-01-14', '14 Jan'], ['2027-09-11', '11 Sep'], ['2027-10-08', '8 Oct'], ['2027-10-28', '28 Oct'], ['2027-06-10', '10 Jun']];
const REGIONS = [['all', 'All India'], ['TN', 'Tamil Nadu'], ['KL', 'Kerala']];
const day = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
function Drawer({ date, regions }) {
  return (
    <div className="pp-drawer">
      <Moments date={date} regions={regions} fallback="study" tone="soft" fade="bottom" className="pp-drawer__head">
        {(m) => (<>
          <Avatar name="Meera Krishnan" size={56} />
          <div style={{ display: 'grid', gap: 2 }}>
            <Moments.Greeting moment={m} />
            <span className="title-m">Meera Krishnan</span>
            <span className="body ink2">+91 98765 43210</span>
            <span className="body-s ink2">Apex Academy · NEET 2027</span>
          </div>
        </>)}
      </Moments>
      <div style={{ padding: '8px 20px' }}>
        <ListRow leadingIcon="book-open" title="My courses" onClick={() => {}} />
        <ListRow leadingIcon="download-simple" title="Downloads" onClick={() => {}} />
        <ListRow leadingIcon="gear-six" title="Settings" onClick={() => {}} />
      </div>
    </div>
  );
}
function Band({ date, regions }) {
  return (
    <div className="pp-phone" style={{ height: 'auto', paddingBottom: 20 }}>
      <div style={{ padding: '20px 20px 16px' }}><span className="headline">Home</span></div>
      <Moments date={date} regions={regions} tone="soft" fade="left" className="pm-band">
        {(m) => (<>
          <span className="title-l">{m ? m.greeting : 'Good evening, Meera'}</span>
          <span className="body ink2">{m ? 'Your 3 lessons for today are ready.' : 'No festival today — the band stays plain.'}</span>
        </>)}
      </Moments>
    </div>
  );
}
function Demo() {
  const [b, setB] = React.useState('blue');
  const [dt, setDt] = React.useState('2027-10-28');
  const [rg, setRg] = React.useState('all');
  const hex = BRANDS.find((x) => x[0] === b)[2];
  const regions = rg === 'all' ? undefined : [rg];
  const date = day(dt);
  const on = Moments.active(date, { regions });
  return (
    <div className="pp" style={brandVars(hex)}>
      <div className="pp-bar">
        <p className="pv-cap" style={{ margin: 0 }}>20 moments · institute colour only · they switch on by date</p>
        <SegmentedControl label="Brand" value={b} onChange={setB} options={BRANDS.map(([v, l]) => ({ value: v, label: l }))} />
      </div>
      <section>
        <p className="pv-cap">The calendar — in year order (2027 dates shown)</p>
        <div className="pm-grid">{Moments.list().sort((a, b) => Moments.daysIn(a, 2027)[0] - Moments.daysIn(b, 2027)[0]).map((m) => <Tile key={m.id} m={m} />)}</div>
      </section>
      <section>
        <div className="pm-try">
          <p className="pv-cap" style={{ margin: 0 }}>Try it — pick a day and the institute's state</p>
          <SegmentedControl label="Date" value={dt} onChange={setDt} options={DATES.map(([v, l]) => ({ value: v, label: l }))} />
          <SegmentedControl label="Region" value={rg} onChange={setRg} options={REGIONS.map(([v, l]) => ({ value: v, label: l }))} />
          <p className="body ink2" style={{ margin: 0 }}>{on ? `On: ${on.name}${on.isDay ? ' (the day itself)' : ` (from ${on.lead} day${on.lead > 1 ? 's' : ''} before)`}` : 'Nothing on — the drawer uses the institute’s own pattern (study); the band stays plain.'}</p>
        </div>
        <div className="pp-row" style={{ alignItems: 'flex-start', marginTop: 20 }}>
          <div><p className="pv-cap">Drawer header — falls back to the institute’s pattern</p><Drawer date={date} regions={regions} /></div>
          <div><p className="pv-cap">Home greeting band — no fallback</p><Band date={date} regions={regions} /></div>
        </div>
      </section>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
