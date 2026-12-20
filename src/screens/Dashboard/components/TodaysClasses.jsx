import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { getClassDisplay } from '../utils/classStatus';
import { pluralize } from '../utils/pluralize';
import DashboardCard from './DashboardCard';

const PREVIEW_COUNT = 8;

const teacherName = (teacher) =>
  teacher ? `${teacher.firstName} ${teacher.lastName}` : '—';

// Today's timetable with a register status for each class (not tied to the date filter)
const TodaysClasses = ({ todaysClasses }) => {
  const [showAll, setShowAll] = useState(false);
  const { summary, classes } = todaysClasses;
  const visibleClasses = showAll ? classes : classes.slice(0, PREVIEW_COUNT);

  const subtitle = `${pluralize(summary.total, 'class', 'classes')} · ${summary.inProgress} in progress · ${pluralize(summary.marked, 'register', 'registers')} taken`;

  return (
    <DashboardCard
      title="Today's classes"
      subtitle={subtitle}
      action={
        <Link className="dash-link" to={PATH_DASHBOARD.calendar}>
          View timetable
        </Link>
      }>
      {classes.length === 0 ? (
        <div className="dash-empty">No classes scheduled today.</div>
      ) : (
        <>
          <div className="dash-table-wrap">
            <table className="dash-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Subject</th>
                  <th>Teacher</th>
                  <th>Room</th>
                  <th>Register</th>
                </tr>
              </thead>
              <tbody>
                {visibleClasses.map((item, index) => {
                  const display = getClassDisplay(item);
                  return (
                    <tr
                      key={`${item.group?._id}-${item.subject?._id}-${item.startTime}-${index}`}>
                      <td>
                        <div className="dash-cell-strong">
                          {display.timeLabel}
                        </div>
                        <div
                          className={`dash-cell-note tone-${display.noteTone}`}>
                          {display.note}
                        </div>
                      </td>
                      <td>
                        <div className="dash-cell-strong">
                          {item.subject?.name}
                        </div>
                        <div className="dash-cell-note">
                          Group {item.group?.name}
                        </div>
                      </td>
                      <td>{teacherName(item.teacher)}</td>
                      <td>{item.room || '—'}</td>
                      <td>
                        <span
                          className={`dash-chip chip-${display.register.tone}`}>
                          {display.register.label}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {classes.length > PREVIEW_COUNT && (
            <button
              type="button"
              className="dash-footer-link"
              onClick={() => setShowAll(!showAll)}>
              {showAll ? 'Show fewer classes' : `Show all ${classes.length} classes`}
            </button>
          )}
        </>
      )}
    </DashboardCard>
  );
};

export default TodaysClasses;
