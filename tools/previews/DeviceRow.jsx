const { DeviceRow } = window.Still;
function Demo() {
  return (
    <div style={{ maxWidth: 360 }}>
      <DeviceRow name="Redmi Note 13" detail="Coimbatore · active now" current />
      <DeviceRow name="Chrome on Windows" kind="computer" detail="Chennai · last used 3 days ago" onSignOut={() => {}} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
