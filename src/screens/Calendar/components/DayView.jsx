import DaySection from './DaySection';
import { isToday } from '../utils/occurrences';

const DayView = ({ day, occurrences, attendanceMap, accordion }) => (
  <DaySection
    date={day}
    occurrences={occurrences}
    attendanceMap={attendanceMap}
    accordion={accordion}
    isToday={isToday(day)}
    isOpen
    alwaysOpen
  />
);

export default DayView;
