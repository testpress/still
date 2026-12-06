const { CouponField } = window.Still;
function Live() {
  const [code, setCode] = React.useState('');
  const [st, setSt] = React.useState('idle');
  const apply = () => { setSt('applying'); setTimeout(() => setSt(code.toUpperCase() === 'NEWYEAR' ? 'applied' : 'invalid'), 700); };
  return <CouponField code={code} onCode={(v) => { setCode(v); if (st === 'invalid') setSt('idle'); }} onApply={apply} onRemove={() => { setCode(''); setSt('idle'); }} state={st} saving={500} />;
}
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 16, maxWidth: 360 }}>
      <p className="pv-cap">Try NEWYEAR</p>
      <Live />
      <p className="pv-cap">Applied</p>
      <CouponField code="NEWYEAR" state="applied" saving={500} />
      <p className="pv-cap">Invalid</p>
      <CouponField code="APEX50" state="invalid" />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
