import { fNumber } from '../../../utils/formatNumber';
import { pluralize } from '../utils/pluralize';
import StatCard from './StatCard';

const DashboardCards = ({ cards, period }) => {
  const { students, classes, attendance, runningCourses } = cards;
  const hasAttendance = attendance.pct !== null && attendance.pct !== undefined;

  return (
    <div className="dash-grid-cards">
      <StatCard
        label="Active students"
        value={fNumber(students.active)}
        note={`of ${fNumber(students.total)} enrolled`}
      />
      <StatCard
        label={`Classes ${period}`}
        value={fNumber(classes.inRange)}
        note={`${fNumber(classes.today)} today`}
      />
      <StatCard
        label={`Attendance ${period}`}
        value={hasAttendance ? `${attendance.pct}%` : '—'}
        note={
          hasAttendance
            ? `${fNumber(attendance.present)} present of ${fNumber(attendance.total)}`
            : 'Waiting for registers'
        }
        noteTone={hasAttendance ? undefined : 'warning'}
      />
      <StatCard
        label="Running courses"
        value={fNumber(runningCourses.count)}
        note={`${pluralize(runningCourses.activeGroups, 'active group', 'active groups')}`}
      />
    </div>
  );
};

export default DashboardCards;
