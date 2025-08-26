import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const permissionApi = createApi({
  reducerPath: 'permissionApi',
  baseQuery,
  endpoints: (builder) => ({
    getPermission: builder.query({
      query: (params) => ({ url: "/permission", method: "GET", params }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetPermissionQuery,
} = permissionApi;