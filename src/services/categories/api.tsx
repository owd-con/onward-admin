import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const categoriesApi = createApi({
  reducerPath: "categoriesApi",
  baseQuery,
  endpoints: (builder) => ({
    getCategories: builder.query({
      query: (params) => ({ url: "/services/category", method: "GET", params }),
    }),
    showCategories: builder.query({
      query: ({ id }) => ({url: `/services/category/${id}`, method: 'GET'}),
    }),
    createCategories: builder.mutation({
      query: (payload) => ({ url: "/services/category", method: "POST", body: payload }),
    }),
    updateCategories: builder.mutation({
      query: ({ id, payload }) => ({url: `/services/category/${id}`, method: "PUT", body: payload}),
    }),
    removeCategories: builder.mutation({
      query: ({ id, payload }) => ({url: `/services/category/${id}`, method: "DELETE", body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetCategoriesQuery,
  useLazyShowCategoriesQuery,
  useCreateCategoriesMutation,
  useUpdateCategoriesMutation,
  useRemoveCategoriesMutation,
} = categoriesApi;
