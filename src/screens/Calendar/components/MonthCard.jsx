import { Tooltip } from 'antd';
import {
  isToday,
  pluralise,
  toDateKey,
  worstStatus,
} from '../utils/occurrences';

const WEEKDAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

const MonthCard = ({ monthStart, summaries, onSelectDate }) => {
  // Monday-first offset for the first day of the month.
  const leadingBlanks = (monthStart.day() + 6) % 7;
  const cells = [
    ...Array.from({ length: leadingBlanks }, () => null),
    ...Array.from({ length: monthStart.daysInMonth() }, (_, i) =>
      monthStart.add(i, 'day')
    ),
  ];

  return (
    <div className="tt-month">
      <div className="tt-month-title">{monthStart.format('MMMM')}</div>
      <div className="tt-month-grid">
        {WEEKDAYS.map((label, i) => (
          <span key={`${label}-${i}`} className="tt-weekday">
            {label}
          </span>
        ))}

        {cells.map((day, index) => {
          if (!day) return <span key={`blank-${index}`} />;

          const key = toDateKey(day);
          const summary = summaries.get(key);
          const status = summary ? worstStatus(summary) : null;
          const tooltip = summary
            ? `${pluralise(summary.total, 'class')} · ${summary.marked} marked · ${summary.pending} pending · ${summary.overdue} overdue`
            : null;

          return (
            <Tooltip key={key} title={tooltip}>
              <button
                type="button"
                className={`tt-day-cell ${isToday(day) ? 'tt-day-cell--today' : ''}`}
                onClick={() => onSelectDate(day)}
                aria-label={day.format('dddd, MMMM D, YYYY')}>
                {day.date()}
                {status && (
                  <span className={`tt-dot tt-status--${status} tt-day-dot`} />
                )}
              </button>
            </Tooltip>
          );
        })}
      </div>
    </div>
  );
};

export default MonthCard;
