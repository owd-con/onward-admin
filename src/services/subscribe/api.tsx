import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const subscribeApi = createApi({
  reducerPath: "subscribeApi",
  baseQuery,
  endpoints: (builder) => ({
    getSubscribe: builder.query({
      query: (params) => ({ url: "/subscribe", method: "GET", params }),
    }),
    verifySubscribe: builder.mutation({
      query: ({ id, payload }) => ({
        url: `/subscribe/${id}/verify`,
        method: "PUT",
        body: payload,
      }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetSubscribeQuery,
  useVerifySubscribeMutation,
} = subscribeApi;
