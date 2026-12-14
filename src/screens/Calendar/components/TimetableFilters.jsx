import { MdFilterList } from 'react-icons/md';
import FilterAutocomplete from './FilterAutocomplete';
import StatusLegend from './StatusLegend';

const TimetableFilters = ({
  groupOptions,
  subjectOptions,
  groupId,
  subjectId,
  onGroupChange,
  onSubjectChange,
}) => (
  <div className="subframe-search-section tt-filter-bar">
    <div className="subframe-search">
      <MdFilterList className="tt-filter-icon" />

      <FilterAutocomplete
        label="Group"
        placeholder="All Groups"
        options={groupOptions}
        value={groupId}
        onChange={onGroupChange}
      />

      <FilterAutocomplete
        label="Subject"
        placeholder="All Subjects"
        options={subjectOptions}
        value={subjectId}
        onChange={onSubjectChange}
      />

      <StatusLegend />
    </div>
  </div>
);

export default TimetableFilters;
