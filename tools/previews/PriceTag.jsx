const { PriceTag } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <PriceTag price={4999} was={7999} note="Includes GST · 12 months" />
      <PriceTag price={4999} was={7999} size="sm" />
      <PriceTag price={499} per="/ month" note="Billed monthly, cancel any time" />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
