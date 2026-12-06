const { Dialog, Button } = window.Still;
function Demo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ padding: 20 }}>
      <div className="stage">
        <Dialog inline title="Submit test?" actions={[
          <Button key="c" variant="text" size="md">Keep going</Button>,
          <Button key="s" size="md">Submit</Button>,
        ]}>You have 6 unanswered questions. You can't change answers after submitting.</Dialog>
      </div>
      <div style={{ marginTop: 16 }}><Button variant="tonal" onClick={() => setOpen(true)}>Try it — Escape or Keep going closes</Button></div>
      <Dialog open={open} onClose={() => setOpen(false)} title="Submit test?" actions={[
        <Button key="c" variant="text" size="md" onClick={() => setOpen(false)}>Keep going</Button>,
        <Button key="s" size="md" onClick={() => setOpen(false)}>Submit</Button>,
      ]}>You have 6 unanswered questions. You can't change answers after submitting.</Dialog>
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
