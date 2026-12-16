// Third-party
import { Alert, Button } from 'antd';
import dayjs from 'dayjs';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

// Internal
import './calendar.css';
import CalendarSkeleton from './components/CalendarSkeleton';
import DayView from './components/DayView';
import TimetableFilters from './components/TimetableFilters';
import TimetableToolbar from './components/TimetableToolbar';
import { UploadTimetableModal } from './components/UploadTimetableModal';
import WeekView from './components/WeekView';
import YearView from './components/YearView';
import { useAccordionState } from './hooks/useAccordionState';
import { useGetAllAttendance } from './hooks/useAllAttendance';
import { useGetTimetable } from './hooks/useGetTimetable';
import {
  buildFilterOptions,
  expandOccurrences,
  formatRangeLabel,
  getViewRange,
  toDateKey,
} from './utils/occurrences';

const SHIFT_UNIT = { day: 'day', week: 'week', year: 'year' };

const Calendar = () => {
  const { userInfo } = useSelector((state) => state.auth);
  const { timetables, isLoading, error, fetchAllTimeTables } =
    useGetTimetable(userInfo);
  const { attendanceMap, handleFetchAttendance } = useGetAllAttendance();

  const [view, setView] = useState('week');
  const [anchorDate, setAnchorDate] = useState(() => dayjs().startOf('day'));
  const [groupId, setGroupId] = useState(null);
  const [subjectId, setSubjectId] = useState(null);
  const [isUploadTimetableModalVisible, setIsUploadTimetableModalVisible] =
    useState(false);

  const range = useMemo(
    () => getViewRange(view, anchorDate),
    [view, anchorDate]
  );
  const rangeStartKey = toDateKey(range.start);
  const rangeEndKey = toDateKey(range.end);

  const accordion = useAccordionState(
    `${view}|${rangeStartKey}|${rangeEndKey}`
  );

  useEffect(() => {
    handleFetchAttendance({ startDate: rangeStartKey, endDate: rangeEndKey });
  }, [rangeStartKey, rangeEndKey]);
  console.log({ timetables, range });
  const allOccurrences = useMemo(
    () => expandOccurrences(timetables, range.start, range.end),
    [timetables, range]
  );
  console.log('allOccurrences', allOccurrences);
  const occurrences = useMemo(
    () =>
      allOccurrences.filter(
        (o) =>
          (!groupId || o.groupId === groupId) &&
          (!subjectId || o.subjectId === subjectId)
      ),
    [allOccurrences, groupId, subjectId]
  );

  const { groupOptions, subjectOptions } = useMemo(
    () => buildFilterOptions(timetables),
    [timetables]
  );

  const handleShowUploadTimetableModal = () =>
    setIsUploadTimetableModalVisible(!isUploadTimetableModalVisible);

  const handleShift = (direction) =>
    setAnchorDate((date) => date.add(direction, SHIFT_UNIT[view]));

  const handleSelectDate = (day) => {
    setAnchorDate(day);
    setView('day');
  };

  const renderBody = () => {
    if (view === 'year') {
      return (
        <YearView
          year={range.start.year()}
          occurrences={occurrences}
          attendanceMap={attendanceMap}
          onSelectDate={handleSelectDate}
        />
      );
    }

    if (view === 'day') {
      return (
        <DayView
          day={range.start}
          occurrences={occurrences}
          attendanceMap={attendanceMap}
          accordion={accordion}
        />
      );
    }

    return (
      <WeekView
        weekStart={range.start}
        occurrences={occurrences}
        attendanceMap={attendanceMap}
        accordion={accordion}
      />
    );
  };

  return (
    <div className="content container-fluid data-page calendar-page">
      {isUploadTimetableModalVisible && (
        <UploadTimetableModal
          showModalMethod={handleShowUploadTimetableModal}
          isShowModal={isUploadTimetableModalVisible}
          fetchAllTimeTables={fetchAllTimeTables}
        />
      )}

      {isLoading ? (
        <CalendarSkeleton />
      ) : (
        <div className="data-table-card">
          <div className="data-table-header">
            <div>
              <h3 className="data-table-title">Class Timetable</h3>
              <p className="data-table-subtitle">
                Weekly overview of scheduled classes and attendance status
              </p>
            </div>

            {userInfo.role === 'admin' && (
              <Button
                type="primary"
                size="medium"
                onClick={handleShowUploadTimetableModal}>
                Upload Timetable
              </Button>
            )}
          </div>

          <TimetableToolbar
            view={view}
            onViewChange={setView}
            rangeLabel={formatRangeLabel(view, range)}
            onToday={() => setAnchorDate(dayjs().startOf('day'))}
            onPrev={() => handleShift(-1)}
            onNext={() => handleShift(1)}
          />

          <TimetableFilters
            groupOptions={groupOptions}
            subjectOptions={subjectOptions}
            groupId={groupId}
            subjectId={subjectId}
            onGroupChange={setGroupId}
            onSubjectChange={setSubjectId}
          />

          <div className="data-table-wrapper">
            {error ? (
              <Alert
                message="Error"
                description={error?.data?.message}
                type="error"
                showIcon
              />
            ) : (
              <div className="tt-body">{renderBody()}</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Calendar;
