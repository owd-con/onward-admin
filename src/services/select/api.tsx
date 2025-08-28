import { createAction } from '@reduxjs/toolkit';
import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQuery } from '../baseQuery';
import { buildParams } from './helpers';
import type { ApiResponse, SelectState } from './types';

export const selectApi = createApi({
  reducerPath: 'selectApi',
  baseQuery,
  endpoints: (builder) => ({
    getSelectable: builder.query<ApiResponse<any>, { url: string; select: SelectState }>({
      query: ({ url, select }) => ({
        url,
        method: 'GET',
        params: buildParams(select),
      }),
    }),
  }),
});

export const { useLazyGetSelectableQuery } = selectApi;
export const $reset = createAction('Select/reset');
