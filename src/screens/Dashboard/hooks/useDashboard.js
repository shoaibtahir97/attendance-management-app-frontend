import { useMemo, useState } from 'react';
import { useGetDashboardQuery } from '../../../redux/slices/apiSlices/dashboardApiSlice';
import { DEFAULT_RANGE, getRangeByValue } from '../utils/dateRanges';

/**
 * Selected date filter + dashboard data for that range.
 * RTK Query keeps the previous `data` while a new range loads, so callers can
 * dim the content during `isFetching` rather than flash a skeleton.
 */
const useDashboard = () => {
  const [rangeValue, setRangeValue] = useState(DEFAULT_RANGE);

  const rangeOption = getRangeByValue(rangeValue);
  const range = useMemo(
    () => rangeOption.getRange(new Date()),
    [rangeOption]
  );

  const { data, isLoading, isFetching, error } = useGetDashboardQuery(range, {
    refetchOnMountOrArgChange: true,
  });

  return {
    rangeValue,
    setRangeValue,
    rangeOption,
    range, // { startDate, endDate } in YYYY-MM-DD
    data,
    isLoading,
    isFetching,
    error,
  };
};

export default useDashboard;
