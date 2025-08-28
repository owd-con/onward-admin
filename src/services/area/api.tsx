import { createApi } from "@reduxjs/toolkit/query/react";
import { baseQuery } from "../baseQuery";

export const areaApi = createApi({
  reducerPath: "areaApi",
  baseQuery,
  endpoints: (builder) => ({
    findArea: builder.query({
      query: (params) => ({ url: "/location/area/find", method: "GET", params }),
    }),
    getArea: builder.query({
      query: (params) => ({ url: "/location/area", method: "GET", params }),
    }),
    showArea: builder.query({
      query: ({ id }) => ({url: `/location/area/${id}`, method: 'GET'}),
    }),
    createArea: builder.mutation({
      query: (payload) => ({ url: "/location/area", method: "POST", body: payload }),
    }),
    updateArea: builder.mutation({
      query: ({ id, payload }) => ({url: `/location/area/${id}`, method: "PUT",  body: payload}),
    }),
    removeArea: builder.mutation({
      query: ({ id, payload }) => ({url: `/location/area/${id}`, method: "DELETE",  body: payload}),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyFindAreaQuery,
  useLazyGetAreaQuery,
  useLazyShowAreaQuery,
  useCreateAreaMutation,
  useUpdateAreaMutation,
  useRemoveAreaMutation,
} = areaApi;
