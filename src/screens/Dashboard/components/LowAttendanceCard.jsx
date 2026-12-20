import { Link } from 'react-router-dom';
import { fNumber } from '../../../utils/formatNumber';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { pluralize } from '../utils/pluralize';
import DashboardCard from './DashboardCard';

// Below this the percentage is shown in the stronger red
const CRITICAL_PCT = 70;

// Students under the attendance threshold for the selected date range, lowest first
const LowAttendanceCard = ({ lowAttendance }) => {
  const { threshold, total, students } = lowAttendance;

  return (
    <DashboardCard
      title={`Below ${threshold}% attendance`}
      subtitle={`${pluralize(total, 'student', 'students')}, lowest first`}>
      {students.length === 0 ? (
        <div className="dash-empty">
          No students are below {threshold}% attendance.
        </div>
      ) : (
        <>
          <ul className="low-list">
            {students.map((student) => (
              <li key={student.studentId} className="low-row">
                <div>
                  <div className="dash-cell-strong">{student.name}</div>
                  <div className="dash-cell-note">
                    {student.group} · {student.studentId}
                  </div>
                </div>
                <div className="low-score">
                  <div
                    className={`low-pct ${
                      student.pct < CRITICAL_PCT ? 'tone-danger' : 'tone-warning'
                    }`}>
                    {student.pct.toFixed(1)}%
                  </div>
                  <div className="dash-cell-note">
                    {fNumber(student.present)} / {fNumber(student.total)}
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <Link
            className="dash-footer-link"
            to={PATH_DASHBOARD.attendanceReports}>
            View all {pluralize(total, 'student', 'students')}
          </Link>
        </>
      )}
    </DashboardCard>
  );
};

export default LowAttendanceCard;
