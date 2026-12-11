const { TopBar, ListRow, useScrolled } = window.Still;
function Scroller() {
  const ref = React.useRef(null);
  const scrolled = useScrolled(ref, 48);
  return (
    <div ref={ref} style={{ height: 300, overflowY: 'auto', boxShadow: 'inset 0 0 0 1px var(--border-subtle)', borderRadius: 16, background: 'var(--surface)' }}>
      <TopBar variant="large" title="My courses" sticky scrolled={scrolled} actions={[{ icon: 'magnifying-glass', label: 'Search' }]} />
      <div style={{ padding: '0 var(--margin-screen) 16px' }}>
        {['Physics', 'Chemistry', 'Maths', 'Biology', 'English', 'Aptitude', 'General knowledge'].map((s, i) => (
          <ListRow key={s} leadingIcon="book-open" title={s} subtitle={`${12 + i * 3} lessons`} chevron onClick={() => {}} />
        ))}
      </div>
    </div>
  );
}
function Demo() {
  return (
    <div className="pv-cols" style={{ alignItems: 'start' }}>
      <div style={{ display: 'grid', gap: 24 }}>
        <div className="pv-phone"><p className="pv-cap">Standard — two actions</p>
          <TopBar title="Kinematics mock test" onBack={() => {}} actions={[{ icon: 'bookmark-simple', label: 'Bookmark' }, { icon: 'share-network', label: 'Share' }]} /></div>
        <div className="pv-phone"><p className="pv-cap">With a badge — 3 new notifications</p>
          <TopBar title="Home" actions={[{ icon: 'magnifying-glass', label: 'Search' }, { icon: 'bell', label: 'Notifications', badge: 3 }]} /></div>
        <div className="pv-phone"><p className="pv-cap">Four actions — the first stays, the rest go behind ⋮ (tap it)</p>
          <TopBar title="Laws of motion" onBack={() => {}} actions={[
            { icon: 'bookmark-simple', label: 'Bookmark' }, { icon: 'download-simple', label: 'Download' },
            { icon: 'share-network', label: 'Share' }, { icon: 'flag', label: 'Report a problem' }]} /></div>
      </div>
      <div className="pv-phone"><p className="pv-cap">Large — scroll the list: the title moves into the bar and a soft shadow appears</p><Scroller /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
