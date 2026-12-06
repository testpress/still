const { DownloadButton } = window.Still;
function Demo() {
  return (
    <div className="pv-row" style={{ gap: 32 }}>
      <div><p className="pv-cap">Not downloaded</p><DownloadButton state="idle" /></div>
      <div><p className="pv-cap">Downloading 60%</p><DownloadButton state="downloading" progress={60} /></div>
      <div><p className="pv-cap">On the phone</p><DownloadButton state="done" /></div>
      <div><p className="pv-cap">Queued</p><DownloadButton state="queued" /></div>
      <div><p className="pv-cap">Waiting for Wi-Fi</p><DownloadButton state="paused" /></div>
      <div><p className="pv-cap">Failed — retry</p><DownloadButton state="failed" /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
