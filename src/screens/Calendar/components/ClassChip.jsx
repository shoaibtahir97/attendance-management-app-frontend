import { buildMarkAttendanceUrl } from '../utils/occurrences';

const ClassChip = ({ occurrence, status }) => {
  const handleClick = () =>
    window.open(buildMarkAttendanceUrl(occurrence), '_blank');

  const roomText = occurrence.room ? ` · Room ${occurrence.room}` : '';

  return (
    <button
      type="button"
      className={`tt-chip tt-status--${status}`}
      onClick={handleClick}
      title={`${occurrence.subjectName} · ${occurrence.teacher}${roomText}`}>
      <span className={`tt-dot tt-status--${status}`} />
      {`${occurrence.groupName} · ${occurrence.subjectName}`}
    </button>
  );
};

export default ClassChip;
