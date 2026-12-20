import { Skeleton } from 'antd';

// First-load placeholder with the same grid as the dashboard
const DashboardSkeleton = () => (
  <div className="dashboard-body">
    <div className="dash-grid-cards">
      {[0, 1, 2, 3].map((key) => (
        <div key={key} className="dash-card dash-stat">
          <Skeleton active title={{ width: '50%' }} paragraph={{ rows: 1 }} />
        </div>
      ))}
    </div>
    <div className="dash-grid-split">
      <div className="dash-card dash-skeleton-card">
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
      <div className="dash-card dash-skeleton-card">
        <Skeleton active paragraph={{ rows: 6 }} />
      </div>
    </div>
    <div className="dash-grid-split">
      <div className="dash-card dash-skeleton-card">
        <Skeleton active paragraph={{ rows: 8 }} />
      </div>
      <div className="dash-card dash-skeleton-card">
        <Skeleton active paragraph={{ rows: 6 }} />
      </div>
    </div>
  </div>
);

export default DashboardSkeleton;
