import { DASHBOARD_URL } from '../../../constants';
import { apiSlice } from './apiSlice';

const dashboardApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // params: { startDate: 'YYYY-MM-DD', endDate: 'YYYY-MM-DD' } (sent together)
    getDashboard: builder.query({
      query: (params) => ({
        url: `${DASHBOARD_URL}`,
        params,
        credentials: 'include',
      }),
      transformResponse: (res) => res.data,
    }),
  }),
});

export const { useGetDashboardQuery, useLazyGetDashboardQuery } =
  dashboardApiSlice;
