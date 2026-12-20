import { fNumber } from '../../../utils/formatNumber';
import DashboardCard from './DashboardCard';

const STATUS_ROWS = [
  { key: 'active', label: 'Active', color: '#1e40af' },
  { key: 'inactive', label: 'Inactive', color: '#f59e0b' },
  { key: 'withdrawn', label: 'Withdrawn', color: '#dc2626' },
  { key: 'graduated', label: 'Graduated', color: '#10b981' },
  { key: 'droppedSuspended', label: 'Dropped, suspended', color: '#d1d5db' },
];

const StudentStatusCard = ({ studentStatus }) => (
  <DashboardCard
    title="Student status"
    subtitle={`${fNumber(studentStatus.total)} students on record`}>
    <div className="status-bar">
      {STATUS_ROWS.filter(({ key }) => studentStatus[key].count > 0).map(
        ({ key, label, color }) => (
          <span
            key={key}
            title={`${label}: ${fNumber(studentStatus[key].count)}`}
            style={{ width: `${studentStatus[key].pct}%`, background: color }}
          />
        )
      )}
    </div>

    <ul className="status-list">
      {STATUS_ROWS.map(({ key, label, color }) => (
        <li key={key} className="status-row">
          <span className="status-dot" style={{ background: color }} />
          <span className="status-label">{label}</span>
          <span className="status-count">
            {fNumber(studentStatus[key].count)}
          </span>
          <span className="status-pct">{studentStatus[key].pct}%</span>
        </li>
      ))}
    </ul>
  </DashboardCard>
);

export default StudentStatusCard;
