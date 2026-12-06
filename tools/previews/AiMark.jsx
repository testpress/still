const { AiMark } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 16, padding: 4 }}>
      <p className="pv-cap">On its own — next to a title</p>
      <AiMark />
      <p className="pv-cap">With a short note — where it came from, or a caveat</p>
      <AiMark>From your lessons</AiMark>
      <AiMark>Auto transcript · may have errors</AiMark>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
