import { useMemo } from 'react';
import DaySection from './DaySection';
import { groupByDate, isToday, toDateKey } from '../utils/occurrences';

const WeekView = ({ weekStart, occurrences, attendanceMap, accordion }) => {
  const byDate = useMemo(() => groupByDate(occurrences), [occurrences]);

  const days = useMemo(
    () => Array.from({ length: 7 }, (_, i) => weekStart.add(i, 'day')),
    [weekStart]
  );

  // Sunday only appears when it has classes.
  const visibleDays = days.filter(
    (day) => day.day() !== 0 || byDate.has(toDateKey(day))
  );

  // Open today if it has classes, otherwise the first day that has classes.
  const todayKey = toDateKey(new Date());
  const firstDayWithClasses = visibleDays.find((day) =>
    byDate.has(toDateKey(day))
  );
  const defaultOpenKey = byDate.has(todayKey)
    ? todayKey
    : firstDayWithClasses && toDateKey(firstDayWithClasses);

  return (
    <>
      {visibleDays.map((day) => {
        const key = toDateKey(day);
        return (
          <DaySection
            key={key}
            date={day}
            occurrences={byDate.get(key) ?? []}
            attendanceMap={attendanceMap}
            accordion={accordion}
            isToday={isToday(day)}
            isOpen={accordion.isOpen(`day|${key}`, key === defaultOpenKey)}
            onToggleDay={() =>
              accordion.toggle(`day|${key}`, key === defaultOpenKey)
            }
          />
        );
      })}
    </>
  );
};

export default WeekView;
