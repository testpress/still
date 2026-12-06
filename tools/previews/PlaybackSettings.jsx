const { PlaybackSettings } = window.Still;
function Demo() {
  const [s, setS] = React.useState(1.25); const [q, setQ] = React.useState('auto'); const [c, setC] = React.useState('en');
  return (
    <div className="stage"><PlaybackSettings inline open onClose={() => {}} speed={s} onSpeed={setS} quality={q} onQuality={setQ} captions={c} onCaptions={setC}
      captionOptions={[{ value: 'off', label: 'Off' }, { value: 'en', label: 'English' }, { value: 'hi', label: 'हिन्दी' }]} /></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
