import dayjs from 'dayjs';
import { useMemo } from 'react';
import MonthCard from './MonthCard';
import { groupByDate, summarise } from '../utils/occurrences';

const YearView = ({ year, occurrences, attendanceMap, onSelectDate }) => {
  const summaries = useMemo(() => {
    const byDate = groupByDate(occurrences);
    const result = new Map();
    byDate.forEach((items, key) => {
      result.set(key, summarise(items, attendanceMap));
    });
    return result;
  }, [occurrences, attendanceMap]);

  const months = Array.from({ length: 12 }, (_, month) =>
    dayjs(new Date(year, month, 1))
  );

  return (
    <div className="tt-year">
      {months.map((monthStart) => (
        <MonthCard
          key={monthStart.format('YYYY-MM')}
          monthStart={monthStart}
          summaries={summaries}
          onSelectDate={onSelectDate}
        />
      ))}
    </div>
  );
};

export default YearView;
