const { Tabs, TabPanel } = window.Still;
function Demo() {
  const [t, setT] = React.useState('about');
  return (
    <div style={{ overflow: 'hidden', boxSizing: 'border-box', width: 360, padding: '0 var(--margin-screen)', margin: '0 calc(-1 * var(--margin-screen))' }}>
      <Tabs id="teacher" label="Teacher" value={t} onChange={setT} items={[{ value: 'about', label: 'About' }, { value: 'courses', label: 'Courses', count: 4 }]} />
      <TabPanel tabsId="teacher" value="about" current={t}><p className="body-l" style={{ margin: '16px 0' }}>Dr. Anitha Rao has taught JEE physics for 14 years.</p></TabPanel>
      <TabPanel tabsId="teacher" value="courses" current={t}><p className="body-l" style={{ margin: '16px 0' }}>4 courses · Physics, Mechanics, Waves, Modern physics.</p></TabPanel>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
