const { OrderSummary } = window.Still;
function Demo() {
  return (
    <div style={{ maxWidth: 360 }}>
      <OrderSummary lines={[{ label: 'Course price', amount: 7999 }, { label: 'Discount', amount: 3000, tone: 'saving' }, { label: 'Coupon NEWYEAR', amount: 500, tone: 'saving' }]}
        total={4499} note="Includes 18% GST." />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
