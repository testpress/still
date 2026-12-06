const { Radio } = window.Still;
function Demo() {
  const [v, setV] = React.useState('b');
  return (
    <div className="pv-cols">
      <div>
        <p className="pv-cap">States</p>
        <Radio label="Unselected" name="s1" />
        <Radio label="Selected" name="s2" checked />
        <Radio label="Disabled" name="s3" disabled />
        <Radio label="Disabled, selected" name="s4" checked disabled />
      </div>
      <div>
        <p className="pv-cap">Single radios in a custom layout — same name, one choice</p>
        {[['a', 'Pay in full', '₹24,000 once'], ['b', 'Pay in 3 parts', '₹8,000 now, then monthly']].map(([k, l, d]) => (
          <Radio key={k} name="plan" value={k} label={l} description={d} checked={v === k} onChange={setV} />
        ))}
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
