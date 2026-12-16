import { STATUS } from '../utils/occurrences';

const LEGEND = [
  { status: STATUS.MARKED, label: 'Marked' },
  { status: STATUS.PENDING, label: 'Pending' },
  { status: STATUS.OVERDUE, label: 'Not Marked / Overdue' },
];

const StatusLegend = () => (
  <div className="tt-legend">
    {LEGEND.map((item) => (
      <span key={item.status} className="tt-legend-item">
        <span className={`tt-dot tt-status--${item.status}`} />
        {item.label}
      </span>
    ))}
  </div>
);

export default StatusLegend;
