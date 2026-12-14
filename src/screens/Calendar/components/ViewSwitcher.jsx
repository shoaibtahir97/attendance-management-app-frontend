import { Segmented } from 'antd';

const OPTIONS = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Year', value: 'year' },
];

const ViewSwitcher = ({ value, onChange }) => (
  <Segmented
    className="tt-view-switcher"
    options={OPTIONS}
    value={value}
    onChange={onChange}
  />
);

export default ViewSwitcher;
