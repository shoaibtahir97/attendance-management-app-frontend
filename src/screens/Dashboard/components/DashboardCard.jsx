import '../dashboard.css';

// Shared white card used by the dashboard blocks
const DashboardCard = ({ title, subtitle, action, className = '', children }) => (
  <section className={`dash-card ${className}`.trim()}>
    <header className="dash-card-header">
      <div>
        <h3 className="dash-card-title">{title}</h3>
        {subtitle && <p className="dash-card-subtitle">{subtitle}</p>}
      </div>
      {action && <div className="dash-card-action">{action}</div>}
    </header>
    {children}
  </section>
);

export default DashboardCard;
