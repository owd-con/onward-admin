import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const companiesApi = createApi({
  reducerPath: "companiesApi",
  baseQuery,
  endpoints: (builder) => ({
    getCompanies: builder.query({
      query: (params) => ({ url: "/companies", method: "GET", params }),
    }),
    showCompanies: builder.query({
      query: ({ id }) => ({url: `/companies/${id}`, method: 'GET'}),
    }),
    createCompanies: builder.mutation({
      query: (payload) => ({ url: "/companies", method: "POST", body: payload }),
    }),
    updateCompanies: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/companies/${id}`,
        method: "PUT",
        body: payload,
      }),
    }),
    acceptCompanies: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/companies/${id}/accept`,
        method: "PUT",
        body: payload,
      }),
    }),
    rejectCompanies: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/companies/${id}/reject`,
        method: "PUT",
        body: payload,
      }),
    }),
    removeCompanies: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/companies/${id}`,
        method: "DELETE",
        body: payload,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetCompaniesQuery,
  useLazyShowCompaniesQuery,
  useCreateCompaniesMutation,
  useUpdateCompaniesMutation,
  useRejectCompaniesMutation,
  useAcceptCompaniesMutation,
  useRemoveCompaniesMutation,
} = companiesApi;
