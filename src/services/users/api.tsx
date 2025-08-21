import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const usersApi = createApi({
  reducerPath: "usersApi",
  baseQuery,
  endpoints: (builder) => ({
    getUser: builder.query({
      query: (params) => ({ url: "/user", method: "GET", params }),
    }),
    createUser: builder.mutation({
      query: (payload) => ({ url: "/user", method: "POST", body: payload }),
    }),
    updateUser: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/user/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),
    removeUser: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/user/${id}`,
        method: "DELETE",
        body: payload,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetUserQuery,
  useCreateUserMutation,
  useUpdateUserMutation,
  useRemoveUserMutation,
} = usersApi;
