const { Menu } = window.Still;
function Demo() {
  return (
    <div className="pv-cols" style={{ alignItems: 'start' }}>
      <div><p className="pv-cap">Open — icons optional, destructive last after a divider</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', maxWidth: 320 }}>
          <Menu defaultOpen items={[
            { icon: 'download-simple', label: 'Download' }, { icon: 'share-network', label: 'Share' },
            { icon: 'flag', label: 'Report a problem' }, { divider: true },
            { icon: 'trash', label: 'Remove from my courses', tone: 'danger' },
          ]} />
        </div>
      </div>
      <div><p className="pv-cap">Closed — tap ⋮; Escape or a tap outside closes; ↑ ↓ move</p>
        <div style={{ display: 'flex', justifyContent: 'flex-end', maxWidth: 320 }}>
          <Menu items={[{ label: 'Sort by newest' }, { label: 'Sort by name' }, { label: 'Hide completed', disabled: true }]} />
        </div>
      </div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
