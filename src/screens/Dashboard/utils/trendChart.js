const MAX_LABELLED_BARS = 12;

// Attendance colour bands: >= 75 green, 60 to < 75 yellow, < 60 red
export const ATTENDANCE_BANDS = [
  { min: 75, color: '#16a34a', label: '75% and above' },
  { min: 60, color: '#eab308', label: '60% to 74%' },
  { min: -Infinity, color: '#dc2626', label: 'Below 60%' },
];

export const getAttendanceColor = (pct) =>
  (ATTENDANCE_BANDS.find((band) => pct >= band.min) || ATTENDANCE_BANDS[0])
    .color;

export const TREND_SUBTITLES = {
  day: 'Attendance % by day',
  week: 'Attendance % by week',
  month: 'Attendance % by month',
};

// A bucket with no registers has pct === null
export const hasTrendData = (trend = []) =>
  trend.some((bucket) => bucket.pct !== null && bucket.pct !== undefined);

const tooltipHtml = (bucket) => {
  if (!bucket) return '';

  const body =
    bucket.pct === null
      ? '<div class="trend-tooltip-row">No registers marked</div>'
      : `<div class="trend-tooltip-pct" style="color:${getAttendanceColor(bucket.pct)}">${bucket.pct}%</div>
         <div class="trend-tooltip-row">Present: ${bucket.present}</div>
         <div class="trend-tooltip-row">Absent: ${bucket.absent}</div>
         <div class="trend-tooltip-row">Leave: ${bucket.leave}</div>
         <div class="trend-tooltip-row">Registers: ${bucket.sessions}</div>`;

  return `<div class="trend-tooltip"><div class="trend-tooltip-title">${bucket.label}</div>${body}</div>`;
};

/**
 * ApexCharts config for the attendanceTrend array.
 * The backend buckets by day (<= 31 days), week (<= ~6 months) or month, and
 * already formats each bucket's label, so the label is used as is. What changes
 * with the bucket count is how dense the chart can be: data labels only show
 * for a few bars, and axis labels rotate once they would collide.
 */
export const buildTrendChart = (trend = [], granularity = 'day') => {
  const barCount = trend.length;
  const rotateLimit = granularity === 'month' ? 12 : 7;
  const rotate = barCount > rotateLimit ? -45 : 0;

  return {
    series: [{ name: 'Attendance', data: trend.map((bucket) => bucket.pct) }],
    options: {
      chart: {
        type: 'bar',
        height: 320,
        toolbar: { show: false },
        fontFamily: 'inherit',
        zoom: { enabled: false },
      },
      // One series, coloured per bar by its attendance band
      colors: [({ value }) => getAttendanceColor(value)],
      plotOptions: {
        bar: {
          borderRadius: 4,
          columnWidth: barCount > 20 ? '70%' : barCount > 12 ? '55%' : '40%',
          dataLabels: { position: 'top' },
        },
      },
      dataLabels: {
        enabled: barCount <= MAX_LABELLED_BARS,
        formatter: (value) =>
          value === null || value === undefined ? '' : `${value}%`,
        offsetY: -22,
        style: { fontSize: '12px', fontWeight: 600, colors: ['#111827'] },
      },
      grid: {
        borderColor: '#f3f4f6',
        strokeDashArray: 0,
        padding: { left: 8, right: 8 },
      },
      xaxis: {
        categories: trend.map((bucket) => bucket.label),
        axisBorder: { color: '#e5e7eb' },
        axisTicks: { show: false },
        labels: {
          rotate,
          rotateAlways: rotate !== 0,
          hideOverlappingLabels: true,
          trim: true,
          style: { colors: '#6b7280', fontSize: '12px' },
        },
      },
      yaxis: {
        min: 0,
        max: 100,
        tickAmount: 4,
        labels: {
          formatter: (value) => `${value}%`,
          style: { colors: '#6b7280', fontSize: '12px' },
        },
      },
      tooltip: {
        custom: ({ dataPointIndex }) => tooltipHtml(trend[dataPointIndex]),
      },
      states: { hover: { filter: { type: 'none' } } },
    },
  };
};
