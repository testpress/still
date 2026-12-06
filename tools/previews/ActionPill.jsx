const { ActionPill } = window.Still;
function Demo() {
  return (
    <div className="stage">
      <div className="lines"><b /><i /><b /><i /><b /><i /></div>
      <div className="float"><ActionPill icon="chats-circle">Ask a doubt</ActionPill></div>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
