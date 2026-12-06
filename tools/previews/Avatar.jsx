const { Avatar } = window.Still;
function Demo() {
  return (
    <div className="pv-row" style={{ gap: 16 }}>
      <Avatar name="Priya Raman" size={32} /><Avatar name="Arjun Kumar" size={40} /><Avatar name="Meena S" size={56} />
      <Avatar name="Divya" size={72} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
