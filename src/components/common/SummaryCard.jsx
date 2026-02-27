export default function SummaryCard({ title, value, subtitle, variant }) {
  return (
    <div className={`summary-card ${variant || ''}`}>
      <h3 className="summary-card-title">{title}</h3>
      <p className="summary-card-value">{value}</p>
      {subtitle && <p className="summary-card-subtitle">{subtitle}</p>}
    </div>
  );
}
