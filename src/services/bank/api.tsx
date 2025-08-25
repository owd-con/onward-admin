import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const bankApi = createApi({
  reducerPath: "bankApi",
  baseQuery,
  endpoints: (builder) => ({
    getBank: builder.query({
      query: (params) => ({ url: "/payment/bank", method: "GET", params }),
    }),
    showBank: builder.query({
      query: ({ id }) => ({url: `/payment/bank/${id}`, method: 'GET'}),
    }),
    createBank: builder.mutation({
      query: (payload) => ({ url: "/payment/bank", method: "POST", body: payload }),
    }),
    updateBank: builder.mutation({
      query: ({ id, payload }) => ({url: `/payment/bank/${id}`, method: "PUT",  body: payload}),
    }),
    removeBank: builder.mutation({
      query: ({ id, payload }) => ({url: `/payment/bank/${id}`, method: "DELETE",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetBankQuery,
  useLazyShowBankQuery,
  useCreateBankMutation,
  useUpdateBankMutation,
  useRemoveBankMutation,
} = bankApi;
