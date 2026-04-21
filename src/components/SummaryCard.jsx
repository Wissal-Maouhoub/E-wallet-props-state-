// Props: icon, label, value, colorClass
export default function SummaryCard({ icon, label, value, colorClass }) {
  return (
    <div className="summary-card">
      <div className={`card-icon ${colorClass}`}>
        <span>{icon}</span>
      </div>
      <div className="card-details">
        <span className="card-label">{label}</span>
        <span className="card-value">{value}</span>
      </div>
    </div>
  );
}
