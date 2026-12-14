import { Button } from 'antd';
import { MdChevronLeft, MdChevronRight } from 'react-icons/md';
import ViewSwitcher from './ViewSwitcher';

const TimetableToolbar = ({
  view,
  onViewChange,
  rangeLabel,
  onToday,
  onPrev,
  onNext,
}) => (
  <div className="subframe-search-section tt-toolbar">
    <div className="tt-nav">
      <Button onClick={onToday}>Today</Button>
      <Button icon={<MdChevronLeft />} onClick={onPrev} aria-label="Previous" />
      <Button icon={<MdChevronRight />} onClick={onNext} aria-label="Next" />
      <span className="tt-range">{rangeLabel}</span>
    </div>

    <ViewSwitcher value={view} onChange={onViewChange} />
  </div>
);

export default TimetableToolbar;
