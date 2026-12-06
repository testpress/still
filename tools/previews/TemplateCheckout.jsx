const { TopBar, ActionBar, Button, PriceTag, PlanOption, CouponField, OrderSummary, ResultPanel, ListRow, Thumbnail } = window.Still;
const cover = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><defs><linearGradient id="g" x2="1" y2="1"><stop offset="0" stop-color="#4f74b3"/><stop offset="1" stop-color="#243a63"/></linearGradient></defs><rect width="160" height="90" fill="url(#g)"/><circle cx="118" cy="30" r="18" fill="#fff" opacity=".18"/></svg>');
const PLANS = [['12', '12 months', 'Till the 2027 exam', 4999, 7999, null], ['24', '24 months', 'Covers two attempts', 6999, 11999, 'Best value'], ['6', '6 months', 'Crash course only', 2999, null, null]];
function Course() {
  return <ListRow thumbnail={{ src: cover, width: 96 }} title="JEE Main 2027 — Complete Physics" subtitle="Dr. Anitha Rao · 142 lessons" />;
}
function Plans() {
  const [p, setP] = React.useState('12');
  const sel = PLANS.find((x) => x[0] === p);
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Choose a plan" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <Course />
          <div style={{ height: 24 }} />
          <div role="radiogroup" aria-label="Plan" style={{ display: 'grid', gap: 12 }}>
            {PLANS.map(([k, t, d, pr, was, b]) => <PlanOption key={k} name="plan" value={k} title={t} detail={d} price={pr} was={was} badge={b} selected={p === k} onSelect={setP} />)}
          </div>
          <div style={{ height: 24 }} />
          <p className="title-s" style={{ margin: '0 0 8px' }}>Included</p>
          <ul className="body ink2 tpl-ticks"><li>142 video lessons and notes</li><li>40 chapter tests, 10 full mocks</li><li>Doubts answered within a day</li><li>Download to watch offline</li></ul>
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><PriceTag size="sm" price={sel[3]} was={sel[4]} /><Button>Continue</Button></ActionBar>
    </div>
  );
}
function Checkout({ invalid }) {
  const [code, setCode] = React.useState(invalid ? 'APEX50' : 'NEWYEAR');
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll">
        <TopBar title="Checkout" onBack={() => {}} />
        <div className="tpl-pad" style={{ paddingTop: 8 }}>
          <Course />
          <p className="body-s ink2" style={{ margin: '4px 0 0' }}>12 months · till 31 May 2027</p>
          <div style={{ height: 28 }} />
          {invalid ? <CouponField code={code} onCode={setCode} state="invalid" /> : <CouponField code={code} state="applied" saving={500} />}
          <div style={{ height: 28 }} />
          <OrderSummary lines={[{ label: 'Course price', amount: 7999 }, { label: 'Discount', amount: 3000, tone: 'saving' }].concat(invalid ? [] : [{ label: 'Coupon NEWYEAR', amount: 500, tone: 'saving' }])}
            total={invalid ? 4999 : 4499} note="Includes 18% GST. You'll pay by UPI, card or net banking on the next screen." />
          <div style={{ height: 24 }} />
        </div>
      </div>
      <ActionBar><Button fullWidth>Pay ₹{invalid ? '4,999' : '4,499'}</Button></ActionBar>
    </div>
  );
}
function Result({ tone }) {
  return (
    <div className="tpl-phone">
      <div className="tpl-scroll"><div className="tpl-pad" style={{ paddingTop: 48 }}>
        {tone === 'success' ? (
          <ResultPanel tone="success" title="You're in" primary="Start learning" secondary="View receipt"
            details={[['Course', 'Complete Physics'], ['Valid till', '31 May 2027'], ['Paid', '₹4,499 · UPI']]}>
            <p>JEE Main 2027 — Complete Physics is now in My courses.</p>
          </ResultPanel>
        ) : (
          <ResultPanel tone="pending" title="Confirming your payment" primary="Go to home" secondary="Contact support"
            details={[['Amount', '₹4,499'], ['Reference', 'pay_Nx82KQ1a']]}>
            <p>UPI sometimes takes a few minutes. <b>Please don't pay again</b> — we'll notify you as soon as it's confirmed.</p>
          </ResultPanel>
        )}
      </div></div>
    </div>
  );
}
function Demo() {
  return (
    <div className="tpl-stage" style={{ gridTemplateColumns: 'repeat(4, 360px)' }}>
      <div><p className="pv-cap">Plan — price and Continue always in view</p><Plans /></div>
      <div><p className="pv-cap">Checkout — coupon applied, totals in full</p><Checkout /></div>
      <div><p className="pv-cap">Paid — straight to the course</p><Result tone="success" /></div>
      <div><p className="pv-cap">Pending — the UPI case, never "failed" too early</p><Result tone="pending" /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
