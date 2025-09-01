import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const receivableApi = createApi({
  reducerPath: "receivableApi",
  baseQuery,
  endpoints: (builder) => ({
    getReceivable: builder.query({
      query: (params) => ({ url: "/invoice/receivable", method: "GET", params }),
    }),
    showReceivable: builder.query({
      query: ({ id }) => ({url: `/invoice/receivable/${id}`, method: 'GET'}),
    }),
    createReceivable: builder.mutation({
      query: (payload) => ({ url: "/invoice/receivable", method: "POST", body: payload }),
    }),
    updateReceivable: builder.mutation({
      query: ({ id, payload }) => ({url: `/invoice/receivable/${id}`, method: "PUT",  body: payload}),
    }),
    removeReceivable: builder.mutation({
      query: ({ id, payload }) => ({url: `/invoice/receivable/${id}`, method: "DELETE",  body: payload}),
    }),
    paymentReceivable: builder.mutation({
      query: ({ id, payload }) => ({url: `/invoice/receivable/${id}/payment`, method: "PUT",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetReceivableQuery,
  useLazyShowReceivableQuery,
  useCreateReceivableMutation,
  useUpdateReceivableMutation,
  useRemoveReceivableMutation,
  usePaymentReceivableMutation,
} = receivableApi;
