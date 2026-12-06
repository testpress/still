const { PlanOption } = window.Still;
function Demo() {
  const [p, setP] = React.useState('12');
  return (
    <div role="radiogroup" aria-label="Plan" style={{ display: 'grid', gap: 12, maxWidth: 360 }}>
      <PlanOption name="p" value="12" title="12 months" detail="Till the 2027 exam" price={4999} was={7999} selected={p === '12'} onSelect={setP} />
      <PlanOption name="p" value="24" title="24 months" detail="Covers two attempts" price={6999} was={11999} badge="Best value" selected={p === '24'} onSelect={setP} />
      <PlanOption name="p" value="6" title="6 months" detail="Crash course only" price={2999} selected={p === '6'} onSelect={setP} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
