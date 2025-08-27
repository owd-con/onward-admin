import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const payableApi = createApi({
  reducerPath: "payableApi",
  baseQuery,
  endpoints: (builder) => ({
    getPayable: builder.query({
      query: (params) => ({ url: "/invoice/payable", method: "GET", params }),
    }),
    showPayable: builder.query({
      query: ({ id }) => ({url: `/invoice/payable/${id}`, method: 'GET'}),
    }),
    createPayable: builder.mutation({
      query: (payload) => ({ url: "/invoice/payable", method: "POST", body: payload }),
    }),
    updatePayable: builder.mutation({
      query: ({ id, payload }) => ({url: `/invoice/payable/${id}`, method: "PUT",  body: payload}),
    }),
    removePayable: builder.mutation({
      query: ({ id, payload }) => ({url: `/invoice/payable/${id}`, method: "DELETE",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetPayableQuery,
  useLazyShowPayableQuery,
  useCreatePayableMutation,
  useUpdatePayableMutation,
  useRemovePayableMutation,
} = payableApi;
