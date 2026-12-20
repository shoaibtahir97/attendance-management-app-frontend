import { Select } from 'antd';
import { format } from 'date-fns';
import { FaChevronDown } from 'react-icons/fa';
import '../dashboard.css';
import { DASHBOARD_RANGES, formatRangeLabel } from '../utils/dateRanges';

const rangeOptions = DASHBOARD_RANGES.map(({ value, label }) => ({
  value,
  label,
}));

const DashboardHeader = ({
  value,
  onChange,
  startDate,
  endDate,
  updatedAt,
  loading = false,
}) => (
  <div className="dashboard-header">
    <div className="dashboard-header-left">
      <h1 className="dashboard-title">Dashboard</h1>
      <p className="dashboard-subtitle">
        {format(new Date(), 'EEEE d MMM yyyy')} ·{' '}
        {formatRangeLabel(value, startDate, endDate)}
      </p>
    </div>

    <div className="dashboard-header-right">
      {updatedAt && (
        <span className="dashboard-updated">
          Updated {format(new Date(updatedAt), 'HH:mm')}
        </span>
      )}
      <Select
        className="dashboard-range-select"
        value={value}
        onChange={onChange}
        options={rangeOptions}
        loading={loading}
        suffixIcon={<FaChevronDown />}
        popupMatchSelectWidth={false}
        size="large"
      />
    </div>
  </div>
);

export default DashboardHeader;
