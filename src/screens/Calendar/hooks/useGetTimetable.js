// React
import { useEffect, useState } from 'react';

// Internal
import useNotification from '../../../hooks/useNotification';
import { useLazyGetTimetableQuery } from '../../../redux/slices/apiSlices/timetableApiSlice';

export const useGetTimetable = (userInfo) => {
  const [getTimetable, { isLoading, error }] = useLazyGetTimetableQuery();
  const { openNotification } = useNotification();
  const [timetables, setTimetables] = useState([]);

  const fetchAllTimeTables = async () => {
    await getTimetable()
      .unwrap()
      .then((res) => {
        setTimetables(res?.data ?? []);
      })
      .catch((err) => {
        openNotification('error', err?.data?.message ?? err?.error);
      });
  };

  useEffect(() => {
    if (userInfo.role === 'admin') {
      fetchAllTimeTables();
    }
  }, []);

  return {
    timetables,
    isLoading,
    error,
    fetchAllTimeTables,
  };
};
