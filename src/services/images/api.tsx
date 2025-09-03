import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const imagesApi = createApi({
  reducerPath: "imagesApi",
  baseQuery,
  endpoints: (builder) => ({
    getImageByOrder: builder.query({
      query: (id) => ({ url: `/order/${id}/images`, method: "GET"}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetImageByOrderQuery,
} = imagesApi;
