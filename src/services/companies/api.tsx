import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const companiesApi = createApi({
  reducerPath: "companiesApi",
  baseQuery,
  endpoints: (builder) => ({
    getCompanies: builder.query({
      query: (params) => ({ url: "/companies", method: "GET", params }),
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
    verifyCompanies: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/companies/${id}/verify`,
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
  useCreateCompaniesMutation,
  useUpdateCompaniesMutation,
  useVerifyCompaniesMutation,
  useRemoveCompaniesMutation,
} = companiesApi;
