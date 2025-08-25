import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const serviceApi = createApi({
  reducerPath: "serviceApi",
  baseQuery,
  endpoints: (builder) => ({
    getService: builder.query({
      query: (params) => ({ url: "/services/list", method: "GET", params }),
    }),
    showService: builder.query({
      query: ({ id }) => ({url: `/services/${id}`, method: 'GET'}),
    }),
    createService: builder.mutation({
      query: (payload) => ({ url: "/services", method: "POST", body: payload }),
    }),
    updateService: builder.mutation({
      query: ({ id, payload }) => ({url: `/services/${id}`, method: "PUT", body: payload}),
    }),
    removeService: builder.mutation({
      query: ({ id, payload }) => ({url: `/services/${id}`, method: "DELETE", body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetServiceQuery,
  useLazyShowServiceQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  useRemoveServiceMutation,
} = serviceApi;
