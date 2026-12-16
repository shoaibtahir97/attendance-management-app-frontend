import { useMemo } from 'react';
import { MdChevronRight, MdExpandMore } from 'react-icons/md';
import {
  STATUS,
  getStatus,
  groupBySlot,
  pluralise,
  summarise,
  toDateKey,
} from '../utils/occurrences';
import ClassChip from './ClassChip';

const BADGE_STATUSES = [STATUS.PENDING, STATUS.OVERDUE];

const StatusBadges = ({ summary }) =>
  BADGE_STATUSES.filter((status) => summary[status] > 0).map((status) => (
    <span key={status} className={`tt-badge tt-status--${status}`}>
      <span className={`tt-dot tt-status--${status}`} />
      {`${summary[status]} ${status}`}
    </span>
  ));

const Chevron = ({ open }) =>
  open ? (
    <MdExpandMore className="tt-chevron" />
  ) : (
    <MdChevronRight className="tt-chevron" />
  );

const DaySection = ({
  date,
  occurrences,
  attendanceMap,
  accordion,
  isToday,
  isOpen,
  onToggleDay,
  alwaysOpen = false,
}) => {
  const dateKey = toDateKey(date);
  const hasClasses = occurrences.length > 0;
  console.log({ occurrences, attendanceMap });
  const summary = useMemo(
    () => summarise(occurrences, attendanceMap),
    [occurrences, attendanceMap]
  );
  const slots = useMemo(() => groupBySlot(occurrences), [occurrences]);

  const canToggle = !alwaysOpen && hasClasses;
  const expanded = alwaysOpen || (hasClasses && isOpen);

  return (
    <section className={`tt-day ${isToday ? 'tt-day--today' : ''}`}>
      <button
        type="button"
        className="tt-day-header"
        onClick={canToggle ? onToggleDay : undefined}
        disabled={!alwaysOpen && !hasClasses}
        aria-expanded={expanded}>
        {canToggle && <Chevron open={expanded} />}
        <span className="tt-day-name">{date.format('dddd, MMMM D')}</span>

        {isToday && <span className="tt-pill tt-pill--today">Today</span>}

        <span className="tt-day-meta">
          <span className="tt-pill">{pluralise(summary.total, 'class')}</span>

          <StatusBadges summary={summary} />
        </span>
      </button>

      {expanded && (
        <div>
          {slots.length === 0 && (
            <div className="tt-empty">No classes scheduled.</div>
          )}

          {slots.map((slot, index) => {
            const slotKey = `${dateKey}|${slot.key}`;
            const defaultOpen = index === 0;
            const slotOpen = accordion.isOpen(slotKey, defaultOpen);
            const slotSummary = summarise(slot.items, attendanceMap);

            return (
              <div key={slot.key} className="tt-slot">
                <button
                  type="button"
                  className="tt-slot-header"
                  aria-expanded={slotOpen}
                  onClick={() => accordion.toggle(slotKey, defaultOpen)}>
                  <span className="tt-slot-time">
                    {`${slot.startTime} – ${slot.endTime}`}
                  </span>
                  <span className="tt-pill">
                    {pluralise(slot.items.length, 'class')}
                  </span>
                  <StatusBadges summary={slotSummary} />
                  <Chevron open={slotOpen} />
                </button>

                {slotOpen && (
                  <div className="tt-chips">
                    {slot.items.map((occurrence) => (
                      <ClassChip
                        key={occurrence.id}
                        occurrence={occurrence}
                        status={getStatus(occurrence, attendanceMap)}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default DaySection;
