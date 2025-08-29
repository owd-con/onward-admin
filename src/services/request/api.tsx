import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery } from '../baseQuery';

export const requestApi = createApi({
  reducerPath: 'requestApi',
  baseQuery,
  endpoints: (builder) => ({
    getRequest: builder.query({
      query: (params) => ({ url: '/order/request', method: 'GET', params }),
    }),
    showRequest: builder.query({
      query: ({ id }) => ({ url: `/order/request/${id}`, method: 'GET' }),
    }),
    showRequestOffer: builder.query({
      query: ({ id }) => ({ url: `/order/request/${id}/offer`, method: 'GET' }),
    }),
    createRequest: builder.mutation({
      query: (payload) => ({ url: '/order/request', method: 'POST', body: payload }),
    }),
    updateRequest: builder.mutation({
      query: ({ id, payload }) => ({ url: `/order/request/${id}`, method: 'PUT', body: payload }),
    }),
    removeRequest: builder.mutation({
      query: ({ id, payload }) => ({ url: `/order/request/${id}`, method: 'DELETE', body: payload }),
    }),
    closeRequest: builder.mutation({
      query: ({ id, payload }) => ({ url: `/order/request/${id}/close`, method: 'PUT', body: payload }),
    }),
    reopenRequest: builder.mutation({
      query: ({ id, payload }) => ({ url: `/order/request/${id}/reopen`, method: 'PUT', body: payload }),
    }),
  }),
});

// export hooks RTK Query
export const {
  useLazyGetRequestQuery,
  useLazyShowRequestQuery,
  useLazyShowRequestOfferQuery,
  useCreateRequestMutation,
  useUpdateRequestMutation,
  useRemoveRequestMutation,
  useCloseRequestMutation,
  useReopenRequestMutation,
} = requestApi;
