import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const invoicePaymentApi = createApi({
  reducerPath: "invoicePaymentApi",
  baseQuery,
  endpoints: (builder) => ({
    getInvoicePayment: builder.query({
      query: (params) => ({ url: "/invoice/payment", method: "GET", params }),
    }),
    showInvoicePayment: builder.query({
      query: ({ id }) => ({url: `/invoice/payment/${id}`, method: 'GET'}),
    }),
    createInvoicePayment: builder.mutation({
      query: (payload) => ({ url: "/invoice/payment", method: "POST", body: payload }),
    }),
    updateInvoicePayment: builder.mutation({
      query: ({ id, payload }) => ({url: `/invoice/payment/${id}`, method: "PUT",  body: payload}),
    }),
    removeInvoicePayment: builder.mutation({
      query: ({ id, payload }) => ({url: `/invoice/payment/${id}`, method: "DELETE",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetInvoicePaymentQuery,
  useLazyShowInvoicePaymentQuery,
  useCreateInvoicePaymentMutation,
  useUpdateInvoicePaymentMutation,
  useRemoveInvoicePaymentMutation,
} = invoicePaymentApi;
