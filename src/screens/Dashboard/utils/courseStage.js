import { differenceInCalendarDays, format } from 'date-fns';

// "Year 1 · Sem 2"
export const formatStage = (year, semester) =>
  `Year ${year} · Sem ${semester}`;

// "today, 12 Dec" / "tomorrow, 12 Dec" / "in 5 days, 16 Dec" / "on 3 Dec" (already past)
export const describeSemesterEnd = (date, now = new Date()) => {
  const end = new Date(date);
  const formatted = format(end, 'd MMM');
  const days = differenceInCalendarDays(end, now);

  if (days < 0) return `on ${formatted}`;
  if (days === 0) return `today, ${formatted}`;
  if (days === 1) return `tomorrow, ${formatted}`;
  return `in ${days} days, ${formatted}`;
};
