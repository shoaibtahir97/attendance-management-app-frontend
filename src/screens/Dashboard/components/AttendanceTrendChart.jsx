import { useMemo } from 'react';
import ReactApexChart from 'react-apexcharts';
import {
  ATTENDANCE_BANDS,
  buildTrendChart,
  hasTrendData,
  TREND_SUBTITLES,
} from '../utils/trendChart';
import DashboardCard from './DashboardCard';

// Bar chart of attendance % per bucket (day / week / month, chosen by the backend)
const AttendanceTrendChart = ({ trend, granularity, period }) => {
  const { series, options } = useMemo(
    () => buildTrendChart(trend, granularity),
    [trend, granularity]
  );

  return (
    <DashboardCard
      title={`Attendance ${period}`}
      subtitle={TREND_SUBTITLES[granularity] || TREND_SUBTITLES.day}
      action={
        <ul className="trend-legend">
          {ATTENDANCE_BANDS.map(({ color, label }) => (
            <li key={label}>
              <span className="trend-legend-dot" style={{ background: color }} />
              {label}
            </li>
          ))}
        </ul>
      }>
      <div className="dash-chart">
        {hasTrendData(trend) ? (
          <ReactApexChart
            options={options}
            series={series}
            type="bar"
            height={320}
            width="100%"
          />
        ) : (
          <div className="dash-empty">
            No registers marked in this date range.
          </div>
        )}
      </div>
    </DashboardCard>
  );
};

export default AttendanceTrendChart;
