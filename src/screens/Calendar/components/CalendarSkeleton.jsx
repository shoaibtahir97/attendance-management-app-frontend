import { Skeleton } from 'antd';

const CalendarSkeleton = () => (
  <div className="data-table-card">
    <div className="data-table-wrapper">
      <Skeleton active title paragraph={{ rows: 1 }} />
      <div style={{ marginTop: 24 }}>
        <Skeleton active title={false} paragraph={{ rows: 8 }} />
      </div>
    </div>
  </div>
);

export default CalendarSkeleton;
