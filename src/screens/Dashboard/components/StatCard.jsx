// Single KPI tile: label, large value and a small note underneath
const StatCard = ({ label, value, note, noteTone }) => (
  <div className="dash-card dash-stat">
    <div className="dash-stat-label">{label}</div>
    <div className="dash-stat-value">{value}</div>
    {note && (
      <div className={`dash-stat-note${noteTone ? ` tone-${noteTone}` : ''}`}>
        {note}
      </div>
    )}
  </div>
);

export default StatCard;
