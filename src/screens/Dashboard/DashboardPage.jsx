import { Alert } from 'antd';
import AttendanceTrendChart from './components/AttendanceTrendChart';
import DashboardCards from './components/DashboardCards';
import DashboardHeader from './components/DashboardHeader';
import DashboardSkeleton from './components/DashboardSkeleton';
import LowAttendanceCard from './components/LowAttendanceCard';
import RegisterAlert from './components/RegisterAlert';
import RunningCourses from './components/RunningCourses';
import StudentStatusCard from './components/StudentStatusCard';
import TodaysClasses from './components/TodaysClasses';
import './dashboard.css';
import useDashboard from './hooks/useDashboard';

// Shared by the Admin and Teacher dashboards. The backend scopes the data by role.
const DashboardPage = () => {
  const {
    rangeValue,
    setRangeValue,
    rangeOption,
    range,
    data,
    isLoading,
    isFetching,
    error,
  } = useDashboard();

  const { period } = rangeOption;

  return (
    <div className="content container-fluid data-page dashboard-page">
      <DashboardHeader
        value={rangeValue}
        onChange={setRangeValue}
        startDate={range.startDate}
        endDate={range.endDate}
        updatedAt={data?.generatedAt}
        loading={isFetching}
      />

      {error && (
        <div className="dashboard-error">
          <Alert
            message="Error"
            description={
              error?.data?.message ||
              error?.error ||
              'Failed to load the dashboard'
            }
            type="error"
            showIcon
          />
        </div>
      )}

      {isLoading && !data ? (
        <DashboardSkeleton />
      ) : (
        data && (
          <div className={`dashboard-body${isFetching ? ' is-fetching' : ''}`}>
            <RegisterAlert classes={data.cards.classes} period={period} />

            <DashboardCards cards={data.cards} period={period} />

            <AttendanceTrendChart
              trend={data.attendanceTrend}
              granularity={data.range.granularity}
              period={period}
            />

            <StudentStatusCard studentStatus={data.studentStatus} />

            <div className="dash-grid-split">
              <TodaysClasses todaysClasses={data.todaysClasses} />
              <LowAttendanceCard lowAttendance={data.lowAttendance} />
            </div>

            <RunningCourses runningCourses={data.runningCourses} />
          </div>
        )
      )}
    </div>
  );
};

export default DashboardPage;
