const { RadioGroup } = window.Still;
function Demo() {
  const [lang, setLang] = React.useState('en');
  const [q, setQ] = React.useState('720');
  const [ans, setAns] = React.useState(null);
  return (
    <div className="pv-cols">
      <div style={{ display: 'grid', gap: 24, alignContent: 'start' }}>
        <RadioGroup label="Video quality" value={q} onChange={setQ} options={[
          { value: '480', label: 'Data saver', description: '480p · about 250 MB per hour' },
          { value: '720', label: 'Standard', description: '720p · about 600 MB per hour' },
          { value: '1080', label: 'High', description: '1080p · needs Wi-Fi', disabled: true },
        ]} />
        <RadioGroup label="Course language" value={lang} onChange={setLang} options={[
          { value: 'en', label: 'English' }, { value: 'hi', label: 'हिन्दी', lang: 'hi' }, { value: 'ta', label: 'தமிழ்', lang: 'ta' },
        ]} />
      </div>
      <RadioGroup label="Which exam are you preparing for?" value={ans} onChange={setAns} error={ans ? null : 'Choose one to continue'}
        options={[{ value: 'jee', label: 'JEE Main' }, { value: 'neet', label: 'NEET UG' }, { value: 'cuet', label: 'CUET' }]} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
