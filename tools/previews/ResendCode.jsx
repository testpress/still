const { ResendCode } = window.Still;
function Demo() {
  return (
    <div style={{ display: 'grid', gap: 16 }}>
      <ResendCode seconds={24} />
      <ResendCode seconds={0} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
