import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const refundApi = createApi({
  reducerPath: "refundApi",
  baseQuery,
  endpoints: (builder) => ({
    updateRefund: builder.mutation({
      query: ({ id, payload }) => ({url: `/payment/refund/${id}`, method: "PUT",  body: payload}),
    }),
    paidRefund: builder.mutation({
      query: ({ id, payload }) => ({url: `/payment/refund/${id}/paid`, method: "DELETE",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useUpdateRefundMutation,
  usePaidRefundMutation,
} = refundApi;
