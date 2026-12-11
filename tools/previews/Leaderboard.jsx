const { Leaderboard, SegmentedControl } = window.Still;
const TOP = [
  { rank: 1, name: 'Aditi Sharma', detail: 'Apex Academy · Jaipur', score: 688, change: 2 },
  { rank: 2, name: 'Rahul Verma', detail: 'Apex Academy · Kota', score: 681, change: -1 },
  { rank: 3, name: 'Fathima N', detail: 'Apex Academy · Kochi', score: 676 },
  { rank: 4, name: 'Karthik S', detail: 'Apex Academy · Coimbatore', score: 671, change: 5 },
  { rank: 5, name: 'Sneha Patil', detail: 'Apex Academy · Pune', score: 668, change: -2 },
];
const NEAR = [
  { rank: 1202, name: 'Rohan D', detail: 'Apex Academy · Nagpur', score: 514, change: 31 },
  { rank: 1203, name: 'Ishita G', detail: 'Apex Academy · Delhi', score: 513 },
  { rank: 1204, name: 'Meera Krishnan', detail: 'Apex Academy · Coimbatore', score: 512, change: 86, you: true },
  { rank: 1205, name: 'Arun P', detail: 'Apex Academy · Madurai', score: 512, change: -12 },
  { rank: 1206, name: 'Zoya Khan', detail: 'Apex Academy · Lucknow', score: 511, change: 4 },
];
function Demo() {
  const [v, setV] = React.useState('top');
  return (
    <div className="sp">
      <div className="sp-col" style={{ width: 360 }}><p className="pv-cap">Top of the board — your row pinned below</p>
        <SegmentedControl label="Show" value={v} onChange={setV} fullWidth options={[{ value: 'top', label: 'Top' }, { value: 'near', label: 'Around you' }]} />
        <div className="lb-scroll"><Leaderboard total={38560} rows={v === 'top' ? TOP : NEAR} you={{ rank: 1204, name: 'Meera Krishnan', detail: 'Apex Academy · Coimbatore', score: 512, change: 86 }} /></div></div>
      <div className="sp-col" style={{ width: 360 }}><p className="pv-cap">Around you — the default view</p>
        <SegmentedControl label="Show" value="near" onChange={() => {}} fullWidth options={[{ value: 'top', label: 'Top' }, { value: 'near', label: 'Around you' }]} />
        <Leaderboard total={38560} rows={NEAR} /></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
