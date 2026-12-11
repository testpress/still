const { NoticeRow } = window.Still;
function Demo() {
  return (
    <div className="sp"><div className="sp-col" style={{ width: 360 }}>
      <NoticeRow pinned unread title="Holiday on 25 December — no classes" body="The centre is closed for Christmas. Recorded lessons and tests are open as usual." from="Apex Academy" time="Today" onClick={() => {}} />
      <NoticeRow unread title="Timetable change for next week" body="Physics moves to 4 PM on Monday and Wednesday. Chemistry doubts hour moves to Friday." from="Arjun Menon" time="Yesterday" attachments={1} onClick={() => {}} />
      <NoticeRow title="Second instalment due on 10 January" body="Pay from Purchases in the app, or at the front desk." from="Accounts" time="8 Dec" attachments={2} onClick={() => {}} />
      <NoticeRow title="Parent–teacher meeting on Saturday" from="Apex Academy" time="2 Dec" onClick={() => {}} />
    </div></div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
