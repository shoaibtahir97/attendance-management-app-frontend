import {
  endOfMonth,
  endOfQuarter,
  endOfWeek,
  endOfYear,
  format,
  getQuarter,
  parseISO,
  startOfMonth,
  startOfQuarter,
  startOfWeek,
  startOfYear,
  subDays,
  subMonths,
  subQuarters,
  subWeeks,
  subYears,
} from 'date-fns';

const API_DATE_FORMAT = 'yyyy-MM-dd';
const WEEK_OPTIONS = { weekStartsOn: 1 };

// Period boundaries, so each range only has to say which period and how far back
const PERIODS = {
  day: { start: (d) => d, end: (d) => d },
  week: {
    start: (d) => startOfWeek(d, WEEK_OPTIONS),
    end: (d) => endOfWeek(d, WEEK_OPTIONS),
  },
  month: { start: startOfMonth, end: endOfMonth },
  quarter: { start: startOfQuarter, end: endOfQuarter },
  year: { start: startOfYear, end: endOfYear },
};

const rangeOf = (unit, shift) => (now) => {
  const reference = shift(now);
  return {
    startDate: format(PERIODS[unit].start(reference), API_DATE_FORMAT),
    endDate: format(PERIODS[unit].end(reference), API_DATE_FORMAT),
  };
};

const same = (d) => d;

/**
 * Dashboard date filter options.
 * - value:  stable key used for state
 * - label:  text in the dropdown
 * - period: lower-case wording for card titles ("Classes this week")
 * - unit:   period type, used to format the subtitle
 * - getRange(now): { startDate, endDate } as YYYY-MM-DD, sent to the API
 */
export const DASHBOARD_RANGES = [
  {
    value: 'this_day',
    label: 'This day',
    period: 'today',
    unit: 'day',
    getRange: rangeOf('day', same),
  },
  {
    value: 'last_day',
    label: 'Last day',
    period: 'yesterday',
    unit: 'day',
    getRange: rangeOf('day', (d) => subDays(d, 1)),
  },
  {
    value: 'this_week',
    label: 'This week',
    period: 'this week',
    unit: 'week',
    getRange: rangeOf('week', same),
  },
  {
    value: 'last_week',
    label: 'Last week',
    period: 'last week',
    unit: 'week',
    getRange: rangeOf('week', (d) => subWeeks(d, 1)),
  },
  {
    value: 'this_month',
    label: 'This month',
    period: 'this month',
    unit: 'month',
    getRange: rangeOf('month', same),
  },
  {
    value: 'last_month',
    label: 'Last month',
    period: 'last month',
    unit: 'month',
    getRange: rangeOf('month', (d) => subMonths(d, 1)),
  },
  {
    value: 'this_quarter',
    label: 'This quarter',
    period: 'this quarter',
    unit: 'quarter',
    getRange: rangeOf('quarter', same),
  },
  {
    value: 'last_quarter',
    label: 'Last quarter',
    period: 'last quarter',
    unit: 'quarter',
    getRange: rangeOf('quarter', (d) => subQuarters(d, 1)),
  },
  {
    value: 'this_year',
    label: 'This year',
    period: 'this year',
    unit: 'year',
    getRange: rangeOf('year', same),
  },
  {
    value: 'last_year',
    label: 'Last year',
    period: 'last year',
    unit: 'year',
    getRange: rangeOf('year', (d) => subYears(d, 1)),
  },
];

export const DEFAULT_RANGE = 'this_week';

export const getRangeByValue = (value) =>
  DASHBOARD_RANGES.find((range) => range.value === value) ||
  DASHBOARD_RANGES.find((range) => range.value === DEFAULT_RANGE);

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

// Human-readable description of the selected range, e.g. "Week of 7–13 Dec"
export const formatRangeLabel = (value, startDate, endDate) => {
  const { unit, period } = getRangeByValue(value);
  const start = parseISO(startDate);
  const end = parseISO(endDate);

  switch (unit) {
    case 'day':
      return capitalize(period);
    case 'week': {
      const sameMonth = start.getMonth() === end.getMonth();
      return `Week of ${format(start, sameMonth ? 'd' : 'd MMM')}–${format(end, 'd MMM')}`;
    }
    case 'month':
      return format(start, 'MMMM yyyy');
    case 'quarter':
      return `Q${getQuarter(start)} ${format(start, 'yyyy')}`;
    case 'year':
      return format(start, 'yyyy');
    default:
      return '';
  }
};
