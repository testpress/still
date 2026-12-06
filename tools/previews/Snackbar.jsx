const { Snackbar } = window.Still;
function Demo() {
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 12 }}>
      <Snackbar message="Lesson saved for offline viewing" />
      <Snackbar message="Answer cleared" action="Undo" />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
