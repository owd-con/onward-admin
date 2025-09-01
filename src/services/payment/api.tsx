import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const paymentApi = createApi({
  reducerPath: "paymentApi",
  baseQuery,
  endpoints: (builder) => ({
    payPayment: builder.mutation({
      query: ({ id, payload }) => ({url: `/payment/${id}/pay`, method: "PUT",  body: payload}),
    }),
    paidPayment: builder.mutation({
      query: ({ id, payload }) => ({url: `/payment/${id}/paid`, method: "PUT",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  usePayPaymentMutation,
  usePaidPaymentMutation,
} = paymentApi;
