const { ProfileHeader } = window.Still;
function Demo() { return <div style={{ maxWidth: 360 }}><ProfileHeader name="Meera Krishnan" detail="+91 98765 43210" institute="Apex Academy · JEE 2027" onEdit={() => {}} /></div>; }
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
