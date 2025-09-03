import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const trackingApi = createApi({
  reducerPath: "trackingApi",
  baseQuery,
  endpoints: (builder) => ({
    getTracking: builder.query({
      query: (params) => ({ url: "/tracking", method: "GET", params }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetTrackingQuery,
} = trackingApi;
