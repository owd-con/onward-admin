import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery,
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (payload) => ({
        url: "/auth/login",
        method: "POST",
        body: payload,
      }),
    }),
    lost: builder.mutation({
      query: (payload) => ({
        url: "/auth/password/lost",
        method: "POST",
        body: payload,
      }),
    }),
    reset: builder.mutation({
      query: (payload) => ({
        url: "/auth/password/reset",
        method: "POST",
        body: payload,
      }),
    }),
    verify: builder.mutation({
      query: (payload) => ({
        url: `/auth/verify`,
        method: "PATCH",
        body: payload,
      }),
    }),
    social: builder.mutation({
      query: (payload) => ({
        url: `/auth/social`,
        method: "PATCH",
        body: payload,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useLostMutation,
  useResetMutation,
  useVerifyMutation,
  useSocialMutation,
} = authApi;
