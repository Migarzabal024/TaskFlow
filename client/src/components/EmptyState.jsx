export default function EmptyState({ children, emoji = "🧸" }) {
  return (
    <div className="empty-state">
      <span className="empty-state__emoji" aria-hidden="true">
        {emoji}
      </span>
      {children}
    </div>
  );
}
