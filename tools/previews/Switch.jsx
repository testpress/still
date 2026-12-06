const { Switch } = window.Still;
function Demo() {
  const [a, setA] = React.useState(true);
  const [b, setB] = React.useState(false);
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 20 }}>
      <Switch label="Class reminders" checked={a} onChange={setA} />
      <Switch label="Download over mobile data" checked={b} onChange={setB} />
      <Switch label="Offline mode" disabled />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
