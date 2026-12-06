const { SegmentedControl, Icon } = window.Still;
const Code = ({ children }) => <pre className="gs-code"><code>{children}</code></pre>;
const SNIP = {
  web: {
    install: `<!-- tokens + components (React 18) -->
<link rel="stylesheet" href="still/tokens.css">
<link rel="stylesheet" href="still/components/bundle.css">
<script src="still/components/bundle.js"></script>

const { Button, ListRow } = window.Still;`,
    brand: `// at start-up, per institute
Still.theme.apply('#1d6b5f');              // sets the accent set on :root
document.documentElement.dataset.theme = 'dark';  // or 'light'`,
    use: `<Button>Start learning</Button>
<ListRow leadingIcon="book-open" title="My courses" detail="3" chevron onClick={open} />
/* never raw values */
.my-card { padding: var(--space-5); border-radius: var(--radius-lg); background: var(--surface-secondary); }`,
  },
  flutter: {
    install: `// copy exports/flutter/still_tokens.dart into lib/theme/
// pubspec.yaml
fonts:
  - family: Satoshi   # TTF from fontshare.com (the woff2 files are for web)
    fonts:
      - asset: fonts/Satoshi-Regular.ttf
      - asset: fonts/Satoshi-Medium.ttf
        weight: 500`,
    brand: `final brand = await api.get('/institute/brand.json');  // made with derive.mjs
final light = StillColors.light.withBrand(brand['light']);
final dark  = StillColors.dark.withBrand(brand['dark']);

ThemeData(extensions: [light]);  // and darkTheme: [dark]`,
    use: `final c = Theme.of(context).extension<StillColors>()!;
Container(
  padding: const EdgeInsets.all(StillSpace.space5),
  decoration: BoxDecoration(color: c.surfaceSecondary,
    borderRadius: BorderRadius.circular(StillRadius.radiusLg)),
  child: Text('Continue learning', style: StillType.titleL.copyWith(color: c.ink)),
);`,
  },
  android: {
    install: `// copy exports/compose/StillTokens.kt into :core:design
// fonts: res/font/satoshi_regular.ttf, satoshi_medium.ttf`,
    brand: `val brand = api.brand()   // brand.json from derive.mjs
val colors = if (isSystemInDarkTheme()) StillColors.Dark.withBrand(brand.dark)
             else StillColors.Light.withBrand(brand.light)
CompositionLocalProvider(LocalStillColors provides colors) { App() }`,
    use: `val c = LocalStillColors.current
Box(Modifier
  .background(c.surfaceSecondary, RoundedCornerShape(StillRadius.radiusLg))
  .padding(StillSpace.space5)) {
  Text("Continue learning", style = StillType.titleL, color = c.ink)
}`,
  },
  ios: {
    install: `// add exports/swiftui/StillTokens.swift to the app target
// Info.plist → Fonts provided by application: Satoshi-Regular.otf, Satoshi-Medium.otf`,
    brand: `let brand = try await api.brand()            // brand.json from derive.mjs
let colors = scheme == .dark ? StillColors.dark.withBrand(brand.dark)
                             : StillColors.light.withBrand(brand.light)
ContentView().environment(\\.stillColors, colors)`,
    use: `Text("Continue learning")
  .font(StillType.titleL.font)
  .foregroundStyle(colors.ink)
  .padding(StillSpace.space5)
  .background(colors.surfaceSecondary, in: RoundedRectangle(cornerRadius: StillRadius.radiusLg))`,
  },
};
function Step({ n, title, children }) {
  return (
    <section className="gs-step">
      <span className="gs-n label">{n}</span>
      <div className="gs-body"><h2 className="title-m">{title}</h2>{children}</div>
    </section>
  );
}
function Demo() {
  const [p, setP] = React.useState('flutter');
  const s = SNIP[p];
  return (
    <div className="gs">
      <header>
        <p className="label" style={{ color: 'var(--accent-ink)', margin: 0 }}>For developers</p>
        <h1 className="headline" style={{ margin: '8px 0 12px' }}>Build an institute's app with still.</h1>
        <p className="body-l ink2" style={{ margin: 0, maxWidth: 620 }}>Tokens are the source of truth. On the web, use the components as they are. In native apps, use the token files and rebuild each component from its preview and guideline — same names, same states, same rules.</p>
      </header>

      <div className="gs-map">
        {[['palette', 'tokens.json', 'Colour, type, space, radius, motion — light and dark'], ['squares-four', 'components/', '86 components, each with a live preview and a guideline'], ['exam', 'Templates', '15 screen templates — the reference for every screen'], ['book-open', 'README.md', 'The brand book — the why behind every rule']].map(([i, t, d]) => (
          <div key={t} className="gs-tile"><Icon name={i === 'palette' ? 'gear-six' : i} size={22} /><p className="label-l" style={{ margin: '12px 0 4px' }}>{t}</p><p className="body ink2" style={{ margin: 0 }}>{d}</p></div>
        ))}
      </div>

      <div className="gs-platform">
        <p className="label ink2" style={{ margin: '0 0 8px' }}>Your platform</p>
        <SegmentedControl label="Platform" value={p} onChange={setP} options={[{ value: 'flutter', label: 'Flutter' }, { value: 'android', label: 'Android' }, { value: 'ios', label: 'iOS' }, { value: 'web', label: 'Web' }]} />
      </div>

      <Step n="1" title="Add the tokens and fonts">
        <p className="body-l ink2">{p === 'web' ? 'Tokens and components ship as plain CSS and one script.' : <>Generated files live in <code>exports/</code>. Regenerate them whenever <code>tokens.json</code> changes — never edit by hand.</>}</p>
        <Code>{s.install}</Code>
        <p className="body ink2">Satoshi (Fontshare, free for commercial use — keep its licence with the app). Indian scripts fall back to Noto Sans; don't substitute another Latin font.</p>
      </Step>

      <Step n="2" title="Theme it for the institute">
        <p className="body-l ink2">Each institute gives one brand colour. Run it through the derive script once — on your server or in CI — and ship the JSON. It returns the full accent set for light and dark, the highlight colour, and a contrast report.</p>
        <Code>{`node exports/brand/derive.mjs "#1d6b5f" > brand.json
# exit code 2 = a contrast check failed; the report says which pair`}</Code>
        <Code>{s.brand}</Code>
        <p className="body ink2">Only accent tokens change per institute. Surfaces, ink, status colours and spacing never do — that's what keeps every app calm.</p>
      </Step>

      <Step n="3" title="Build screens from tokens">
        <Code>{s.use}</Code>
        <ul className="gs-rules body-l">
          <li><b>No raw values.</b> Every colour, size, radius and duration is a token. A hex code in a screen is a bug.</li>
          <li><b>Same names.</b> A native <code>ListRow</code> has the same props and states as the web one. Read the component's guideline before building it.</li>
          <li><b>One tactile primary per screen.</b></li>
          <li><b>Start from a template.</b> Home, Courses, Learning, Assessment, Review, AI, Sign in, Checkout, Live, Doubts, Downloads, States, Notifications, You.</li>
        </ul>
      </Step>

      <Step n="4" title="Icons">
        <p className="body-l ink2">Phosphor, Regular weight, from the curated set only (<code>assets/Icons</code>). Fill only means "on" (and play/pause). Flutter: <code>phosphor_flutter</code>. Android/iOS: import the SVGs as vector assets. One meaning per icon — see Iconography in the brand book.</p>
      </Step>

      <Step n="5" title="Before a screen ships">
        <ul className="gs-check body-l">
          {['Light and dark both checked', 'Text at 200% still fits (wraps, never truncates key info)', 'Works offline or says it needs the internet', 'Every icon-only button has a label', 'Loading, empty and error states exist', 'Touch targets 48dp (44pt on iOS)', 'Reduced motion respected', 'Hindi or Tamil sample text doesn\'t clip'].map((x) => <li key={x}>{x}</li>)}
        </ul>
      </Step>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
