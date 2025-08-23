import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const jonsApi = createApi({
  reducerPath: 'jonsApi',
  baseQuery,
  endpoints: (builder) => ({
   getJons: builder.query({
      query: (params) => ({
        url: `/jons`,
        method: 'GET',
        params
      })
    }),
  }),
});

// export hooks RTK Query
export const { useLazyGetJonsQuery } = jonsApi;
