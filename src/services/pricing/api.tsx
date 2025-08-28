import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const pricingApi = createApi({
  reducerPath: "pricingApi",
  baseQuery,
  endpoints: (builder) => ({
    getPricing: builder.query({
      query: (params) => ({ url: "/pricing", method: "GET", params }),
    }),
    showPricing: builder.query({
      query: ({ id }) => ({url: `/pricing/${id}`, method: 'GET'}),
    }),
    createPricing: builder.mutation({
      query: (payload) => ({ url: "/pricing", method: "POST", body: payload }),
    }),
    updatePricing: builder.mutation({
      query: ({ id, payload }) => ({url: `/pricing/${id}`, method: "PUT",  body: payload}),
    }),
    removePricing: builder.mutation({
      query: ({ id, payload }) => ({url: `/pricing/${id}`, method: "DELETE",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetPricingQuery,
  useLazyShowPricingQuery,
  useCreatePricingMutation,
  useUpdatePricingMutation,
  useRemovePricingMutation,
} = pricingApi;
