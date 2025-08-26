import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const ordersApi = createApi({
  reducerPath: "ordersApi",
  baseQuery,
  endpoints: (builder) => ({
    getOrders: builder.query({
      query: (params) => ({ url: "/order", method: "GET", params }),
    }),
    showOrders: builder.query({
      query: ({ id }) => ({url: `/order/${id}`, method: 'GET'}),
    }),
    createOrders: builder.mutation({
      query: (payload) => ({ url: "/order", method: "POST", body: payload }),
    }),
    updateOrders: builder.mutation({
      query: ({ id, payload }) => ({url: `/order/${id}`, method: "PUT",  body: payload}),
    }),
    removeOrders: builder.mutation({
      query: ({ id, payload }) => ({url: `/order/${id}`, method: "DELETE",  body: payload}),
    }),
    refundOrders: builder.mutation({
      query: ({ id, payload }) => ({url: `/order/${id}/refund`, method: "PUT",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetOrdersQuery,
  useLazyShowOrdersQuery,
  useCreateOrdersMutation,
  useUpdateOrdersMutation,
  useRemoveOrdersMutation,
  useRefundOrdersMutation,
} = ordersApi;
