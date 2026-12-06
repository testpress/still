const { EmptyState, Button } = window.Still;
function Demo() {
  return (
    <div className="pv-cols">
      <EmptyState icon="download-simple" title="No downloads yet" body="Download lessons and notes to watch and read without internet." action={<Button size="md" variant="tonal" icon="book-open">Browse courses</Button>} />
      <EmptyState icon="wifi-slash" title="You're offline" body="Your downloads still work. Everything else will load when you're back online." action={<Button size="md" variant="secondary" icon="arrow-clockwise">Try again</Button>} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<Demo />);
