// services/select/slice.ts
import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { $reset } from './api';
import type { SelectSliceState, SelectState } from './types';

const defineInitialState = (): SelectSliceState => ({
  data: {},
});

const selectSlice = createSlice({
  name: 'select',
  initialState: defineInitialState(),
  reducers: {
    initialized: (
      state,
      action: PayloadAction<{ name: string; config: SelectState }>,
    ) => {
      const { name, config } = action.payload;
      state.data[name] = {
        ...state.data[name],
        ...config,
        booted: true,
      };
    },

    setSelect: (
      state,
      action: PayloadAction<{ name: string; select: SelectState }>,
    ) => {
      const { name, select } = action.payload;
      state.data[name] = select;
    },

    setLimit: (
      state,
      action: PayloadAction<{ name: string; limit: number }>,
    ) => {
      const { name, limit } = action.payload;
      if (state.data[name]) {
        state.data[name].limit = limit;
      }
    },

    setSearch: (
      state,
      action: PayloadAction<{ name: string; text: string }>,
    ) => {
      const { name, text } = action.payload;
      if (state.data[name]) {
        state.data[name].search = text;
      }
    },

    setSorting: (
      state,
      action: PayloadAction<{ name: string; sorting: string }>,
    ) => {
      const { name, sorting } = action.payload;
      if (state.data[name]) {
        state.data[name].sorting = sorting;
      }
    },

    setQueryString: (
      state,
      action: PayloadAction<{ name: string; queryString: string }>,
    ) => {
      const { name, queryString } = action.payload;
      if (state.data[name]) {
        state.data[name].queryString = queryString;
      }
    },

    setLoading: (
      state,
      action: PayloadAction<{ name: string; loading: boolean }>,
    ) => {
      const { name, loading } = action.payload;
      if (state.data[name]) {
        state.data[name].loading = loading;
      }
    },

    setFilter: (
      state,
      action: PayloadAction<{
        name: string;
        field: string | Record<string, any> | null;
        value?: any;
      }>,
    ) => {
      const { name, field, value } = action.payload;
      if (!state.data[name]) return;

      if (typeof field === 'object' && field !== null) {
        state.data[name].filter = {
          ...state.data[name].filter,
          ...field,
        };
      } else if (typeof field === 'string') {
        state.data[name].filter = {
          ...state.data[name].filter,
          [field]: value,
        };
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase($reset, () => defineInitialState());
  },
});

export const {
  initialized,
  setSelect,
  setLimit,
  setSearch,
  setSorting,
  setQueryString,
  setLoading,
  setFilter,
} = selectSlice.actions;

export const selectReducer = selectSlice.reducer;
