export default function EmptyState({ message = 'No data to display' }) {
  return (
    <div className="empty-state">
      <p>{message}</p>
    </div>
  );
}
