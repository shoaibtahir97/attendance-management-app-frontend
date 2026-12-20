// Display details for a row of "Today's classes", based on the backend status:
// marked | in_progress | upcoming | overdue | time_not_set

const formatMinutes = (minutes) => {
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest ? `${hours} h ${rest} min` : `${hours} h`;
};

/**
 * @returns {{
 *   timeLabel: string,
 *   note: string,
 *   noteTone: 'info' | 'warning' | 'danger' | 'muted',
 *   register: { label: string, tone: 'plain' | 'muted' | 'danger' | 'success' }
 * }}
 */
export const getClassDisplay = (item) => {
  const timeRange = `${item.startTime}–${item.endTime}`;

  switch (item.status) {
    case 'marked':
      return {
        timeLabel: timeRange,
        note: 'Completed',
        noteTone: 'muted',
        register: {
          label:
            item.attendancePct === null || item.attendancePct === undefined
              ? 'Taken'
              : `Taken · ${item.attendancePct}%`,
          tone: 'success',
        },
      };
    case 'in_progress':
      return {
        timeLabel: timeRange,
        note: 'In progress',
        noteTone: 'info',
        register: { label: 'Not taken', tone: 'muted' },
      };
    case 'upcoming':
      return {
        timeLabel: timeRange,
        note:
          item.startsInMinutes === null || item.startsInMinutes === undefined
            ? 'Upcoming'
            : `Starts in ${formatMinutes(item.startsInMinutes)}`,
        noteTone: 'muted',
        register: { label: 'Upcoming', tone: 'plain' },
      };
    case 'overdue':
      return {
        timeLabel: `Ends ${item.endTime}`,
        note: 'Ended',
        noteTone: 'muted',
        register: { label: 'Overdue', tone: 'danger' },
      };
    case 'time_not_set':
    default:
      return {
        timeLabel: 'Time not set',
        note: 'Fix in timetable',
        noteTone: 'warning',
        register: { label: 'Not taken', tone: 'muted' },
      };
  }
};
