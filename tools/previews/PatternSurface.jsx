const { PatternSurface, SegmentedControl, Avatar, ListRow, Icon, theme } = window.Still;
const BRANDS = [['blue', 'Default blue', '#1f5fd1'], ['green', 'Green', '#0b7a55'], ['orange', 'Orange', '#d9480f'], ['purple', 'Purple', '#6a3fb5']];
function brandVars(hex) {
  const mode = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const t = theme.derive(hex)[mode]; const o = {};
  Object.entries(t).forEach(([k, v]) => { o['--' + k] = v; });
  return o;
}
function Tile({ name }) {
  return (
    <div className="pp-tile">
      <PatternSurface pattern={name} tone="soft" className="pp-swatch" />
      <span className="label">{name}</span>
    </div>
  );
}
function IdeaTile({ name }) {
  const p = PatternSurface.info(name);
  return (
    <div className="pp-tile">
      <PatternSurface pattern={name} tone="soft" className="pp-swatch" />
      <span className="label">{p.label}</span>
      <span className="body-s ink2">{p.meaning}</span>
    </div>
  );
}
function Drawer() {
  return (
    <div className="pp-drawer">
      <PatternSurface pattern="study" tone="soft" fade="bottom" className="pp-drawer__head">
        <Avatar name="Meera Krishnan" size={56} />
        <div style={{ display: 'grid', gap: 2 }}>
          <span className="title-m">Meera Krishnan</span>
          <span className="body ink2">+91 98765 43210</span>
          <span className="body-s ink2">Apex Academy · NEET 2027</span>
        </div>
      </PatternSurface>
      <div style={{ padding: '8px 20px' }}>
        <ListRow leadingIcon="book-open" title="My courses" onClick={() => {}} />
        <ListRow leadingIcon="download-simple" title="Downloads" onClick={() => {}} />
        <ListRow leadingIcon="receipt" title="Purchases" onClick={() => {}} />
        <ListRow leadingIcon="gear-six" title="Settings" onClick={() => {}} />
      </div>
    </div>
  );
}
function Home() {
  return (
    <div className="pp-phone">
      <div style={{ padding: '20px 20px 16px' }}><span className="headline">Home</span></div>
      <PatternSurface pattern="graph" tone="soft" fade="left" className="pp-band">
        <span className="title-l">Know your syllabus</span>
        <span className="body ink2">Every chapter, mapped to NEET 2027.</span>
      </PatternSurface>
      <div style={{ padding: '24px 20px 0', display: 'grid', gap: 12 }}>
        <span className="title-l">Test series</span>
        <PatternSurface pattern="exam" tone="bold" fade="left" scale={0.7} className="pp-promo">
          <div style={{ display: 'grid', gap: 2, flex: 1 }}>
            <span className="label-s" style={{ opacity: 0.85 }}>NEET MAJOR TEST SERIES</span>
            <span className="title-s">Full-syllabus tests, every Sunday</span>
          </div>
          <span className="pp-arrow"><Icon name="arrow-right" size={20} /></span>
        </PatternSurface>
      </div>
    </div>
  );
}
function Demo() {
  const [b, setB] = React.useState('blue');
  const hex = BRANDS.find((x) => x[0] === b)[2];
  return (
    <div className="pp" style={brandVars(hex)}>
      <div className="pp-bar">
        <p className="pv-cap" style={{ margin: 0 }}>Institute colour — every pattern follows it</p>
        <SegmentedControl label="Brand" value={b} onChange={setB} options={BRANDS.map(([v, l]) => ({ value: v, label: l }))} />
      </div>
      <section>
        <p className="pv-cap">Scenes — scattered study objects · tone soft</p>
        <div className="pp-scenes">{PatternSurface.scenes.map((n) => <Tile key={n} name={n} />)}</div>
      </section>
      <section>
        <p className="pv-cap">Ideas — patterns that carry a meaning · tone soft</p>
        <div className="pp-ideas">{PatternSurface.ideas.map((n) => <IdeaTile key={n} name={n} />)}</div>
      </section>
      <section>
        <p className="pv-cap">Geometric · tone soft</p>
        <div className="pp-grid">{PatternSurface.geometric.map((n) => <Tile key={n} name={n} />)}</div>
      </section>
      <section className="pp-row">
        <div><p className="pv-cap">Tones — soft · plain · bold</p>
          <div style={{ display: 'flex', gap: 12 }}>
            {['soft', 'plain', 'bold'].map((t) => <PatternSurface key={t} pattern="science" tone={t} className="pp-tone"><span className="label">{t}</span></PatternSurface>)}
          </div></div>
        <div><p className="pv-cap">Fades — the text side stays free of pattern</p>
          <div style={{ display: 'flex', gap: 12 }}>
            {['left', 'right', 'bottom', 'center'].map((f) => <PatternSurface key={f} pattern="dots" tone="soft" fade={f} className="pp-tone"><span className="label">{f}</span></PatternSurface>)}
          </div></div>
      </section>
      <section className="pp-row" style={{ alignItems: 'flex-start' }}>
        <div><p className="pv-cap">In use — drawer header</p><Drawer /></div>
        <div><p className="pv-cap">In use — section band and promo strip</p><Home /></div>
      </section>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
