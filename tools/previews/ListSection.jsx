const { ListSection, ListRow } = window.Still;
function Demo() {
  const [a, setA] = React.useState(true);
  return (
    <div style={{ maxWidth: 360 }}>
      <ListSection title="Videos" note="Applies to new downloads.">
        <ListRow title="Download quality" detail="Standard" chevron onClick={() => {}} />
        <ListRow control="switch" checked={a} onCheckedChange={setA} title="Download on Wi-Fi only" />
      </ListSection>
      <ListSection title="Account">
        <ListRow title="Signed-in devices" detail="2 of 2" chevron onClick={() => {}} />
      </ListSection>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
