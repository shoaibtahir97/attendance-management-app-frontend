import dayjs from 'dayjs';
import { createSearchParams } from 'react-router-dom';
import { PATH_DASHBOARD } from '../../../routes/paths';
import { getDayOfWeek } from '../../../utils/formatDateTime';

export const STATUS = {
  MARKED: 'marked',
  PENDING: 'pending',
  OVERDUE: 'overdue',
  UNKNOWN: 'unknown',
};

export const toDateKey = (date) => dayjs(date).format('YYYY-MM-DD');

export const isToday = (date) => toDateKey(date) === toDateKey(dayjs());

export const pluralise = (count, word) =>
  `${count} ${word}${count === 1 ? '' : 's'}`;

// Monday-first week, inclusive start and end.
export const getViewRange = (view, anchor) => {
  const day = anchor.startOf('day');

  if (view === 'day') return { start: day, end: day };

  if (view === 'week') {
    const start = day.subtract((day.day() + 6) % 7, 'day');
    return { start, end: start.add(6, 'day') };
  }

  return {
    start: day.startOf('year'),
    end: day.endOf('year').startOf('day'),
  };
};

export const formatRangeLabel = (view, { start, end }) => {
  if (view === 'day') return start.format('dddd, MMM D, YYYY');
  if (view === 'year') return start.format('YYYY');

  const sameYear = start.year() === end.year();
  return `${start.format(sameYear ? 'MMM D' : 'MMM D, YYYY')} – ${end.format(
    'MMM D, YYYY'
  )}`;
};

// Turns the weekly recurring timetable into one record per actual class date
// that falls inside [rangeStart, rangeEnd] and inside the group's cohort dates.
export const expandOccurrences = (timetables, rangeStart, rangeEnd) => {
  const occurrences = [];
  const start = rangeStart.startOf('day');
  const end = rangeEnd.startOf('day');

  (timetables ?? []).forEach((timetable) => {
    const group = timetable?.group;
    if (!group?.cohortStartDate || !group?.cohortEndDate) return;

    const cohortStart = dayjs(group.cohortStartDate).startOf('day');
    const cohortEnd = dayjs(group.cohortEndDate).startOf('day');
    const from = cohortStart.isAfter(start) ? cohortStart : start;
    const to = cohortEnd.isBefore(end) ? cohortEnd : end;

    const entriesByWeekday = new Map();
    (timetable.entries ?? []).forEach((entry) => {
      const weekday = getDayOfWeek(entry?.dayOfWeek?.toLowerCase());
      if (weekday === undefined) return;
      if (!entriesByWeekday.has(weekday)) entriesByWeekday.set(weekday, []);
      entriesByWeekday.get(weekday).push(entry);
    });

    for (let day = from; !day.isAfter(to); day = day.add(1, 'day')) {
      const date = toDateKey(day);

      (entriesByWeekday.get(day.day()) ?? []).forEach((entry) => {
        occurrences.push({
          id: `${group._id}-${entry._id}-${date}`,
          date,
          groupId: group._id,
          groupName: group.name ?? '',
          course: group.course ?? '',
          subjectId: entry.subject?._id,
          subjectName: entry.subject?.name ?? 'Unknown subject',
          teacher: [entry.teacher?.firstName, entry.teacher?.lastName]
            .filter(Boolean)
            .join(' '),
          startTime: entry.startTime,
          endTime: entry.endTime,
          room: entry.room ?? '',
        });
      });
    }
  });

  return occurrences;
};

export const getStatus = (occurrence, attendanceMap) => {
  if (!attendanceMap) return STATUS.UNKNOWN;

  const key = `${occurrence.groupId}_${occurrence.subjectId}_${occurrence.date}`;
  if (attendanceMap.has(key)) return STATUS.MARKED;

  return dayjs(occurrence.date).isBefore(dayjs(), 'day')
    ? STATUS.OVERDUE
    : STATUS.PENDING;
};

export const summarise = (occurrences, attendanceMap) =>
  occurrences.reduce(
    (acc, occurrence) => {
      acc.total += 1;
      acc[getStatus(occurrence, attendanceMap)] += 1;
      return acc;
    },
    {
      total: 0,
      [STATUS.MARKED]: 0,
      [STATUS.PENDING]: 0,
      [STATUS.OVERDUE]: 0,
      [STATUS.UNKNOWN]: 0,
    }
  );

// Worst status across a day: overdue > pending > marked.
export const worstStatus = (summary) => {
  if (summary.overdue) return STATUS.OVERDUE;
  if (summary.pending) return STATUS.PENDING;
  if (summary.marked) return STATUS.MARKED;
  if (summary.unknown) return STATUS.UNKNOWN;
  return null;
};

export const groupByDate = (occurrences) => {
  const byDate = new Map();
  occurrences.forEach((occurrence) => {
    if (!byDate.has(occurrence.date)) byDate.set(occurrence.date, []);
    byDate.get(occurrence.date).push(occurrence);
  });
  return byDate;
};

export const groupBySlot = (occurrences) => {
  const slots = new Map();

  occurrences.forEach((occurrence) => {
    const key = `${occurrence.startTime}-${occurrence.endTime}`;
    if (!slots.has(key)) {
      slots.set(key, {
        key,
        startTime: occurrence.startTime,
        endTime: occurrence.endTime,
        items: [],
      });
    }
    slots.get(key).items.push(occurrence);
  });

  return [...slots.values()]
    .sort(
      (a, b) =>
        a.startTime.localeCompare(b.startTime) ||
        a.endTime.localeCompare(b.endTime)
    )
    .map((slot) => ({
      ...slot,
      items: slot.items.sort(
        (a, b) =>
          a.groupName.localeCompare(b.groupName) ||
          a.subjectName.localeCompare(b.subjectName)
      ),
    }));
};

export const buildFilterOptions = (timetables) => {
  const groups = new Map();
  const subjects = new Map();

  (timetables ?? []).forEach((timetable) => {
    if (timetable?.group?._id) {
      groups.set(timetable.group._id, timetable.group.name ?? 'Unnamed group');
    }
    timetable?.entries?.forEach((entry) => {
      if (entry?.subject?._id) {
        subjects.set(entry.subject._id, entry.subject.name ?? 'Unknown subject');
      }
    });
  });

  const toOptions = (map) =>
    [...map]
      .map(([value, label]) => ({ value, label }))
      .sort((a, b) => a.label.localeCompare(b.label));

  return {
    groupOptions: toOptions(groups),
    subjectOptions: toOptions(subjects),
  };
};

const toIsoDateTime = (date, time) => dayjs(`${date} ${time}`).toISOString();

export const buildMarkAttendanceUrl = (occurrence) => {
  const params = createSearchParams({
    group: occurrence.groupName,
    groupId: occurrence.groupId ?? '',
    subject: occurrence.subjectName,
    subjectId: occurrence.subjectId ?? '',
    teacher: occurrence.teacher,
    startTime: toIsoDateTime(occurrence.date, occurrence.startTime),
    endTime: toIsoDateTime(occurrence.date, occurrence.endTime),
    course: occurrence.course,
  });

  return `#${PATH_DASHBOARD.markattendance}?${params.toString()}`;
};
