import dayjs from 'dayjs';
import { useRef, useState } from 'react';
import useNotification from '../../../hooks/useNotification';
import { useLazyGetAllAttendanceQuery } from '../../../redux/slices/apiSlices/attendanceApiSlice';

export const useGetAllAttendance = () => {
  const [
    getAllAttendance,
    { isLoading: isLoadingAllAttendance, error: allAttendanceError },
  ] = useLazyGetAllAttendanceQuery();
  const { openNotification } = useNotification();
  const [attendanceMap, setAttendanceMap] = useState(null);
  const latestRequest = useRef(0);

  async function handleFetchAttendance(params) {
    const requestId = ++latestRequest.current;
    // Clear the previous range so statuses never use stale attendance.
    setAttendanceMap(null);

    try {
      const res = await getAllAttendance(params).unwrap();
      // Ignore responses from requests that a newer navigation superseded.
      if (requestId !== latestRequest.current) return;

      const map = new Map();
      res?.data?.forEach((a) => {
        map.set(
          `${a.group}_${a.subject}_${dayjs(a.date).format('YYYY-MM-DD')}`,
          true
        );
      });

      setAttendanceMap(map);
    } catch (err) {
      if (requestId !== latestRequest.current) return;
      openNotification(
        'error',
        err?.data?.message ?? 'Failed to load attendance records'
      );
    }
  }

  return {
    handleFetchAttendance,
    isLoadingAllAttendance,
    allAttendanceError,
    attendanceMap,
  };
};
