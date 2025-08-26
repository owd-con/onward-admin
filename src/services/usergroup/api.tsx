import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const usergroupApi = createApi({
  reducerPath: 'usergroupApi',
  baseQuery,
  endpoints: (builder) => ({
    getUsergroup: builder.query({
      query: (params) => ({ url: "/usergroup", method: "GET", params }),
    }),
    showUsergroup: builder.query({
      query: ({ id }) => ({url: `/usergroup/${id}`, method: 'GET'}),
    }),
    createUsergroup: builder.mutation({
      query: (payload) => ({ url: "/usergroup", method: "POST", body: payload }),
    }),
    updateUsergroup: builder.mutation({
      query: ({ id, payload }) => ({url: `/usergroup/${id}`, method: "PUT",  body: payload}),
    }),
    removeUsergroup: builder.mutation({
      query: ({ id, payload }) => ({url: `/usergroup/${id}`, method: "DELETE",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetUsergroupQuery,
  useLazyShowUsergroupQuery,
  useCreateUsergroupMutation,
  useUpdateUsergroupMutation,
  useRemoveUsergroupMutation,
} = usergroupApi;