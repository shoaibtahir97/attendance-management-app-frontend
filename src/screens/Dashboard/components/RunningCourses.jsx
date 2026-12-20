import { useMemo } from 'react';
import { fNumber } from '../../../utils/formatNumber';
import { describeSemesterEnd, formatStage } from '../utils/courseStage';
import { pluralize } from '../utils/pluralize';
import DashboardCard from './DashboardCard';

// Courses with a semester running today, largest first
const RunningCourses = ({ runningCourses }) => {
  const { earliestSemesterEnd, courses } = runningCourses;

  const sortedCourses = useMemo(
    () => [...courses].sort((a, b) => b.activeStudents - a.activeStudents),
    [courses]
  );
  const maxStudents = Math.max(1, ...courses.map((c) => c.activeStudents));
  const totalStudents = courses.reduce((sum, c) => sum + c.activeStudents, 0);
  const totalGroups = courses.reduce((sum, c) => sum + c.groupCount, 0);

  const subtitle = `${pluralize(courses.length, 'course', 'courses')} · ${pluralize(totalStudents, 'active student', 'active students')} across ${pluralize(totalGroups, 'group', 'groups')}`;

  return (
    <DashboardCard
      title="Running courses"
      subtitle={subtitle}
      action={
        earliestSemesterEnd && (
          <span className="dash-badge">
            Earliest semester ends {describeSemesterEnd(earliestSemesterEnd)}
          </span>
        )
      }>
      {courses.length === 0 ? (
        <div className="dash-empty">No courses are running right now.</div>
      ) : (
        <div className="dash-table-wrap">
          <table className="dash-table">
            <thead>
              <tr>
                <th>Course</th>
                <th>Stage</th>
                <th className="dash-num">Groups</th>
                <th>Active students</th>
              </tr>
            </thead>
            <tbody>
              {sortedCourses.map((course) => (
                <tr key={course._id}>
                  <td>
                    <div className="dash-cell-strong">{course.name}</div>
                    <div className="dash-cell-note">{course.type}</div>
                  </td>
                  <td>
                    {formatStage(course.currentYear, course.currentSemester)}
                    {course.onBreak && (
                      <span className="dash-chip chip-warning dash-inline-chip">
                        On break
                      </span>
                    )}
                  </td>
                  <td className="dash-num">{fNumber(course.groupCount)}</td>
                  <td>
                    <div className="course-students">
                      <div className="course-bar">
                        <span
                          style={{
                            width: `${(course.activeStudents / maxStudents) * 100}%`,
                          }}
                        />
                      </div>
                      <span className="course-count">
                        {fNumber(course.activeStudents)}
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </DashboardCard>
  );
};

export default RunningCourses;
