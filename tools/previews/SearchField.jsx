const { SearchField } = window.Still;
function Demo() {
  const [q, setQ] = React.useState('');
  const [q2, setQ2] = React.useState('Rotational motion');
  return (
    <div className="pv-phone" style={{ display: 'grid', gap: 16 }}>
      <SearchField placeholder="Search courses, tests and notes" value={q} onChange={setQ} />
      <SearchField placeholder="Search courses, tests and notes" value={q2} onChange={setQ2} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
