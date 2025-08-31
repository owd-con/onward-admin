import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const dashboardApi = createApi({
  reducerPath: "dashboardApi",
  baseQuery,
  endpoints: (builder) => ({
    getOrder: builder.query({
      query: (params) => ({ url: "/order/dashboard", method: "GET", params }),
    }),
    getUser: builder.query({
      query: (params) => ({ url: "/user/dashboard", method: "GET", params }),
    }),
    getCompany: builder.query({
      query: (params) => ({ url: "/company/dashboard", method: "GET", params }),
    }),
    getSubscribe: builder.query({
      query: (params) => ({ url: "/subscribe/dashboard", method: "GET", params }),
    }),
    getInvoice: builder.query({
      query: (params) => ({ url: "/invoice/dashboard", method: "GET", params }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetOrderQuery,
  useLazyGetUserQuery,
  useLazyGetCompanyQuery,
  useLazyGetSubscribeQuery,
  useLazyGetInvoiceQuery,
} = dashboardApi;
