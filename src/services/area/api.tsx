import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const areaApi = createApi({
  reducerPath: "areaApi",
  baseQuery,
  endpoints: (builder) => ({
    getArea: builder.query({
      query: (params) => ({ url: "/location/area/find", method: "GET", params }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetAreaQuery,
} = areaApi;
